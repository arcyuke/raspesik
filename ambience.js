// The FX context is unlocked by the existing controls. Share its noise and
// master mute; never request another audio context or wake one on page load.
;(()=>{
 let bed, next=0, failed=false
 function build(fx){
  const ctx=fx.audio, source=ctx.createBufferSource()
  source.buffer=fx.noise
  source.loop=true
  function layer(type,hz,q){
   const filter=ctx.createBiquadFilter(), level=ctx.createGain()
   filter.type=type;filter.frequency.value=hz;filter.Q.value=q
   level.gain.value=0
   source.connect(filter);filter.connect(level);level.connect(fx.master)
   return (gain,freq,time)=>{
    level.gain.setTargetAtTime(gain,ctx.currentTime,time)
    if(freq)filter.frequency.setTargetAtTime(freq,ctx.currentTime,time)
   }
  }
  const air=layer('lowpass',390,.6),wash=layer('bandpass',820,1.4)
  source.start()
  return {ctx,air,wash,stop(){source.stop(ctx.currentTime+.12)}}
 }
 function fade(){
  if(!bed)return
  bed.air(0,0,.022);bed.wash(0,0,.022)
  bed.stop();bed=null;next=0
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)fade()})
 window.addEventListener('pagehide',fade)
 window.shiftAmbience=(g,paused)=>{
  if(failed)return
  try{
   const fx=g.fx
   if(paused||document.hidden||!fx.soundOn||!fx.noise||fx.audio?.state!=='running'){
    fade()
    return
   }
   const t=fx.audio.currentTime
   if(t<next)return
   next=t+.1
   bed??=build(fx)
   const d=g.car,p=d||g.p
   const speed=Math.min(1,Math.abs(d?.speed||0)/34)
   // At the waterfront a slow wash rises and falls. At speed, tyre
   // friction replaces the wash, with a brighter edge on loss of grip.
   const coast=Math.max(0,Math.min(1,(Math.abs(p.z)-86)/44))
   const swell=.5+.3*Math.sin(t*.92)+.2*Math.sin(t*1.63)
   const gust=.5+.5*Math.sin(t*.57+Math.sin(t*.24))
   const indoor=g.zone>0&&!d
   bed.air(indoor?.009:d?.019+.066*speed:.038+.018*gust,indoor?190:350+gust*155+speed*450,.23)
   bed.wash(indoor?0:d?speed*(d.slipping?.074:.036):coast*(.008+.032*swell),d?(d.slipping?1720:480+speed*610):580+swell*440,.11)
  }catch{failed=true;fade()}
 }
})()
