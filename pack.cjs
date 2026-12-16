// Make a standalone copy from the same WebGL / WASM release that Pages serves.
const {existsSync,readFileSync,writeFileSync}=require('node:fs')
const {Script}=require('node:vm')
const root=existsSync('dist/index.html')?'dist/':''
const read=(path,format='utf8')=>readFileSync(root+path,format)
const data=path=>read(path,'base64')
const assets={wasm:data('raster.wasm')}
for(const name of ['shops','walls','sky','street','slabs'])assets[name]='data:image/webp;base64,'+data('art/'+name+'.webp')
const css=read('game.css').replace(/url\(art\/(\w+)\.woff\)/g,(_,name)=>'url(data:font/woff;base64,'+data('art/'+name+'.woff')+')')
const js='window.shiftAssets='+JSON.stringify(assets)+';\n'+['district','drive','contracts','controls','ambience','game'].map(k=>read(k+'.js')).join('\n;\n').replace(/<\/script/gi,'<\\/script')
new Script(js)
let html=read('index.html').replace('<link rel="stylesheet" href="game.css?v=5">',()=>'<style>'+css+'</style>')
html=html.replace(['district','drive','contracts','controls','ambience','game'].map(k=>'<script src="'+k+'.js?v=5"></script>').join('\n'),()=>'<script>'+js+'</script>\n<!--\n'+read('credits.txt').replaceAll('--','—')+'\n-->')
if(/<script [^>]*src=/.test(html)||css.includes('url(art/'))throw Error('Missing local assets')
writeFileSync(root+'Shift07-v5.html',html)
console.log('Standalone',Buffer.byteLength(html),'bytes')
