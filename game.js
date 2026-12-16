(()=>{var Dx=Object.create;var Os=Object.defineProperty;var Fx=Object.getOwnPropertyDescriptor;var wx=Object.getOwnPropertyNames;var Tx=Object.getPrototypeOf,Px=Object.prototype.hasOwnProperty;var Rx=r=>{throw TypeError(r)};var kx=(r,e)=>()=>(r&&(e=r(r=0)),e);var ge=(r,e)=>()=>(e||r((e={exports:{}}).exports,e),e.exports),mi=(r,e)=>{for(var t in e)Os(r,t,{get:e[t],enumerable:!0})},Ix=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of wx(e))!Px.call(r,i)&&i!==t&&Os(r,i,{get:()=>e[i],enumerable:!(n=Fx(e,i))||n.enumerable});return r};var xr=(r,e,t)=>(t=r!=null?Dx(Tx(r)):{},Ix(e||!r||!r.__esModule?Os(t,"default",{value:r,enumerable:!0}):t,r));var gi=(r,e,t)=>e.has(r)?Rx("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(r):e.set(r,t);var gc={};mi(gc,{camera:()=>$f,draw:()=>Qf,memory:()=>ed});function jf(r,e,t){if(r=r>>>0,t=t>>>0,r+t>Fi.length)throw"trap: invalid memory.fill";Fi.fill(e,r,r+t)}function Jf(r,e,t){Fi.copyWithin(r,e,e+t)}function Kf(r){var e=new ArrayBuffer(8388608),t=new Int8Array(e),n=new Int16Array(e),i=new Int32Array(e),s=new Uint8Array(e),a=new Uint16Array(e),l=new Uint32Array(e),c=new Float32Array(e),x=new Float64Array(e),h=Math.imul,o=Math.fround,u=Math.abs,f=Math.clz32,d=Math.min,p=Math.max,v=Math.floor,E=Math.ceil,m=Math.trunc,g=Math.sqrt,y=0,C=0,A=0,B=0,_=0,b=0,M=0,S=0,w=0,P=0,O=o(0),R=o(0),W=o(0),Q=o(0),ne=0,L=0,re=0,te=0;function Y(J,G,D,F,U,z,H,se,oe,ae,fe,he,ve,_e){J=J|0,G=G|0,D=D|0,F=F|0,U=U|0,z=z|0,H=H|0,se=se|0,oe=oe|0,ae=ae|0,fe=o(fe),he=o(he),ve=o(ve),_e=o(_e),y=J,C=G,A=D,B=F,_=U,b=z,M=H,S=se,w=oe,P=ae,O=fe,R=he,W=ve,Q=_e,jf(B,0,h(y,C)<<2)}function pe(J,G){var D=o(0),F=o(0),U=o(0),z=o(0),H=o(0),se=o(0),oe=o(0),ae=o(0),fe=o(0),he=o(0),ve=0,_e=o(0),je=o(0),st=0,vt=o(0),yt=o(0),Ct=o(0),At=o(0),_t=o(0),Bt=o(0),bt=o(0),Pt=o(0),Ht=0;return F=c[J>>2],se=c[J+4>>2],z=c[J+8>>2],ae=o(o(o(o(F*c[1024])+o(se*c[1028]))+o(z*c[1032]))+c[1036]),he=o(o(o(o(F*c[1025])+o(se*c[1029]))+o(z*c[1033]))+c[1037]),D=o(o(o(o(F*c[1027])+o(se*c[1031]))+o(z*c[1035]))+c[1039]),c[G>>2]=ae,c[G+4>>2]=he,c[G+8>>2]=D,ve=(D<ae)<<1,U=ae,ae=o(-D),ve=ve|U<ae|(ae>he)<<2|(D<he)<<3|(D<o(.09000000357627869))<<4|(D>o(220))<<5,Ht=(te|0)==8?ve&31:ve,c[G+12>>2]=c[J+24>>2],c[G+16>>2]=c[J+28>>2],D=c[J+32>>2],ae=c[J+36>>2],he=c[J+40>>2],ve=~~c[J+44>>2],st=(ve|0)==3,st|(!ve|(ve|0)==2)&&(fe=c[J+12>>2],je=c[1040],U=c[J+16>>2],vt=c[1044],oe=c[J+20>>2],yt=c[1048],_e=o(o(o(fe*je)+o(U*vt))+o(oe*yt)),Ct=c[1041],At=c[1045],_t=c[1049],H=o(o(o(fe*Ct)+o(U*At))+o(oe*_t)),Bt=c[1042],bt=c[1046],Pt=c[1050],fe=o(o(o(fe*Bt)+o(U*bt))+o(oe*Pt)),U=o(d(o(p(o(o(o(_e*o(-.5199999809265137))+o(H*o(.6100000143051147)))-o(fe*o(.5899999737739563))),o(0))),o(1))),oe=o(o(H*o(.23000000417232513))+o(.7099999785423279)),D=o(D*o(oe+o(U*o(.6600000262260437)))),ae=o(ae*o(o(oe+o(.03999999910593033))+o(U*o(.38999998569488525)))),he=o(he*o(o(oe+o(.12999999523162842))+o(U*o(.2199999988079071)))),(ve|0)>=2&&(U=o(o(o(o(o(F*je)+o(se*vt))+o(z*yt))+c[1052])-O),oe=o(o(o(o(o(F*Ct)+o(se*At))+o(z*_t))+c[1053])-R),se=o(o(o(o(o(F*Bt)+o(se*bt))+o(z*Pt))+c[1054])-W),F=o(o(1)/o(g(o(o(o(o(U*U)+o(oe*oe))+o(se*se))+o(9999999747378752e-20))))),z=o(U*F),U=o(oe*F),oe=o(se*F),F=o(o(o(_e*z)+o(H*U))+o(fe*oe)),se=o(st?.27000001072883606:.8399999737739563),je=o(D*se),D=o(U-o(o(H+H)*F)),z=o(z-o(o(_e+_e)*F)),H=o(u(z)),_e=o(oe-o(o(fe+fe)*F)),fe=o(u(_e)),U=o(o(d(H,fe))/o(o(p(H,fe))+o(9999999747378752e-20))),U=o(U*o(o(o(o(1)-U)*o(.0434500016272068))+o(.1591549962759018))),H=H>fe?o(o(.25)-U):U,H=_e>o(0)?o(o(.5)-H):H,J=i[S+(h(w,~~o(o(d(o(p(o(o(.5839999914169312)-o(D*o(.36500000953674316))),o(0))),o(1)))*o(P-1|0)))+(~~o(o((z<o(0)?o(-H):H)+o(1.565999984741211))*o(w|0))&w-1)<<2)>>2],F=o(o(1)-o(d(o(p(o(u(F)),o(0))),o(1)))),F=o(o(st?.3700000047683716:.1599999964237213)+o(o(o(o(F*F)*F)*o(.5799999833106995))+o(o(d(o(p(D,o(0))),o(1)))*o(.14000000059604645)))),D=o(d(o(p(o(o(o(z*o(-.49000000953674316))+o(D*o(.3700000047683716)))-o(_e*o(.7900000214576721))),o(0))),o(1))),D=o(D*D),D=o(D*D),D=o(D*D),D=o(D*D),D=o(D*D),z=o(D*D),D=o(o(je+o(o(J&255)*F))+o(z*o(245))),he=o(o(o(he*se)+o(o(J>>16&255)*F))+o(z*o(114))),ae=o(o(o(ae*se)+o(o(J>>8&255)*F))+o(z*o(177))))),c[G+20>>2]=D,c[G+24>>2]=ae,c[G+28>>2]=he,Ht}function xe(J,G,D){var F=o(0),U=0,z=o(0),H=o(0),se=o(0),oe=o(0),ae=o(0),fe=0,he=o(0),ve=o(0),_e=o(0),je=0,st=0,vt=o(0),yt=0,Ct=o(0),At=o(0),_t=o(0),Bt=o(0),bt=o(0),Pt=o(0),Ht=o(0),Hn=0,Gn=o(0),pi=o(0),ar=o(0),cr=o(0),lr=o(0),Fs=0,ws=o(0),Ts=o(0),Ps=o(0),Rs=o(0),ks=o(0),Is=o(0),Ls=o(0),Us=o(0),Ns=0,g0=o(0),E0=o(0),v0=o(0),y0=o(0),C0=o(0),A0=o(0),_0=o(0),B0=o(0),b0=o(0),M0=0;if(c[J+4>>2]>c[G+4>>2]&&(U=J,J=G,G=U),c[J+4>>2]>c[D+4>>2]&&(U=J,J=D,D=U),c[G+4>>2]>c[D+4>>2]&&(U=G,G=D,D=U),_e=c[G+4>>2],pi=c[J+4>>2],Pt=o(_e-pi),ar=c[G>>2],Ht=c[J>>2],z=o(ar-Ht),H=c[D+4>>2],ae=o(H-pi),vt=c[D>>2],se=o(vt-Ht),F=o(o(z*ae)-o(se*Pt)),!(o(u(F))<o(.014999999664723873))&&(U=~~o(E(o(pi+o(-.5)))),je=(U|0)>=0?U:0,U=C,yt=~~o(E(o(H+o(-.5)))),Fs=(U|0)<(yt|0)?U:yt,!((je|0)>=(Fs|0)))){for(F=o(o(1)/F),U=8;;){if((U|0)<32){he=c[J+U>>2],Ct=o(c[G+U>>2]-he),he=o(c[D+U>>2]-he),c[U+4700>>2]=o(o(Ct*ae)-o(he*Pt))*F,c[U+4800>>2]=o(o(he*z)-o(Ct*se))*F,U=U+4|0;continue}break}if(ws=c[J+8>>2],Ts=c[J+12>>2],Ps=c[J+16>>2],g0=c[J+20>>2],E0=c[J+24>>2],v0=c[J+28>>2],he=c[1177],Ct=c[1178],cr=c[1179],Rs=c[1180],ks=c[1181],Is=c[1182],lr=c[1202],Ls=c[1203],Us=c[1204],y0=c[1205],C0=c[1206],A0=c[1207],yt=ne,J=L,U=re,ne&&(te|0)!=4&&(te|0)!=5&&(te|0)!=8)for(F=o(o(3)/o(o(ws+c[G+8>>2])+c[D+8>>2])),At=o(o(o(o(Ts+c[G+12>>2])+c[D+12>>2])*F)/o(3)),_t=o(J|0),Bt=o(o(o(o(Ps+c[G+16>>2])+c[D+16>>2])*F)/o(3)),bt=o(U|0),F=o(o(o(o(p(o(o(u(o(Ct-o(he*At))))*_t),o(o(u(o(cr-o(he*Bt))))*bt)))+o(p(o(o(u(o(Ls-o(lr*At))))*_t),o(o(u(o(Us-o(lr*Bt))))*bt))))*o(.5))*F);;){if((J|0)>4&F>o(2.4200000762939453)&(U|0)>4){yt=(h(J,U)<<2)+yt|0,J=J>>1,U=U>>1,F=o(F*o(.5));continue}break}for(_0=o(z/o(p(Pt,o(9999999974752427e-22)))),B0=o(se/ae),b0=o(o(vt-ar)/o(p(o(H-_e),o(9999999974752427e-22))));;){if((je|0)<(Fs|0)){if(z=o(o(o(je|0)+o(.5))-pi),F=o(Ht+o(B0*z)),H=z<Pt?o(Ht+o(_0*z)):o(ar+o(b0*o(z-Pt))),G=~~o(E(o(o(d(F,H))+o(-.5)))),G=(G|0)>=0?G:0,D=y,fe=~~o(E(o(o(p(F,H))+o(-.5)))),D=(D|0)<(fe|0)?D:fe,(G|0)<(D|0))for(F=o(o(o(G|0)+o(.5))-Ht),_e=o(o(ws+o(lr*z))+o(he*F)),vt=o(o(Ts+o(Ls*z))+o(Ct*F)),At=o(o(Ps+o(Us*z))+o(cr*F)),_t=o(o(g0+o(y0*z))+o(Rs*F)),Bt=o(o(E0+o(C0*z))+o(ks*F)),bt=o(o(v0+o(A0*z))+o(Is*F)),fe=D,D=h(y,je),M0=fe+D<<2,G=G+D<<2;;){if((G|0)<(M0|0)){c[B+G>>2]<_e&&(se=o(o(1)/_e),H=o(_t*se),ae=o(Bt*se),F=o(bt*se),z=o(1),ne&&(D=i[(h(~~o(o(At*se)*o(U|0))&U-1,J)+(~~o(o(vt*se)*o(J|0))&J-1)<<2)+yt>>2],Ns=(te|0)==4,Ns|(te|0)==5?(oe=o(b|0),ve=o(o(o(D>>16&255)+o(-128))*o(.0010000000474974513)),fe=~~o(o(o(o(((G|0)/4|0)-h(y,je)|0)*oe)/o(y|0))+o(o(ve*oe)*o(.25999999046325684))),fe=(fe|0)>=0?fe:0,Hn=M-1|0,oe=o(M|0),Gn=o(o(o(je|0)*oe)/o(C|0)),ve=o(ve*oe),oe=o(o(D>>8&255)*o(.003920000046491623)),st=~~o(Gn+o(ve*o(o(1.1699999570846558)-o(oe*o(.8600000143051147))))),st=(st|0)>=0?st:0,st=h(b,(Hn|0)<(st|0)?Hn:st),Hn=b-1|0,fe=i[_+(st+((fe|0)>(Hn|0)?Hn:fe)<<2)>>2],ve=o(o(o(D&255)+o(-110))*o(.28999999165534973)),oe=o(o(Ns?1:.5600000023841858)*o(o(o(oe*o(.3799999952316284))+o(.1899999976158142))+o(o(d(o(p(o(se*o(.03400000184774399)),o(0))),o(1)))*o(.20999999344348907)))),Gn=o(o(1)-o(oe*o(.5799999833106995))),H=o(o(o(H+ve)*Gn)+o(o(fe&255)*oe)),ae=o(o(o(ae+ve)*Gn)+o(o(fe>>8&255)*oe)),F=o(o(o(F+ve)*Gn)+o(o(fe>>16&255)*oe))):(H=o(H*o(o(D&255)*o(.003921568859368563))),ae=o(ae*o(o(D>>8&255)*o(.003921568859368563))),F=o(F*o(o(D>>16&255)*o(.003921568859368563))),(te|0)==7|(te|0)==6?z=o(o(D>>>24|0)*o(.003921568859368563)):z=o(1))),z>o(.02500000037252903)&&((te|0)!=8&&(oe=H,ve=o(o(153)-H),H=o(d(o(p(o(o(se+o(-5))*o(.006399999838322401)),o(0))),o(1))),se=o(H*o(o(1.190000057220459)-o(H*o(.25999999046325684)))),H=o(o(oe+o(ve*se))+o(Q*o(120))),ae=o(o(ae+o(o(o(151)-ae)*se))+o(Q*o(58))),F=o(o(F+o(o(o(168)-F)*se))+o(Q*o(15)))),z<o(.9900000095367432)&&(D=i[A+G>>2],se=o(o(1)-z),H=o(o(H*z)+o(o(D&255)*se)),ae=o(o(ae*z)+o(o(D>>8&255)*se)),F=o(o(F*z)+o(o(D>>16&255)*se))),i[A+G>>2]=~~o(d(o(p(H,o(0))),o(255)))|~~o(d(o(p(ae,o(0))),o(255)))<<8|~~o(d(o(p(F,o(0))),o(255)))<<16|-16777216,(te|0)!=7&&(c[B+G>>2]=_e))),_e=o(_e+he),vt=o(vt+Ct),At=o(At+cr),_t=o(_t+Rs),Bt=o(Bt+ks),bt=o(bt+Is),G=G+4|0;continue}break}je=je+1|0;continue}break}}}function V(J,G,D,F,U,z){J=J|0,G=G|0,D=D|0,F=F|0,U=U|0,z=z|0;var H=o(0),se=o(0),oe=0,ae=0,fe=0;for(ne=D,L=F,re=U,te=z;;){if((G|0)>(ae|0)){if(D=h(ae,48)+J|0,F=pe(D,4300),U=pe(D+48|0,4332),z=F&U,D=pe(D+96|0,4364),!(z&D))if((D|(F|U))&16){for(U=0,D=4364,F=4300;;){if((F|0)<4396){if(se=c[F+8>>2],oe=se>=o(.09000000357627869),H=c[D+8>>2],(oe|0)!=(H>=o(.09000000357627869)|0)){for(fe=U+4400|0,z=0,H=o(o(o(.09000000357627869)-H)/o(se-H));;){if((z|0)<32){se=c[D+z>>2],c[z+fe>>2]=se+o(o(c[F+z>>2]-se)*H),z=z+4|0;continue}break}U=U+32|0}oe&&(Jf(U+4400|0,F,32),U=U+32|0),D=F,F=D+32|0;continue}break}for(z=0;;){if((U|0)>(z|0)){for(D=z+4400|0,H=o(o(1)/c[D+8>>2]),c[D>>2]=o(o(o(c[D>>2]*H)+o(1))*o(y|0))*o(.5),c[D+4>>2]=o(o(o(1)-o(c[D+4>>2]*H))*o(C|0))*o(.5),c[D+8>>2]=H,F=12;;){if((F|0)<32){oe=D+F|0,c[oe>>2]=c[oe>>2]*H,F=F+4|0;continue}break}z=z+32|0;continue}break}(U|0)>=96&&xe(4400,4432,4464),(U|0)==128&&xe(4400,4464,4496)}else{for(H=o(o(1)/c[1077]),c[1075]=o(o(o(c[1075]*H)+o(1))*o(y|0))*o(.5),c[1076]=o(o(o(1)-o(c[1076]*H))*o(C|0))*o(.5),c[1077]=H,D=12;;){if((D|0)<32){F=D+4300|0,c[F>>2]=c[F>>2]*H,D=D+4|0;continue}break}for(H=o(o(1)/c[1085]),c[1083]=o(o(o(c[1083]*H)+o(1))*o(y|0))*o(.5),c[1084]=o(o(o(1)-o(c[1084]*H))*o(C|0))*o(.5),c[1085]=H,D=12;;){if((D|0)<32){F=D+4332|0,c[F>>2]=c[F>>2]*H,D=D+4|0;continue}break}for(H=o(o(1)/c[1093]),c[1091]=o(o(o(c[1091]*H)+o(1))*o(y|0))*o(.5),c[1092]=o(o(o(1)-o(c[1092]*H))*o(C|0))*o(.5),c[1093]=H,D=12;;){if((D|0)<32){F=D+4364|0,c[F>>2]=c[F>>2]*H,D=D+4|0;continue}break}xe(4300,4332,4364)}ae=ae+3|0;continue}break}}Fi=s;function q(){return e.byteLength/65536|0}function Ae(J){J=J|0;var G=q()|0,D=G+J|0;if(G<D&&D<65536){var F=new ArrayBuffer(h(D,65536)),U=new Int8Array(F);U.set(t),t=new Int8Array(F),n=new Int16Array(F),i=new Int32Array(F),s=new Uint8Array(F),a=new Uint16Array(F),l=new Uint32Array(F),c=new Float32Array(F),x=new Float64Array(F),e=F,Fi=s}return G}return{camera:Y,draw:V,memory:Object.create(Object.prototype,{grow:{value:Ae},buffer:{get:function(){return e}}})}}var Fi,Ao,$f,Qf,ed,Ec=kx(()=>{Ao=Kf({}),$f=Ao.camera,Qf=Ao.draw,ed=Ao.memory});var ma=ge((Km,pa)=>{"use strict";var I={};I.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};I.localCName=I.generateIdentifier();I.splitLines=function(r){return r.trim().split(`
`).map(e=>e.trim())};I.splitSections=function(r){return r.split(`
m=`).map((t,n)=>(n>0?"m="+t:t).trim()+`\r
`)};I.getDescription=function(r){let e=I.splitSections(r);return e&&e[0]};I.getMediaSections=function(r){let e=I.splitSections(r);return e.shift(),e};I.matchPrefix=function(r,e){return I.splitLines(r).filter(t=>t.indexOf(e)===0)};I.parseCandidate=function(r){let e;r.indexOf("a=candidate:")===0?e=r.substring(12).split(" "):e=r.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let n=8;n<e.length;n+=2)switch(e[n]){case"raddr":t.relatedAddress=e[n+1];break;case"rport":t.relatedPort=parseInt(e[n+1],10);break;case"tcptype":t.tcpType=e[n+1];break;case"ufrag":t.ufrag=e[n+1],t.usernameFragment=e[n+1];break;default:t[e[n]]===void 0&&(t[e[n]]=e[n+1]);break}return t};I.writeCandidate=function(r){let e=[];e.push(r.foundation);let t=r.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(r.protocol.toUpperCase()),e.push(r.priority),e.push(r.address||r.ip),e.push(r.port);let n=r.type;return e.push("typ"),e.push(n),n!=="host"&&r.relatedAddress&&r.relatedPort!==void 0&&(e.push("raddr"),e.push(r.relatedAddress),e.push("rport"),e.push(r.relatedPort)),r.tcpType&&r.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(r.tcpType)),(r.usernameFragment||r.ufrag)&&(e.push("ufrag"),e.push(r.usernameFragment||r.ufrag)),"candidate:"+e.join(" ")};I.parseIceOptions=function(r){return r.substring(14).split(" ")};I.parseRtpMap=function(r){let e=r.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};I.writeRtpMap=function(r){let e=r.payloadType;r.preferredPayloadType!==void 0&&(e=r.preferredPayloadType);let t=r.channels||r.numChannels||1;return"a=rtpmap:"+e+" "+r.name+"/"+r.clockRate+(t!==1?"/"+t:"")+`\r
`};I.parseExtmap=function(r){let e=r.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};I.writeExtmap=function(r){return"a=extmap:"+(r.id||r.preferredId)+(r.direction&&r.direction!=="sendrecv"?"/"+r.direction:"")+" "+r.uri+(r.attributes?" "+r.attributes:"")+`\r
`};I.parseFmtp=function(r){let e={},t=r.substring(r.indexOf(" ")+1).split(";");for(let n=0;n<t.length;n++){let[i,...s]=t[n].trim().split("=");e[i.trim()]=s.length?s.join("="):void 0}return e};I.writeFmtp=function(r){let e="",t=r.payloadType;if(r.preferredPayloadType!==void 0&&(t=r.preferredPayloadType),r.parameters&&Object.keys(r.parameters).length){let n=[];Object.keys(r.parameters).forEach(i=>{r.parameters[i]!==void 0?n.push(i+"="+r.parameters[i]):n.push(i)}),e+="a=fmtp:"+t+" "+n.join(";")+`\r
`}return e};I.parseRtcpFb=function(r){let e=r.substring(r.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};I.writeRtcpFb=function(r){let e="",t=r.payloadType;return r.preferredPayloadType!==void 0&&(t=r.preferredPayloadType),r.rtcpFeedback&&r.rtcpFeedback.length&&r.rtcpFeedback.forEach(n=>{e+="a=rtcp-fb:"+t+" "+n.type+(n.parameter&&n.parameter.length?" "+n.parameter:"")+`\r
`}),e};I.parseSsrcMedia=function(r){let e=r.indexOf(" "),t={ssrc:parseInt(r.substring(7,e),10)},n=r.indexOf(":",e);return n>-1?(t.attribute=r.substring(e+1,n),t.value=r.substring(n+1)):t.attribute=r.substring(e+1),t};I.parseSsrcGroup=function(r){let e=r.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};I.getMid=function(r){let e=I.matchPrefix(r,"a=mid:")[0];if(e)return e.substring(6)};I.parseFingerprint=function(r){let e=r.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};I.getDtlsParameters=function(r,e){return{role:"auto",fingerprints:I.matchPrefix(r+e,"a=fingerprint:").map(I.parseFingerprint)}};I.writeDtlsParameters=function(r,e){let t="a=setup:"+e+`\r
`;return r.fingerprints.forEach(n=>{t+="a=fingerprint:"+n.algorithm+" "+n.value+`\r
`}),t};I.parseCryptoLine=function(r){let e=r.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};I.writeCryptoLine=function(r){return"a=crypto:"+r.tag+" "+r.cryptoSuite+" "+(typeof r.keyParams=="object"?I.writeCryptoKeyParams(r.keyParams):r.keyParams)+(r.sessionParams?" "+r.sessionParams.join(" "):"")+`\r
`};I.parseCryptoKeyParams=function(r){if(r.indexOf("inline:")!==0)return null;let e=r.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};I.writeCryptoKeyParams=function(r){return r.keyMethod+":"+r.keySalt+(r.lifeTime?"|"+r.lifeTime:"")+(r.mkiValue&&r.mkiLength?"|"+r.mkiValue+":"+r.mkiLength:"")};I.getCryptoParameters=function(r,e){return I.matchPrefix(r+e,"a=crypto:").map(I.parseCryptoLine)};I.getIceParameters=function(r,e){let t=I.matchPrefix(r+e,"a=ice-ufrag:")[0],n=I.matchPrefix(r+e,"a=ice-pwd:")[0];return t&&n?{usernameFragment:t.substring(12),password:n.substring(10)}:null};I.writeIceParameters=function(r){let e="a=ice-ufrag:"+r.usernameFragment+`\r
a=ice-pwd:`+r.password+`\r
`;return r.iceLite&&(e+=`a=ice-lite\r
`),e};I.parseRtpParameters=function(r){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},n=I.splitLines(r)[0].split(" ");e.profile=n[2];for(let s=3;s<n.length;s++){let a=n[s],l=I.matchPrefix(r,"a=rtpmap:"+a+" ")[0];if(l){let c=I.parseRtpMap(l),x=I.matchPrefix(r,"a=fmtp:"+a+" ");switch(c.parameters=x.length?I.parseFmtp(x[0]):{},c.rtcpFeedback=I.matchPrefix(r,"a=rtcp-fb:"+a+" ").map(I.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}I.matchPrefix(r,"a=extmap:").forEach(s=>{e.headerExtensions.push(I.parseExtmap(s))});let i=I.matchPrefix(r,"a=rtcp-fb:* ").map(I.parseRtcpFb);return e.codecs.forEach(s=>{i.forEach(a=>{s.rtcpFeedback.find(c=>c.type===a.type&&c.parameter===a.parameter)||s.rtcpFeedback.push(a)})}),e};I.writeRtpDescription=function(r,e){let t="";t+="m="+r+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(i=>i.preferredPayloadType!==void 0?i.preferredPayloadType:i.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(i=>{t+=I.writeRtpMap(i),t+=I.writeFmtp(i),t+=I.writeRtcpFb(i)});let n=0;return e.codecs.forEach(i=>{i.maxptime>n&&(n=i.maxptime)}),n>0&&(t+="a=maxptime:"+n+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(i=>{t+=I.writeExtmap(i)}),t};I.parseRtpEncodingParameters=function(r){let e=[],t=I.parseRtpParameters(r),n=t.fecMechanisms.indexOf("RED")!==-1,i=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=I.matchPrefix(r,"a=ssrc:").map(h=>I.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),a=s.length>0&&s[0].ssrc,l,c=I.matchPrefix(r,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(u=>parseInt(u,10)));c.length>0&&c[0].length>1&&c[0][0]===a&&(l=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let o={ssrc:a,codecPayloadType:parseInt(h.parameters.apt,10)};a&&l&&(o.rtx={ssrc:l}),e.push(o),n&&(o=JSON.parse(JSON.stringify(o)),o.fec={ssrc:a,mechanism:i?"red+ulpfec":"red"},e.push(o))}}),e.length===0&&a&&e.push({ssrc:a});let x=I.matchPrefix(r,"b=");return x.length&&(x[0].indexOf("b=TIAS:")===0?x=parseInt(x[0].substring(7),10):x[0].indexOf("b=AS:")===0?x=parseInt(x[0].substring(5),10)*1e3*.95-50*40*8:x=void 0,e.forEach(h=>{h.maxBitrate=x})),e};I.parseRtcpParameters=function(r){let e={},t=I.matchPrefix(r,"a=ssrc:").map(s=>I.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let n=I.matchPrefix(r,"a=rtcp-rsize");e.reducedSize=n.length>0,e.compound=n.length===0;let i=I.matchPrefix(r,"a=rtcp-mux");return e.mux=i.length>0,e};I.writeRtcpParameters=function(r){let e="";return r.reducedSize&&(e+=`a=rtcp-rsize\r
`),r.mux&&(e+=`a=rtcp-mux\r
`),r.ssrc!==void 0&&r.cname&&(e+="a=ssrc:"+r.ssrc+" cname:"+r.cname+`\r
`),e};I.parseMsid=function(r){let e,t=I.matchPrefix(r,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let n=I.matchPrefix(r,"a=ssrc:").map(i=>I.parseSsrcMedia(i)).filter(i=>i.attribute==="msid");if(n.length>0)return e=n[0].value.split(" "),{stream:e[0],track:e[1]}};I.parseSctpDescription=function(r){let e=I.parseMLine(r),t=I.matchPrefix(r,"a=max-message-size:"),n;t.length>0&&(n=parseInt(t[0].substring(19),10)),isNaN(n)&&(n=65536);let i=I.matchPrefix(r,"a=sctp-port:");if(i.length>0)return{port:parseInt(i[0].substring(12),10),protocol:e.fmt,maxMessageSize:n};let s=I.matchPrefix(r,"a=sctpmap:");if(s.length>0){let a=s[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:n}}};I.writeSctpDescription=function(r,e){let t=[];return r.protocol!=="DTLS/SCTP"?t=["m="+r.kind+" 9 "+r.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+r.kind+" 9 "+r.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};I.generateSessionId=function(){return Math.random().toString().substr(2,22)};I.writeSessionBoilerplate=function(r,e,t){let n,i=e!==void 0?e:2;return r?n=r:n=I.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+n+" "+i+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};I.getDirection=function(r,e){let t=I.splitLines(r);for(let n=0;n<t.length;n++)switch(t[n]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[n].substring(2);default:}return e?I.getDirection(e):"sendrecv"};I.getKind=function(r){return I.splitLines(r)[0].split(" ")[0].substring(2)};I.isRejected=function(r){return r.split(" ",2)[1]==="0"};I.parseMLine=function(r){let t=I.splitLines(r)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};I.parseOLine=function(r){let t=I.matchPrefix(r,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};I.isValidSDP=function(r){if(typeof r!="string"||r.length===0)return!1;let e=I.splitLines(r);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof pa=="object"&&(pa.exports=I)});var cl=ge((a1,al)=>{al.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var gn=ge(Nn=>{var La,Fd=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];Nn.getSymbolSize=function(e){if(!e)throw new Error('"version" cannot be null or undefined');if(e<1||e>40)throw new Error('"version" should be in range from 1 to 40');return e*4+17};Nn.getSymbolTotalCodewords=function(e){return Fd[e]};Nn.getBCHDigit=function(r){let e=0;for(;r!==0;)e++,r>>>=1;return e};Nn.setToSJISFunction=function(e){if(typeof e!="function")throw new Error('"toSJISFunc" is not a valid function.');La=e};Nn.isKanjiModeEnabled=function(){return typeof La<"u"};Nn.toSJIS=function(e){return La(e)}});var us=ge(Et=>{Et.L={bit:1};Et.M={bit:0};Et.Q={bit:3};Et.H={bit:2};function wd(r){if(typeof r!="string")throw new Error("Param is not a string");switch(r.toLowerCase()){case"l":case"low":return Et.L;case"m":case"medium":return Et.M;case"q":case"quartile":return Et.Q;case"h":case"high":return Et.H;default:throw new Error("Unknown EC Level: "+r)}}Et.isValid=function(e){return e&&typeof e.bit<"u"&&e.bit>=0&&e.bit<4};Et.from=function(e,t){if(Et.isValid(e))return e;try{return wd(e)}catch{return t}}});var hl=ge((x1,xl)=>{function ll(){this.buffer=[],this.length=0}ll.prototype={get:function(r){let e=Math.floor(r/8);return(this.buffer[e]>>>7-r%8&1)===1},put:function(r,e){for(let t=0;t<e;t++)this.putBit((r>>>e-t-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(r){let e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),r&&(this.buffer[e]|=128>>>this.length%8),this.length++}};xl.exports=ll});var fl=ge((h1,ul)=>{function ji(r){if(!r||r<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=r,this.data=new Uint8Array(r*r),this.reservedBit=new Uint8Array(r*r)}ji.prototype.set=function(r,e,t,n){let i=r*this.size+e;this.data[i]=t,n&&(this.reservedBit[i]=!0)};ji.prototype.get=function(r,e){return this.data[r*this.size+e]};ji.prototype.xor=function(r,e,t){this.data[r*this.size+e]^=t};ji.prototype.isReserved=function(r,e){return this.reservedBit[r*this.size+e]};ul.exports=ji});var dl=ge(fs=>{var Td=gn().getSymbolSize;fs.getRowColCoords=function(e){if(e===1)return[];let t=Math.floor(e/7)+2,n=Td(e),i=n===145?26:Math.ceil((n-13)/(2*t-2))*2,s=[n-7];for(let a=1;a<t-1;a++)s[a]=s[a-1]-i;return s.push(6),s.reverse()};fs.getPositions=function(e){let t=[],n=fs.getRowColCoords(e),i=n.length;for(let s=0;s<i;s++)for(let a=0;a<i;a++)s===0&&a===0||s===0&&a===i-1||s===i-1&&a===0||t.push([n[s],n[a]]);return t}});var gl=ge(ml=>{var Pd=gn().getSymbolSize,pl=7;ml.getPositions=function(e){let t=Pd(e);return[[0,0],[t-pl,0],[0,t-pl]]}});var El=ge(ye=>{ye.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var On={N1:3,N2:3,N3:40,N4:10};ye.isValid=function(e){return e!=null&&e!==""&&!isNaN(e)&&e>=0&&e<=7};ye.from=function(e){return ye.isValid(e)?parseInt(e,10):void 0};ye.getPenaltyN1=function(e){let t=e.size,n=0,i=0,s=0,a=null,l=null;for(let c=0;c<t;c++){i=s=0,a=l=null;for(let x=0;x<t;x++){let h=e.get(c,x);h===a?i++:(i>=5&&(n+=On.N1+(i-5)),a=h,i=1),h=e.get(x,c),h===l?s++:(s>=5&&(n+=On.N1+(s-5)),l=h,s=1)}i>=5&&(n+=On.N1+(i-5)),s>=5&&(n+=On.N1+(s-5))}return n};ye.getPenaltyN2=function(e){let t=e.size,n=0;for(let i=0;i<t-1;i++)for(let s=0;s<t-1;s++){let a=e.get(i,s)+e.get(i,s+1)+e.get(i+1,s)+e.get(i+1,s+1);(a===4||a===0)&&n++}return n*On.N2};ye.getPenaltyN3=function(e){let t=e.size,n=0,i=0,s=0;for(let a=0;a<t;a++){i=s=0;for(let l=0;l<t;l++)i=i<<1&2047|e.get(a,l),l>=10&&(i===1488||i===93)&&n++,s=s<<1&2047|e.get(l,a),l>=10&&(s===1488||s===93)&&n++}return n*On.N3};ye.getPenaltyN4=function(e){let t=0,n=e.data.length;for(let s=0;s<n;s++)t+=e.data[s];return Math.abs(Math.ceil(t*100/n/5)-10)*On.N4};function Rd(r,e,t){switch(r){case ye.Patterns.PATTERN000:return(e+t)%2===0;case ye.Patterns.PATTERN001:return e%2===0;case ye.Patterns.PATTERN010:return t%3===0;case ye.Patterns.PATTERN011:return(e+t)%3===0;case ye.Patterns.PATTERN100:return(Math.floor(e/2)+Math.floor(t/3))%2===0;case ye.Patterns.PATTERN101:return e*t%2+e*t%3===0;case ye.Patterns.PATTERN110:return(e*t%2+e*t%3)%2===0;case ye.Patterns.PATTERN111:return(e*t%3+(e+t)%2)%2===0;default:throw new Error("bad maskPattern:"+r)}}ye.applyMask=function(e,t){let n=t.size;for(let i=0;i<n;i++)for(let s=0;s<n;s++)t.isReserved(s,i)||t.xor(s,i,Rd(e,s,i))};ye.getBestMask=function(e,t){let n=Object.keys(ye.Patterns).length,i=0,s=1/0;for(let a=0;a<n;a++){t(a),ye.applyMask(a,e);let l=ye.getPenaltyN1(e)+ye.getPenaltyN2(e)+ye.getPenaltyN3(e)+ye.getPenaltyN4(e);ye.applyMask(a,e),l<s&&(s=l,i=a)}return i}});var Na=ge(Ua=>{var En=us(),ds=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],ps=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];Ua.getBlocksCount=function(e,t){switch(t){case En.L:return ds[(e-1)*4+0];case En.M:return ds[(e-1)*4+1];case En.Q:return ds[(e-1)*4+2];case En.H:return ds[(e-1)*4+3];default:return}};Ua.getTotalCodewordsCount=function(e,t){switch(t){case En.L:return ps[(e-1)*4+0];case En.M:return ps[(e-1)*4+1];case En.Q:return ps[(e-1)*4+2];case En.H:return ps[(e-1)*4+3];default:return}}});var vl=ge(gs=>{var Ji=new Uint8Array(512),ms=new Uint8Array(256);(function(){let e=1;for(let t=0;t<255;t++)Ji[t]=e,ms[e]=t,e<<=1,e&256&&(e^=285);for(let t=255;t<512;t++)Ji[t]=Ji[t-255]})();gs.log=function(e){if(e<1)throw new Error("log("+e+")");return ms[e]};gs.exp=function(e){return Ji[e]};gs.mul=function(e,t){return e===0||t===0?0:Ji[ms[e]+ms[t]]}});var yl=ge(Ki=>{var Oa=vl();Ki.mul=function(e,t){let n=new Uint8Array(e.length+t.length-1);for(let i=0;i<e.length;i++)for(let s=0;s<t.length;s++)n[i+s]^=Oa.mul(e[i],t[s]);return n};Ki.mod=function(e,t){let n=new Uint8Array(e);for(;n.length-t.length>=0;){let i=n[0];for(let a=0;a<t.length;a++)n[a]^=Oa.mul(t[a],i);let s=0;for(;s<n.length&&n[s]===0;)s++;n=n.slice(s)}return n};Ki.generateECPolynomial=function(e){let t=new Uint8Array([1]);for(let n=0;n<e;n++)t=Ki.mul(t,new Uint8Array([1,Oa.exp(n)]));return t}});var _l=ge((E1,Al)=>{var Cl=yl();function za(r){this.genPoly=void 0,this.degree=r,this.degree&&this.initialize(this.degree)}za.prototype.initialize=function(e){this.degree=e,this.genPoly=Cl.generateECPolynomial(this.degree)};za.prototype.encode=function(e){if(!this.genPoly)throw new Error("Encoder not initialized");let t=new Uint8Array(e.length+this.degree);t.set(e);let n=Cl.mod(t,this.genPoly),i=this.degree-n.length;if(i>0){let s=new Uint8Array(this.degree);return s.set(n,i),s}return n};Al.exports=za});var Va=ge(Bl=>{Bl.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40}});var Ha=ge($t=>{var bl="[0-9]+",kd="[A-Z $%*+\\-./:]+",$i="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";$i=$i.replace(/u/g,"\\u");var Id="(?:(?![A-Z0-9 $%*+\\-./:]|"+$i+`)(?:.|[\r
]))+`;$t.KANJI=new RegExp($i,"g");$t.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");$t.BYTE=new RegExp(Id,"g");$t.NUMERIC=new RegExp(bl,"g");$t.ALPHANUMERIC=new RegExp(kd,"g");var Ld=new RegExp("^"+$i+"$"),Ud=new RegExp("^"+bl+"$"),Nd=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");$t.testKanji=function(e){return Ld.test(e)};$t.testNumeric=function(e){return Ud.test(e)};$t.testAlphanumeric=function(e){return Nd.test(e)}});var vn=ge(Fe=>{var Od=Va(),Ga=Ha();Fe.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};Fe.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};Fe.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};Fe.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};Fe.MIXED={bit:-1};Fe.getCharCountIndicator=function(e,t){if(!e.ccBits)throw new Error("Invalid mode: "+e);if(!Od.isValid(t))throw new Error("Invalid version: "+t);return t>=1&&t<10?e.ccBits[0]:t<27?e.ccBits[1]:e.ccBits[2]};Fe.getBestModeForData=function(e){return Ga.testNumeric(e)?Fe.NUMERIC:Ga.testAlphanumeric(e)?Fe.ALPHANUMERIC:Ga.testKanji(e)?Fe.KANJI:Fe.BYTE};Fe.toString=function(e){if(e&&e.id)return e.id;throw new Error("Invalid mode")};Fe.isValid=function(e){return e&&e.bit&&e.ccBits};function zd(r){if(typeof r!="string")throw new Error("Param is not a string");switch(r.toLowerCase()){case"numeric":return Fe.NUMERIC;case"alphanumeric":return Fe.ALPHANUMERIC;case"kanji":return Fe.KANJI;case"byte":return Fe.BYTE;default:throw new Error("Unknown mode: "+r)}}Fe.from=function(e,t){if(Fe.isValid(e))return e;try{return zd(e)}catch{return t}}});var wl=ge(zn=>{var Es=gn(),Vd=Na(),Ml=us(),yn=vn(),Wa=Va(),Dl=7973,Sl=Es.getBCHDigit(Dl);function Hd(r,e,t){for(let n=1;n<=40;n++)if(e<=zn.getCapacity(n,t,r))return n}function Fl(r,e){return yn.getCharCountIndicator(r,e)+4}function Gd(r,e){let t=0;return r.forEach(function(n){let i=Fl(n.mode,e);t+=i+n.getBitsLength()}),t}function Wd(r,e){for(let t=1;t<=40;t++)if(Gd(r,t)<=zn.getCapacity(t,e,yn.MIXED))return t}zn.from=function(e,t){return Wa.isValid(e)?parseInt(e,10):t};zn.getCapacity=function(e,t,n){if(!Wa.isValid(e))throw new Error("Invalid QR Code version");typeof n>"u"&&(n=yn.BYTE);let i=Es.getSymbolTotalCodewords(e),s=Vd.getTotalCodewordsCount(e,t),a=(i-s)*8;if(n===yn.MIXED)return a;let l=a-Fl(n,e);switch(n){case yn.NUMERIC:return Math.floor(l/10*3);case yn.ALPHANUMERIC:return Math.floor(l/11*2);case yn.KANJI:return Math.floor(l/13);case yn.BYTE:default:return Math.floor(l/8)}};zn.getBestVersionForData=function(e,t){let n,i=Ml.from(t,Ml.M);if(Array.isArray(e)){if(e.length>1)return Wd(e,i);if(e.length===0)return 1;n=e[0]}else n=e;return Hd(n.mode,n.getLength(),i)};zn.getEncodedBits=function(e){if(!Wa.isValid(e)||e<7)throw new Error("Invalid QR Code version");let t=e<<12;for(;Es.getBCHDigit(t)-Sl>=0;)t^=Dl<<Es.getBCHDigit(t)-Sl;return e<<12|t}});var kl=ge(Rl=>{var Xa=gn(),Pl=1335,Xd=21522,Tl=Xa.getBCHDigit(Pl);Rl.getEncodedBits=function(e,t){let n=e.bit<<3|t,i=n<<10;for(;Xa.getBCHDigit(i)-Tl>=0;)i^=Pl<<Xa.getBCHDigit(i)-Tl;return(n<<10|i)^Xd}});var Ll=ge((B1,Il)=>{var qd=vn();function xi(r){this.mode=qd.NUMERIC,this.data=r.toString()}xi.getBitsLength=function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)};xi.prototype.getLength=function(){return this.data.length};xi.prototype.getBitsLength=function(){return xi.getBitsLength(this.data.length)};xi.prototype.write=function(e){let t,n,i;for(t=0;t+3<=this.data.length;t+=3)n=this.data.substr(t,3),i=parseInt(n,10),e.put(i,10);let s=this.data.length-t;s>0&&(n=this.data.substr(t),i=parseInt(n,10),e.put(i,s*3+1))};Il.exports=xi});var Nl=ge((b1,Ul)=>{var Yd=vn(),qa=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function hi(r){this.mode=Yd.ALPHANUMERIC,this.data=r}hi.getBitsLength=function(e){return 11*Math.floor(e/2)+6*(e%2)};hi.prototype.getLength=function(){return this.data.length};hi.prototype.getBitsLength=function(){return hi.getBitsLength(this.data.length)};hi.prototype.write=function(e){let t;for(t=0;t+2<=this.data.length;t+=2){let n=qa.indexOf(this.data[t])*45;n+=qa.indexOf(this.data[t+1]),e.put(n,11)}this.data.length%2&&e.put(qa.indexOf(this.data[t]),6)};Ul.exports=hi});var zl=ge((M1,Ol)=>{var Zd=vn();function ui(r){this.mode=Zd.BYTE,typeof r=="string"?this.data=new TextEncoder().encode(r):this.data=new Uint8Array(r)}ui.getBitsLength=function(e){return e*8};ui.prototype.getLength=function(){return this.data.length};ui.prototype.getBitsLength=function(){return ui.getBitsLength(this.data.length)};ui.prototype.write=function(r){for(let e=0,t=this.data.length;e<t;e++)r.put(this.data[e],8)};Ol.exports=ui});var Hl=ge((S1,Vl)=>{var jd=vn(),Jd=gn();function fi(r){this.mode=jd.KANJI,this.data=r}fi.getBitsLength=function(e){return e*13};fi.prototype.getLength=function(){return this.data.length};fi.prototype.getBitsLength=function(){return fi.getBitsLength(this.data.length)};fi.prototype.write=function(r){let e;for(e=0;e<this.data.length;e++){let t=Jd.toSJIS(this.data[e]);if(t>=33088&&t<=40956)t-=33088;else if(t>=57408&&t<=60351)t-=49472;else throw new Error("Invalid SJIS character: "+this.data[e]+`
Make sure your charset is UTF-8`);t=(t>>>8&255)*192+(t&255),r.put(t,13)}};Vl.exports=fi});var Gl=ge((D1,Ya)=>{"use strict";var Qi={single_source_shortest_paths:function(r,e,t){var n={},i={};i[e]=0;var s=Qi.PriorityQueue.make();s.push(e,0);for(var a,l,c,x,h,o,u,f,d;!s.empty();){a=s.pop(),l=a.value,x=a.cost,h=r[l]||{};for(c in h)h.hasOwnProperty(c)&&(o=h[c],u=x+o,f=i[c],d=typeof i[c]>"u",(d||f>u)&&(i[c]=u,s.push(c,u),n[c]=l))}if(typeof t<"u"&&typeof i[t]>"u"){var p=["Could not find a path from ",e," to ",t,"."].join("");throw new Error(p)}return n},extract_shortest_path_from_predecessor_list:function(r,e){for(var t=[],n=e,i;n;)t.push(n),i=r[n],n=r[n];return t.reverse(),t},find_path:function(r,e,t){var n=Qi.single_source_shortest_paths(r,e,t);return Qi.extract_shortest_path_from_predecessor_list(n,t)},PriorityQueue:{make:function(r){var e=Qi.PriorityQueue,t={},n;r=r||{};for(n in e)e.hasOwnProperty(n)&&(t[n]=e[n]);return t.queue=[],t.sorter=r.sorter||e.default_sorter,t},default_sorter:function(r,e){return r.cost-e.cost},push:function(r,e){var t={value:r,cost:e};this.queue.push(t),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};typeof Ya<"u"&&(Ya.exports=Qi)});var Kl=ge(di=>{var Ee=vn(),ql=Ll(),Yl=Nl(),Zl=zl(),jl=Hl(),er=Ha(),vs=gn(),Kd=Gl();function Wl(r){return unescape(encodeURIComponent(r)).length}function tr(r,e,t){let n=[],i;for(;(i=r.exec(t))!==null;)n.push({data:i[0],index:i.index,mode:e,length:i[0].length});return n}function Jl(r){let e=tr(er.NUMERIC,Ee.NUMERIC,r),t=tr(er.ALPHANUMERIC,Ee.ALPHANUMERIC,r),n,i;return vs.isKanjiModeEnabled()?(n=tr(er.BYTE,Ee.BYTE,r),i=tr(er.KANJI,Ee.KANJI,r)):(n=tr(er.BYTE_KANJI,Ee.BYTE,r),i=[]),e.concat(t,n,i).sort(function(a,l){return a.index-l.index}).map(function(a){return{data:a.data,mode:a.mode,length:a.length}})}function Za(r,e){switch(e){case Ee.NUMERIC:return ql.getBitsLength(r);case Ee.ALPHANUMERIC:return Yl.getBitsLength(r);case Ee.KANJI:return jl.getBitsLength(r);case Ee.BYTE:return Zl.getBitsLength(r)}}function $d(r){return r.reduce(function(e,t){let n=e.length-1>=0?e[e.length-1]:null;return n&&n.mode===t.mode?(e[e.length-1].data+=t.data,e):(e.push(t),e)},[])}function Qd(r){let e=[];for(let t=0;t<r.length;t++){let n=r[t];switch(n.mode){case Ee.NUMERIC:e.push([n,{data:n.data,mode:Ee.ALPHANUMERIC,length:n.length},{data:n.data,mode:Ee.BYTE,length:n.length}]);break;case Ee.ALPHANUMERIC:e.push([n,{data:n.data,mode:Ee.BYTE,length:n.length}]);break;case Ee.KANJI:e.push([n,{data:n.data,mode:Ee.BYTE,length:Wl(n.data)}]);break;case Ee.BYTE:e.push([{data:n.data,mode:Ee.BYTE,length:Wl(n.data)}])}}return e}function ep(r,e){let t={},n={start:{}},i=["start"];for(let s=0;s<r.length;s++){let a=r[s],l=[];for(let c=0;c<a.length;c++){let x=a[c],h=""+s+c;l.push(h),t[h]={node:x,lastCount:0},n[h]={};for(let o=0;o<i.length;o++){let u=i[o];t[u]&&t[u].node.mode===x.mode?(n[u][h]=Za(t[u].lastCount+x.length,x.mode)-Za(t[u].lastCount,x.mode),t[u].lastCount+=x.length):(t[u]&&(t[u].lastCount=x.length),n[u][h]=Za(x.length,x.mode)+4+Ee.getCharCountIndicator(x.mode,e))}}i=l}for(let s=0;s<i.length;s++)n[i[s]].end=0;return{map:n,table:t}}function Xl(r,e){let t,n=Ee.getBestModeForData(r);if(t=Ee.from(e,n),t!==Ee.BYTE&&t.bit<n.bit)throw new Error('"'+r+'" cannot be encoded with mode '+Ee.toString(t)+`.
 Suggested mode is: `+Ee.toString(n));switch(t===Ee.KANJI&&!vs.isKanjiModeEnabled()&&(t=Ee.BYTE),t){case Ee.NUMERIC:return new ql(r);case Ee.ALPHANUMERIC:return new Yl(r);case Ee.KANJI:return new jl(r);case Ee.BYTE:return new Zl(r)}}di.fromArray=function(e){return e.reduce(function(t,n){return typeof n=="string"?t.push(Xl(n,null)):n.data&&t.push(Xl(n.data,n.mode)),t},[])};di.fromString=function(e,t){let n=Jl(e,vs.isKanjiModeEnabled()),i=Qd(n),s=ep(i,t),a=Kd.find_path(s.map,"start","end"),l=[];for(let c=1;c<a.length-1;c++)l.push(s.table[a[c]].node);return di.fromArray($d(l))};di.rawSplit=function(e){return di.fromArray(Jl(e,vs.isKanjiModeEnabled()))}});var Ql=ge($l=>{var Cs=gn(),ja=us(),tp=hl(),np=fl(),ip=dl(),rp=gl(),$a=El(),Qa=Na(),sp=_l(),ys=wl(),op=kl(),ap=vn(),Ja=Kl();function cp(r,e){let t=r.size,n=rp.getPositions(e);for(let i=0;i<n.length;i++){let s=n[i][0],a=n[i][1];for(let l=-1;l<=7;l++)if(!(s+l<=-1||t<=s+l))for(let c=-1;c<=7;c++)a+c<=-1||t<=a+c||(l>=0&&l<=6&&(c===0||c===6)||c>=0&&c<=6&&(l===0||l===6)||l>=2&&l<=4&&c>=2&&c<=4?r.set(s+l,a+c,!0,!0):r.set(s+l,a+c,!1,!0))}}function lp(r){let e=r.size;for(let t=8;t<e-8;t++){let n=t%2===0;r.set(t,6,n,!0),r.set(6,t,n,!0)}}function xp(r,e){let t=ip.getPositions(e);for(let n=0;n<t.length;n++){let i=t[n][0],s=t[n][1];for(let a=-2;a<=2;a++)for(let l=-2;l<=2;l++)a===-2||a===2||l===-2||l===2||a===0&&l===0?r.set(i+a,s+l,!0,!0):r.set(i+a,s+l,!1,!0)}}function hp(r,e){let t=r.size,n=ys.getEncodedBits(e),i,s,a;for(let l=0;l<18;l++)i=Math.floor(l/3),s=l%3+t-8-3,a=(n>>l&1)===1,r.set(i,s,a,!0),r.set(s,i,a,!0)}function Ka(r,e,t){let n=r.size,i=op.getEncodedBits(e,t),s,a;for(s=0;s<15;s++)a=(i>>s&1)===1,s<6?r.set(s,8,a,!0):s<8?r.set(s+1,8,a,!0):r.set(n-15+s,8,a,!0),s<8?r.set(8,n-s-1,a,!0):s<9?r.set(8,15-s-1+1,a,!0):r.set(8,15-s-1,a,!0);r.set(n-8,8,1,!0)}function up(r,e){let t=r.size,n=-1,i=t-1,s=7,a=0;for(let l=t-1;l>0;l-=2)for(l===6&&l--;;){for(let c=0;c<2;c++)if(!r.isReserved(i,l-c)){let x=!1;a<e.length&&(x=(e[a]>>>s&1)===1),r.set(i,l-c,x),s--,s===-1&&(a++,s=7)}if(i+=n,i<0||t<=i){i-=n,n=-n;break}}}function fp(r,e,t){let n=new tp;t.forEach(function(c){n.put(c.mode.bit,4),n.put(c.getLength(),ap.getCharCountIndicator(c.mode,r)),c.write(n)});let i=Cs.getSymbolTotalCodewords(r),s=Qa.getTotalCodewordsCount(r,e),a=(i-s)*8;for(n.getLengthInBits()+4<=a&&n.put(0,4);n.getLengthInBits()%8!==0;)n.putBit(0);let l=(a-n.getLengthInBits())/8;for(let c=0;c<l;c++)n.put(c%2?17:236,8);return dp(n,r,e)}function dp(r,e,t){let n=Cs.getSymbolTotalCodewords(e),i=Qa.getTotalCodewordsCount(e,t),s=n-i,a=Qa.getBlocksCount(e,t),l=n%a,c=a-l,x=Math.floor(n/a),h=Math.floor(s/a),o=h+1,u=x-h,f=new sp(u),d=0,p=new Array(a),v=new Array(a),E=0,m=new Uint8Array(r.buffer);for(let B=0;B<a;B++){let _=B<c?h:o;p[B]=m.slice(d,d+_),v[B]=f.encode(p[B]),d+=_,E=Math.max(E,_)}let g=new Uint8Array(n),y=0,C,A;for(C=0;C<E;C++)for(A=0;A<a;A++)C<p[A].length&&(g[y++]=p[A][C]);for(C=0;C<u;C++)for(A=0;A<a;A++)g[y++]=v[A][C];return g}function pp(r,e,t,n){let i;if(Array.isArray(r))i=Ja.fromArray(r);else if(typeof r=="string"){let x=e;if(!x){let h=Ja.rawSplit(r);x=ys.getBestVersionForData(h,t)}i=Ja.fromString(r,x||40)}else throw new Error("Invalid data");let s=ys.getBestVersionForData(i,t);if(!s)throw new Error("The amount of data is too big to be stored in a QR Code");if(!e)e=s;else if(e<s)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+s+`.
`);let a=fp(e,t,i),l=Cs.getSymbolSize(e),c=new np(l);return cp(c,e),lp(c),xp(c,e),Ka(c,t,0),e>=7&&hp(c,e),up(c,a),isNaN(n)&&(n=$a.getBestMask(c,Ka.bind(null,c,t))),$a.applyMask(n,c),Ka(c,t,n),{modules:c,version:e,errorCorrectionLevel:t,maskPattern:n,segments:i}}$l.create=function(e,t){if(typeof e>"u"||e==="")throw new Error("No input text");let n=ja.M,i,s;return typeof t<"u"&&(n=ja.from(t.errorCorrectionLevel,ja.M),i=ys.from(t.version),s=$a.from(t.maskPattern),t.toSJISFunc&&Cs.setToSJISFunction(t.toSJISFunc)),pp(e,i,n,s)}});var e0=ge(Vn=>{function ex(r){if(typeof r=="number"&&(r=r.toString()),typeof r!="string")throw new Error("Color should be defined as hex string");let e=r.slice().replace("#","").split("");if(e.length<3||e.length===5||e.length>8)throw new Error("Invalid hex color: "+r);(e.length===3||e.length===4)&&(e=Array.prototype.concat.apply([],e.map(function(n){return[n,n]}))),e.length===6&&e.push("F","F");let t=parseInt(e.join(""),16);return{r:t>>24&255,g:t>>16&255,b:t>>8&255,a:t&255,hex:"#"+e.slice(0,6).join("")}}Vn.getOptions=function(e){e||(e={}),e.color||(e.color={});let t=typeof e.margin>"u"||e.margin===null||e.margin<0?4:e.margin,n=e.width&&e.width>=21?e.width:void 0,i=e.scale||4;return{width:n,scale:n?4:i,margin:t,color:{dark:ex(e.color.dark||"#000000ff"),light:ex(e.color.light||"#ffffffff")},type:e.type,rendererOpts:e.rendererOpts||{}}};Vn.getScale=function(e,t){return t.width&&t.width>=e+t.margin*2?t.width/(e+t.margin*2):t.scale};Vn.getImageWidth=function(e,t){let n=Vn.getScale(e,t);return Math.floor((e+t.margin*2)*n)};Vn.qrToImageData=function(e,t,n){let i=t.modules.size,s=t.modules.data,a=Vn.getScale(i,n),l=Math.floor((i+n.margin*2)*a),c=n.margin*a,x=[n.color.light,n.color.dark];for(let h=0;h<l;h++)for(let o=0;o<l;o++){let u=(h*l+o)*4,f=n.color.light;if(h>=c&&o>=c&&h<l-c&&o<l-c){let d=Math.floor((h-c)/a),p=Math.floor((o-c)/a);f=x[s[d*i+p]?1:0]}e[u++]=f.r,e[u++]=f.g,e[u++]=f.b,e[u]=f.a}}});var tx=ge(As=>{var t0=e0();function mp(r,e,t){r.clearRect(0,0,e.width,e.height),e.style||(e.style={}),e.height=t,e.width=t,e.style.height=t+"px",e.style.width=t+"px"}function gp(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}As.render=function(e,t,n){let i=n,s=t;typeof i>"u"&&(!t||!t.getContext)&&(i=t,t=void 0),t||(s=gp()),i=t0.getOptions(i);let a=t0.getImageWidth(e.modules.size,i),l=s.getContext("2d"),c=l.createImageData(a,a);return t0.qrToImageData(c.data,e,i),mp(l,s,a),l.putImageData(c,0,0),s};As.renderToDataURL=function(e,t,n){let i=n;typeof i>"u"&&(!t||!t.getContext)&&(i=t,t=void 0),i||(i={});let s=As.render(e,t,i),a=i.type||"image/png",l=i.rendererOpts||{};return s.toDataURL(a,l.quality)}});var rx=ge(ix=>{var Ep=e0();function nx(r,e){let t=r.a/255,n=e+'="'+r.hex+'"';return t<1?n+" "+e+'-opacity="'+t.toFixed(2).slice(1)+'"':n}function n0(r,e,t){let n=r+e;return typeof t<"u"&&(n+=" "+t),n}function vp(r,e,t){let n="",i=0,s=!1,a=0;for(let l=0;l<r.length;l++){let c=Math.floor(l%e),x=Math.floor(l/e);!c&&!s&&(s=!0),r[l]?(a++,l>0&&c>0&&r[l-1]||(n+=s?n0("M",c+t,.5+x+t):n0("m",i,0),i=0,s=!1),c+1<e&&r[l+1]||(n+=n0("h",a),a=0)):i++}return n}ix.render=function(e,t,n){let i=Ep.getOptions(t),s=e.modules.size,a=e.modules.data,l=s+i.margin*2,c=i.color.light.a?"<path "+nx(i.color.light,"fill")+' d="M0 0h'+l+"v"+l+'H0z"/>':"",x="<path "+nx(i.color.dark,"stroke")+' d="'+vp(a,s,i.margin)+'"/>',h='viewBox="0 0 '+l+" "+l+'"',u='<svg xmlns="http://www.w3.org/2000/svg" '+(i.width?'width="'+i.width+'" height="'+i.width+'" ':"")+h+' shape-rendering="crispEdges">'+c+x+`</svg>
`;return typeof n=="function"&&n(null,u),u}});var ox=ge(nr=>{var yp=cl(),i0=Ql(),sx=tx(),Cp=rx();function r0(r,e,t,n,i){let s=[].slice.call(arguments,1),a=s.length,l=typeof s[a-1]=="function";if(!l&&!yp())throw new Error("Callback required as last argument");if(l){if(a<2)throw new Error("Too few arguments provided");a===2?(i=t,t=e,e=n=void 0):a===3&&(e.getContext&&typeof i>"u"?(i=n,n=void 0):(i=n,n=t,t=e,e=void 0))}else{if(a<1)throw new Error("Too few arguments provided");return a===1?(t=e,e=n=void 0):a===2&&!e.getContext&&(n=t,t=e,e=void 0),new Promise(function(c,x){try{let h=i0.create(t,n);c(r(h,e,n))}catch(h){x(h)}})}try{let c=i0.create(t,n);i(null,r(c,e,n))}catch(c){i(c)}}nr.create=i0.create;nr.toCanvas=r0.bind(null,sx.render);nr.toDataURL=r0.bind(null,sx.renderToDataURL);nr.toString=r0.bind(null,function(r,e,t){return Cp.render(r,t)})});var ax=ge((ir,s0)=>{(function(e,t){typeof ir=="object"&&typeof s0=="object"?s0.exports=t():typeof define=="function"&&define.amd?define([],t):typeof ir=="object"?ir.jsQR=t():e.jsQR=t()})(typeof self<"u"?self:ir,function(){return function(r){var e={};function t(n){if(e[n])return e[n].exports;var i=e[n]={i:n,l:!1,exports:{}};return r[n].call(i.exports,i,i.exports,t),i.l=!0,i.exports}return t.m=r,t.c=e,t.d=function(n,i,s){t.o(n,i)||Object.defineProperty(n,i,{configurable:!1,enumerable:!0,get:s})},t.n=function(n){var i=n&&n.__esModule?function(){return n.default}:function(){return n};return t.d(i,"a",i),i},t.o=function(n,i){return Object.prototype.hasOwnProperty.call(n,i)},t.p="",t(t.s=3)}([function(r,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var n=function(){function i(s,a){this.width=a,this.height=s.length/a,this.data=s}return i.createEmpty=function(s,a){return new i(new Uint8ClampedArray(s*a),s)},i.prototype.get=function(s,a){return s<0||s>=this.width||a<0||a>=this.height?!1:!!this.data[a*this.width+s]},i.prototype.set=function(s,a,l){this.data[a*this.width+s]=l?1:0},i.prototype.setRegion=function(s,a,l,c,x){for(var h=a;h<a+c;h++)for(var o=s;o<s+l;o++)this.set(o,h,!!x)},i}();e.BitMatrix=n},function(r,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var n=t(2);function i(a,l){return a^l}e.addOrSubtractGF=i;var s=function(){function a(l,c,x){this.primitive=l,this.size=c,this.generatorBase=x,this.expTable=new Array(this.size),this.logTable=new Array(this.size);for(var h=1,o=0;o<this.size;o++)this.expTable[o]=h,h=h*2,h>=this.size&&(h=(h^this.primitive)&this.size-1);for(var o=0;o<this.size-1;o++)this.logTable[this.expTable[o]]=o;this.zero=new n.default(this,Uint8ClampedArray.from([0])),this.one=new n.default(this,Uint8ClampedArray.from([1]))}return a.prototype.multiply=function(l,c){return l===0||c===0?0:this.expTable[(this.logTable[l]+this.logTable[c])%(this.size-1)]},a.prototype.inverse=function(l){if(l===0)throw new Error("Can't invert 0");return this.expTable[this.size-this.logTable[l]-1]},a.prototype.buildMonomial=function(l,c){if(l<0)throw new Error("Invalid monomial degree less than 0");if(c===0)return this.zero;var x=new Uint8ClampedArray(l+1);return x[0]=c,new n.default(this,x)},a.prototype.log=function(l){if(l===0)throw new Error("Can't take log(0)");return this.logTable[l]},a.prototype.exp=function(l){return this.expTable[l]},a}();e.default=s},function(r,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var n=t(1),i=function(){function s(a,l){if(l.length===0)throw new Error("No coefficients.");this.field=a;var c=l.length;if(c>1&&l[0]===0){for(var x=1;x<c&&l[x]===0;)x++;if(x===c)this.coefficients=a.zero.coefficients;else{this.coefficients=new Uint8ClampedArray(c-x);for(var h=0;h<this.coefficients.length;h++)this.coefficients[h]=l[x+h]}}else this.coefficients=l}return s.prototype.degree=function(){return this.coefficients.length-1},s.prototype.isZero=function(){return this.coefficients[0]===0},s.prototype.getCoefficient=function(a){return this.coefficients[this.coefficients.length-1-a]},s.prototype.addOrSubtract=function(a){var l;if(this.isZero())return a;if(a.isZero())return this;var c=this.coefficients,x=a.coefficients;c.length>x.length&&(l=[x,c],c=l[0],x=l[1]);for(var h=new Uint8ClampedArray(x.length),o=x.length-c.length,u=0;u<o;u++)h[u]=x[u];for(var u=o;u<x.length;u++)h[u]=n.addOrSubtractGF(c[u-o],x[u]);return new s(this.field,h)},s.prototype.multiply=function(a){if(a===0)return this.field.zero;if(a===1)return this;for(var l=this.coefficients.length,c=new Uint8ClampedArray(l),x=0;x<l;x++)c[x]=this.field.multiply(this.coefficients[x],a);return new s(this.field,c)},s.prototype.multiplyPoly=function(a){if(this.isZero()||a.isZero())return this.field.zero;for(var l=this.coefficients,c=l.length,x=a.coefficients,h=x.length,o=new Uint8ClampedArray(c+h-1),u=0;u<c;u++)for(var f=l[u],d=0;d<h;d++)o[u+d]=n.addOrSubtractGF(o[u+d],this.field.multiply(f,x[d]));return new s(this.field,o)},s.prototype.multiplyByMonomial=function(a,l){if(a<0)throw new Error("Invalid degree less than 0");if(l===0)return this.field.zero;for(var c=this.coefficients.length,x=new Uint8ClampedArray(c+a),h=0;h<c;h++)x[h]=this.field.multiply(this.coefficients[h],l);return new s(this.field,x)},s.prototype.evaluateAt=function(a){var l=0;if(a===0)return this.getCoefficient(0);var c=this.coefficients.length;if(a===1)return this.coefficients.forEach(function(h){l=n.addOrSubtractGF(l,h)}),l;l=this.coefficients[0];for(var x=1;x<c;x++)l=n.addOrSubtractGF(this.field.multiply(a,l),this.coefficients[x]);return l},s}();e.default=i},function(r,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var n=t(4),i=t(5),s=t(11),a=t(12);function l(h){var o=a.locate(h);if(!o)return null;for(var u=0,f=o;u<f.length;u++){var d=f[u],p=s.extract(h,d),v=i.decode(p.matrix);if(v)return{binaryData:v.bytes,data:v.text,chunks:v.chunks,version:v.version,location:{topRightCorner:p.mappingFunction(d.dimension,0),topLeftCorner:p.mappingFunction(0,0),bottomRightCorner:p.mappingFunction(d.dimension,d.dimension),bottomLeftCorner:p.mappingFunction(0,d.dimension),topRightFinderPattern:d.topRight,topLeftFinderPattern:d.topLeft,bottomLeftFinderPattern:d.bottomLeft,bottomRightAlignmentPattern:d.alignmentPattern}}}return null}var c={inversionAttempts:"attemptBoth"};function x(h,o,u,f){f===void 0&&(f={});var d=c;Object.keys(d||{}).forEach(function(C){d[C]=f[C]||d[C]});var p=d.inversionAttempts==="attemptBoth"||d.inversionAttempts==="invertFirst",v=d.inversionAttempts==="onlyInvert"||d.inversionAttempts==="invertFirst",E=n.binarize(h,o,u,p),m=E.binarized,g=E.inverted,y=l(v?g:m);return!y&&(d.inversionAttempts==="attemptBoth"||d.inversionAttempts==="invertFirst")&&(y=l(v?m:g)),y}x.default=x,e.default=x},function(r,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var n=t(0),i=8,s=24;function a(x,h,o){return x<h?h:x>o?o:x}var l=function(){function x(h,o){this.width=h,this.data=new Uint8ClampedArray(h*o)}return x.prototype.get=function(h,o){return this.data[o*this.width+h]},x.prototype.set=function(h,o,u){this.data[o*this.width+h]=u},x}();function c(x,h,o,u){if(x.length!==h*o*4)throw new Error("Malformed data passed to binarizer.");for(var f=new l(h,o),d=0;d<h;d++)for(var p=0;p<o;p++){var v=x[(p*h+d)*4+0],E=x[(p*h+d)*4+1],m=x[(p*h+d)*4+2];f.set(d,p,.2126*v+.7152*E+.0722*m)}for(var g=Math.ceil(h/i),y=Math.ceil(o/i),C=new l(g,y),A=0;A<y;A++)for(var B=0;B<g;B++){for(var _=0,b=1/0,M=0,p=0;p<i;p++)for(var d=0;d<i;d++){var S=f.get(B*i+d,A*i+p);_+=S,b=Math.min(b,S),M=Math.max(M,S)}var w=_/Math.pow(i,2);if(M-b<=s&&(w=b/2,A>0&&B>0)){var P=(C.get(B,A-1)+2*C.get(B-1,A)+C.get(B-1,A-1))/4;b<P&&(w=P)}C.set(B,A,w)}var O=n.BitMatrix.createEmpty(h,o),R=null;u&&(R=n.BitMatrix.createEmpty(h,o));for(var A=0;A<y;A++)for(var B=0;B<g;B++){for(var W=a(B,2,g-3),Q=a(A,2,y-3),_=0,ne=-2;ne<=2;ne++)for(var L=-2;L<=2;L++)_+=C.get(W+ne,Q+L);for(var re=_/25,ne=0;ne<i;ne++)for(var L=0;L<i;L++){var d=B*i+ne,p=A*i+L,te=f.get(d,p);O.set(d,p,te<=re),u&&R.set(d,p,!(te<=re))}}return u?{binarized:O,inverted:R}:{binarized:O}}e.binarize=c},function(r,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var n=t(0),i=t(6),s=t(9),a=t(10);function l(m,g){for(var y=m^g,C=0;y;)C++,y&=y-1;return C}function c(m,g){return g<<1|m}var x=[{bits:21522,formatInfo:{errorCorrectionLevel:1,dataMask:0}},{bits:20773,formatInfo:{errorCorrectionLevel:1,dataMask:1}},{bits:24188,formatInfo:{errorCorrectionLevel:1,dataMask:2}},{bits:23371,formatInfo:{errorCorrectionLevel:1,dataMask:3}},{bits:17913,formatInfo:{errorCorrectionLevel:1,dataMask:4}},{bits:16590,formatInfo:{errorCorrectionLevel:1,dataMask:5}},{bits:20375,formatInfo:{errorCorrectionLevel:1,dataMask:6}},{bits:19104,formatInfo:{errorCorrectionLevel:1,dataMask:7}},{bits:30660,formatInfo:{errorCorrectionLevel:0,dataMask:0}},{bits:29427,formatInfo:{errorCorrectionLevel:0,dataMask:1}},{bits:32170,formatInfo:{errorCorrectionLevel:0,dataMask:2}},{bits:30877,formatInfo:{errorCorrectionLevel:0,dataMask:3}},{bits:26159,formatInfo:{errorCorrectionLevel:0,dataMask:4}},{bits:25368,formatInfo:{errorCorrectionLevel:0,dataMask:5}},{bits:27713,formatInfo:{errorCorrectionLevel:0,dataMask:6}},{bits:26998,formatInfo:{errorCorrectionLevel:0,dataMask:7}},{bits:5769,formatInfo:{errorCorrectionLevel:3,dataMask:0}},{bits:5054,formatInfo:{errorCorrectionLevel:3,dataMask:1}},{bits:7399,formatInfo:{errorCorrectionLevel:3,dataMask:2}},{bits:6608,formatInfo:{errorCorrectionLevel:3,dataMask:3}},{bits:1890,formatInfo:{errorCorrectionLevel:3,dataMask:4}},{bits:597,formatInfo:{errorCorrectionLevel:3,dataMask:5}},{bits:3340,formatInfo:{errorCorrectionLevel:3,dataMask:6}},{bits:2107,formatInfo:{errorCorrectionLevel:3,dataMask:7}},{bits:13663,formatInfo:{errorCorrectionLevel:2,dataMask:0}},{bits:12392,formatInfo:{errorCorrectionLevel:2,dataMask:1}},{bits:16177,formatInfo:{errorCorrectionLevel:2,dataMask:2}},{bits:14854,formatInfo:{errorCorrectionLevel:2,dataMask:3}},{bits:9396,formatInfo:{errorCorrectionLevel:2,dataMask:4}},{bits:8579,formatInfo:{errorCorrectionLevel:2,dataMask:5}},{bits:11994,formatInfo:{errorCorrectionLevel:2,dataMask:6}},{bits:11245,formatInfo:{errorCorrectionLevel:2,dataMask:7}}],h=[function(m){return(m.y+m.x)%2===0},function(m){return m.y%2===0},function(m){return m.x%3===0},function(m){return(m.y+m.x)%3===0},function(m){return(Math.floor(m.y/2)+Math.floor(m.x/3))%2===0},function(m){return m.x*m.y%2+m.x*m.y%3===0},function(m){return(m.y*m.x%2+m.y*m.x%3)%2===0},function(m){return((m.y+m.x)%2+m.y*m.x%3)%2===0}];function o(m){var g=17+4*m.versionNumber,y=n.BitMatrix.createEmpty(g,g);y.setRegion(0,0,9,9,!0),y.setRegion(g-8,0,8,9,!0),y.setRegion(0,g-8,9,8,!0);for(var C=0,A=m.alignmentPatternCenters;C<A.length;C++)for(var B=A[C],_=0,b=m.alignmentPatternCenters;_<b.length;_++){var M=b[_];B===6&&M===6||B===6&&M===g-7||B===g-7&&M===6||y.setRegion(B-2,M-2,5,5,!0)}return y.setRegion(6,9,1,g-17,!0),y.setRegion(9,6,g-17,1,!0),m.versionNumber>6&&(y.setRegion(g-11,0,3,6,!0),y.setRegion(0,g-11,6,3,!0)),y}function u(m,g,y){for(var C=h[y.dataMask],A=m.height,B=o(g),_=[],b=0,M=0,S=!0,w=A-1;w>0;w-=2){w===6&&w--;for(var P=0;P<A;P++)for(var O=S?A-1-P:P,R=0;R<2;R++){var W=w-R;if(!B.get(W,O)){M++;var Q=m.get(W,O);C({y:O,x:W})&&(Q=!Q),b=c(Q,b),M===8&&(_.push(b),M=0,b=0)}}S=!S}return _}function f(m){var g=m.height,y=Math.floor((g-17)/4);if(y<=6)return a.VERSIONS[y-1];for(var C=0,A=5;A>=0;A--)for(var B=g-9;B>=g-11;B--)C=c(m.get(B,A),C);for(var _=0,B=5;B>=0;B--)for(var A=g-9;A>=g-11;A--)_=c(m.get(B,A),_);for(var b=1/0,M,S=0,w=a.VERSIONS;S<w.length;S++){var P=w[S];if(P.infoBits===C||P.infoBits===_)return P;var O=l(C,P.infoBits);O<b&&(M=P,b=O),O=l(_,P.infoBits),O<b&&(M=P,b=O)}if(b<=3)return M}function d(m){for(var g=0,y=0;y<=8;y++)y!==6&&(g=c(m.get(y,8),g));for(var C=7;C>=0;C--)C!==6&&(g=c(m.get(8,C),g));for(var A=m.height,B=0,C=A-1;C>=A-7;C--)B=c(m.get(8,C),B);for(var y=A-8;y<A;y++)B=c(m.get(y,8),B);for(var _=1/0,b=null,M=0,S=x;M<S.length;M++){var w=S[M],P=w.bits,O=w.formatInfo;if(P===g||P===B)return O;var R=l(g,P);R<_&&(b=O,_=R),g!==B&&(R=l(B,P),R<_&&(b=O,_=R))}return _<=3?b:null}function p(m,g,y){var C=g.errorCorrectionLevels[y],A=[],B=0;if(C.ecBlocks.forEach(function(Q){for(var ne=0;ne<Q.numBlocks;ne++)A.push({numDataCodewords:Q.dataCodewordsPerBlock,codewords:[]}),B+=Q.dataCodewordsPerBlock+C.ecCodewordsPerBlock}),m.length<B)return null;m=m.slice(0,B);for(var _=C.ecBlocks[0].dataCodewordsPerBlock,b=0;b<_;b++)for(var M=0,S=A;M<S.length;M++){var w=S[M];w.codewords.push(m.shift())}if(C.ecBlocks.length>1)for(var P=C.ecBlocks[0].numBlocks,O=C.ecBlocks[1].numBlocks,b=0;b<O;b++)A[P+b].codewords.push(m.shift());for(;m.length>0;)for(var R=0,W=A;R<W.length;R++){var w=W[R];w.codewords.push(m.shift())}return A}function v(m){var g=f(m);if(!g)return null;var y=d(m);if(!y)return null;var C=u(m,g,y),A=p(C,g,y.errorCorrectionLevel);if(!A)return null;for(var B=A.reduce(function(R,W){return R+W.numDataCodewords},0),_=new Uint8ClampedArray(B),b=0,M=0,S=A;M<S.length;M++){var w=S[M],P=s.decode(w.codewords,w.codewords.length-w.numDataCodewords);if(!P)return null;for(var O=0;O<w.numDataCodewords;O++)_[b++]=P[O]}try{return i.decode(_,g.versionNumber)}catch{return null}}function E(m){if(m==null)return null;var g=v(m);if(g)return g;for(var y=0;y<m.width;y++)for(var C=y+1;C<m.height;C++)m.get(y,C)!==m.get(C,y)&&(m.set(y,C,!m.get(y,C)),m.set(C,y,!m.get(C,y)));return v(m)}e.decode=E},function(r,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var n=t(7),i=t(8),s;(function(f){f.Numeric="numeric",f.Alphanumeric="alphanumeric",f.Byte="byte",f.Kanji="kanji",f.ECI="eci"})(s=e.Mode||(e.Mode={}));var a;(function(f){f[f.Terminator=0]="Terminator",f[f.Numeric=1]="Numeric",f[f.Alphanumeric=2]="Alphanumeric",f[f.Byte=4]="Byte",f[f.Kanji=8]="Kanji",f[f.ECI=7]="ECI"})(a||(a={}));function l(f,d){for(var p=[],v="",E=[10,12,14][d],m=f.readBits(E);m>=3;){var g=f.readBits(10);if(g>=1e3)throw new Error("Invalid numeric value above 999");var y=Math.floor(g/100),C=Math.floor(g/10)%10,A=g%10;p.push(48+y,48+C,48+A),v+=y.toString()+C.toString()+A.toString(),m-=3}if(m===2){var g=f.readBits(7);if(g>=100)throw new Error("Invalid numeric value above 99");var y=Math.floor(g/10),C=g%10;p.push(48+y,48+C),v+=y.toString()+C.toString()}else if(m===1){var g=f.readBits(4);if(g>=10)throw new Error("Invalid numeric value above 9");p.push(48+g),v+=g.toString()}return{bytes:p,text:v}}var c=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function x(f,d){for(var p=[],v="",E=[9,11,13][d],m=f.readBits(E);m>=2;){var g=f.readBits(11),y=Math.floor(g/45),C=g%45;p.push(c[y].charCodeAt(0),c[C].charCodeAt(0)),v+=c[y]+c[C],m-=2}if(m===1){var y=f.readBits(6);p.push(c[y].charCodeAt(0)),v+=c[y]}return{bytes:p,text:v}}function h(f,d){for(var p=[],v="",E=[8,16,16][d],m=f.readBits(E),g=0;g<m;g++){var y=f.readBits(8);p.push(y)}try{v+=decodeURIComponent(p.map(function(C){return"%"+("0"+C.toString(16)).substr(-2)}).join(""))}catch{}return{bytes:p,text:v}}function o(f,d){for(var p=[],v="",E=[8,10,12][d],m=f.readBits(E),g=0;g<m;g++){var y=f.readBits(13),C=Math.floor(y/192)<<8|y%192;C<7936?C+=33088:C+=49472,p.push(C>>8,C&255),v+=String.fromCharCode(i.shiftJISTable[C])}return{bytes:p,text:v}}function u(f,d){for(var p,v,E,m,g=new n.BitStream(f),y=d<=9?0:d<=26?1:2,C={text:"",bytes:[],chunks:[],version:d};g.available()>=4;){var A=g.readBits(4);if(A===a.Terminator)return C;if(A===a.ECI)g.readBits(1)===0?C.chunks.push({type:s.ECI,assignmentNumber:g.readBits(7)}):g.readBits(1)===0?C.chunks.push({type:s.ECI,assignmentNumber:g.readBits(14)}):g.readBits(1)===0?C.chunks.push({type:s.ECI,assignmentNumber:g.readBits(21)}):C.chunks.push({type:s.ECI,assignmentNumber:-1});else if(A===a.Numeric){var B=l(g,y);C.text+=B.text,(p=C.bytes).push.apply(p,B.bytes),C.chunks.push({type:s.Numeric,text:B.text})}else if(A===a.Alphanumeric){var _=x(g,y);C.text+=_.text,(v=C.bytes).push.apply(v,_.bytes),C.chunks.push({type:s.Alphanumeric,text:_.text})}else if(A===a.Byte){var b=h(g,y);C.text+=b.text,(E=C.bytes).push.apply(E,b.bytes),C.chunks.push({type:s.Byte,bytes:b.bytes,text:b.text})}else if(A===a.Kanji){var M=o(g,y);C.text+=M.text,(m=C.bytes).push.apply(m,M.bytes),C.chunks.push({type:s.Kanji,bytes:M.bytes,text:M.text})}}if(g.available()===0||g.readBits(g.available())===0)return C}e.decode=u},function(r,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var n=function(){function i(s){this.byteOffset=0,this.bitOffset=0,this.bytes=s}return i.prototype.readBits=function(s){if(s<1||s>32||s>this.available())throw new Error("Cannot read "+s.toString()+" bits");var a=0;if(this.bitOffset>0){var l=8-this.bitOffset,c=s<l?s:l,x=l-c,h=255>>8-c<<x;a=(this.bytes[this.byteOffset]&h)>>x,s-=c,this.bitOffset+=c,this.bitOffset===8&&(this.bitOffset=0,this.byteOffset++)}if(s>0){for(;s>=8;)a=a<<8|this.bytes[this.byteOffset]&255,this.byteOffset++,s-=8;if(s>0){var x=8-s,h=255>>x<<x;a=a<<s|(this.bytes[this.byteOffset]&h)>>x,this.bitOffset+=s}}return a},i.prototype.available=function(){return 8*(this.bytes.length-this.byteOffset)-this.bitOffset},i}();e.BitStream=n},function(r,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.shiftJISTable={32:32,33:33,34:34,35:35,36:36,37:37,38:38,39:39,40:40,41:41,42:42,43:43,44:44,45:45,46:46,47:47,48:48,49:49,50:50,51:51,52:52,53:53,54:54,55:55,56:56,57:57,58:58,59:59,60:60,61:61,62:62,63:63,64:64,65:65,66:66,67:67,68:68,69:69,70:70,71:71,72:72,73:73,74:74,75:75,76:76,77:77,78:78,79:79,80:80,81:81,82:82,83:83,84:84,85:85,86:86,87:87,88:88,89:89,90:90,91:91,92:165,93:93,94:94,95:95,96:96,97:97,98:98,99:99,100:100,101:101,102:102,103:103,104:104,105:105,106:106,107:107,108:108,109:109,110:110,111:111,112:112,113:113,114:114,115:115,116:116,117:117,118:118,119:119,120:120,121:121,122:122,123:123,124:124,125:125,126:8254,33088:12288,33089:12289,33090:12290,33091:65292,33092:65294,33093:12539,33094:65306,33095:65307,33096:65311,33097:65281,33098:12443,33099:12444,33100:180,33101:65344,33102:168,33103:65342,33104:65507,33105:65343,33106:12541,33107:12542,33108:12445,33109:12446,33110:12291,33111:20189,33112:12293,33113:12294,33114:12295,33115:12540,33116:8213,33117:8208,33118:65295,33119:92,33120:12316,33121:8214,33122:65372,33123:8230,33124:8229,33125:8216,33126:8217,33127:8220,33128:8221,33129:65288,33130:65289,33131:12308,33132:12309,33133:65339,33134:65341,33135:65371,33136:65373,33137:12296,33138:12297,33139:12298,33140:12299,33141:12300,33142:12301,33143:12302,33144:12303,33145:12304,33146:12305,33147:65291,33148:8722,33149:177,33150:215,33152:247,33153:65309,33154:8800,33155:65308,33156:65310,33157:8806,33158:8807,33159:8734,33160:8756,33161:9794,33162:9792,33163:176,33164:8242,33165:8243,33166:8451,33167:65509,33168:65284,33169:162,33170:163,33171:65285,33172:65283,33173:65286,33174:65290,33175:65312,33176:167,33177:9734,33178:9733,33179:9675,33180:9679,33181:9678,33182:9671,33183:9670,33184:9633,33185:9632,33186:9651,33187:9650,33188:9661,33189:9660,33190:8251,33191:12306,33192:8594,33193:8592,33194:8593,33195:8595,33196:12307,33208:8712,33209:8715,33210:8838,33211:8839,33212:8834,33213:8835,33214:8746,33215:8745,33224:8743,33225:8744,33226:172,33227:8658,33228:8660,33229:8704,33230:8707,33242:8736,33243:8869,33244:8978,33245:8706,33246:8711,33247:8801,33248:8786,33249:8810,33250:8811,33251:8730,33252:8765,33253:8733,33254:8757,33255:8747,33256:8748,33264:8491,33265:8240,33266:9839,33267:9837,33268:9834,33269:8224,33270:8225,33271:182,33276:9711,33359:65296,33360:65297,33361:65298,33362:65299,33363:65300,33364:65301,33365:65302,33366:65303,33367:65304,33368:65305,33376:65313,33377:65314,33378:65315,33379:65316,33380:65317,33381:65318,33382:65319,33383:65320,33384:65321,33385:65322,33386:65323,33387:65324,33388:65325,33389:65326,33390:65327,33391:65328,33392:65329,33393:65330,33394:65331,33395:65332,33396:65333,33397:65334,33398:65335,33399:65336,33400:65337,33401:65338,33409:65345,33410:65346,33411:65347,33412:65348,33413:65349,33414:65350,33415:65351,33416:65352,33417:65353,33418:65354,33419:65355,33420:65356,33421:65357,33422:65358,33423:65359,33424:65360,33425:65361,33426:65362,33427:65363,33428:65364,33429:65365,33430:65366,33431:65367,33432:65368,33433:65369,33434:65370,33439:12353,33440:12354,33441:12355,33442:12356,33443:12357,33444:12358,33445:12359,33446:12360,33447:12361,33448:12362,33449:12363,33450:12364,33451:12365,33452:12366,33453:12367,33454:12368,33455:12369,33456:12370,33457:12371,33458:12372,33459:12373,33460:12374,33461:12375,33462:12376,33463:12377,33464:12378,33465:12379,33466:12380,33467:12381,33468:12382,33469:12383,33470:12384,33471:12385,33472:12386,33473:12387,33474:12388,33475:12389,33476:12390,33477:12391,33478:12392,33479:12393,33480:12394,33481:12395,33482:12396,33483:12397,33484:12398,33485:12399,33486:12400,33487:12401,33488:12402,33489:12403,33490:12404,33491:12405,33492:12406,33493:12407,33494:12408,33495:12409,33496:12410,33497:12411,33498:12412,33499:12413,33500:12414,33501:12415,33502:12416,33503:12417,33504:12418,33505:12419,33506:12420,33507:12421,33508:12422,33509:12423,33510:12424,33511:12425,33512:12426,33513:12427,33514:12428,33515:12429,33516:12430,33517:12431,33518:12432,33519:12433,33520:12434,33521:12435,33600:12449,33601:12450,33602:12451,33603:12452,33604:12453,33605:12454,33606:12455,33607:12456,33608:12457,33609:12458,33610:12459,33611:12460,33612:12461,33613:12462,33614:12463,33615:12464,33616:12465,33617:12466,33618:12467,33619:12468,33620:12469,33621:12470,33622:12471,33623:12472,33624:12473,33625:12474,33626:12475,33627:12476,33628:12477,33629:12478,33630:12479,33631:12480,33632:12481,33633:12482,33634:12483,33635:12484,33636:12485,33637:12486,33638:12487,33639:12488,33640:12489,33641:12490,33642:12491,33643:12492,33644:12493,33645:12494,33646:12495,33647:12496,33648:12497,33649:12498,33650:12499,33651:12500,33652:12501,33653:12502,33654:12503,33655:12504,33656:12505,33657:12506,33658:12507,33659:12508,33660:12509,33661:12510,33662:12511,33664:12512,33665:12513,33666:12514,33667:12515,33668:12516,33669:12517,33670:12518,33671:12519,33672:12520,33673:12521,33674:12522,33675:12523,33676:12524,33677:12525,33678:12526,33679:12527,33680:12528,33681:12529,33682:12530,33683:12531,33684:12532,33685:12533,33686:12534,33695:913,33696:914,33697:915,33698:916,33699:917,33700:918,33701:919,33702:920,33703:921,33704:922,33705:923,33706:924,33707:925,33708:926,33709:927,33710:928,33711:929,33712:931,33713:932,33714:933,33715:934,33716:935,33717:936,33718:937,33727:945,33728:946,33729:947,33730:948,33731:949,33732:950,33733:951,33734:952,33735:953,33736:954,33737:955,33738:956,33739:957,33740:958,33741:959,33742:960,33743:961,33744:963,33745:964,33746:965,33747:966,33748:967,33749:968,33750:969,33856:1040,33857:1041,33858:1042,33859:1043,33860:1044,33861:1045,33862:1025,33863:1046,33864:1047,33865:1048,33866:1049,33867:1050,33868:1051,33869:1052,33870:1053,33871:1054,33872:1055,33873:1056,33874:1057,33875:1058,33876:1059,33877:1060,33878:1061,33879:1062,33880:1063,33881:1064,33882:1065,33883:1066,33884:1067,33885:1068,33886:1069,33887:1070,33888:1071,33904:1072,33905:1073,33906:1074,33907:1075,33908:1076,33909:1077,33910:1105,33911:1078,33912:1079,33913:1080,33914:1081,33915:1082,33916:1083,33917:1084,33918:1085,33920:1086,33921:1087,33922:1088,33923:1089,33924:1090,33925:1091,33926:1092,33927:1093,33928:1094,33929:1095,33930:1096,33931:1097,33932:1098,33933:1099,33934:1100,33935:1101,33936:1102,33937:1103,33951:9472,33952:9474,33953:9484,33954:9488,33955:9496,33956:9492,33957:9500,33958:9516,33959:9508,33960:9524,33961:9532,33962:9473,33963:9475,33964:9487,33965:9491,33966:9499,33967:9495,33968:9507,33969:9523,33970:9515,33971:9531,33972:9547,33973:9504,33974:9519,33975:9512,33976:9527,33977:9535,33978:9501,33979:9520,33980:9509,33981:9528,33982:9538,34975:20124,34976:21782,34977:23043,34978:38463,34979:21696,34980:24859,34981:25384,34982:23030,34983:36898,34984:33909,34985:33564,34986:31312,34987:24746,34988:25569,34989:28197,34990:26093,34991:33894,34992:33446,34993:39925,34994:26771,34995:22311,34996:26017,34997:25201,34998:23451,34999:22992,35e3:34427,35001:39156,35002:32098,35003:32190,35004:39822,35005:25110,35006:31903,35007:34999,35008:23433,35009:24245,35010:25353,35011:26263,35012:26696,35013:38343,35014:38797,35015:26447,35016:20197,35017:20234,35018:20301,35019:20381,35020:20553,35021:22258,35022:22839,35023:22996,35024:23041,35025:23561,35026:24799,35027:24847,35028:24944,35029:26131,35030:26885,35031:28858,35032:30031,35033:30064,35034:31227,35035:32173,35036:32239,35037:32963,35038:33806,35039:34915,35040:35586,35041:36949,35042:36986,35043:21307,35044:20117,35045:20133,35046:22495,35047:32946,35048:37057,35049:30959,35050:19968,35051:22769,35052:28322,35053:36920,35054:31282,35055:33576,35056:33419,35057:39983,35058:20801,35059:21360,35060:21693,35061:21729,35062:22240,35063:23035,35064:24341,35065:39154,35066:28139,35067:32996,35068:34093,35136:38498,35137:38512,35138:38560,35139:38907,35140:21515,35141:21491,35142:23431,35143:28879,35144:32701,35145:36802,35146:38632,35147:21359,35148:40284,35149:31418,35150:19985,35151:30867,35152:33276,35153:28198,35154:22040,35155:21764,35156:27421,35157:34074,35158:39995,35159:23013,35160:21417,35161:28006,35162:29916,35163:38287,35164:22082,35165:20113,35166:36939,35167:38642,35168:33615,35169:39180,35170:21473,35171:21942,35172:23344,35173:24433,35174:26144,35175:26355,35176:26628,35177:27704,35178:27891,35179:27945,35180:29787,35181:30408,35182:31310,35183:38964,35184:33521,35185:34907,35186:35424,35187:37613,35188:28082,35189:30123,35190:30410,35191:39365,35192:24742,35193:35585,35194:36234,35195:38322,35196:27022,35197:21421,35198:20870,35200:22290,35201:22576,35202:22852,35203:23476,35204:24310,35205:24616,35206:25513,35207:25588,35208:27839,35209:28436,35210:28814,35211:28948,35212:29017,35213:29141,35214:29503,35215:32257,35216:33398,35217:33489,35218:34199,35219:36960,35220:37467,35221:40219,35222:22633,35223:26044,35224:27738,35225:29989,35226:20985,35227:22830,35228:22885,35229:24448,35230:24540,35231:25276,35232:26106,35233:27178,35234:27431,35235:27572,35236:29579,35237:32705,35238:35158,35239:40236,35240:40206,35241:40644,35242:23713,35243:27798,35244:33659,35245:20740,35246:23627,35247:25014,35248:33222,35249:26742,35250:29281,35251:20057,35252:20474,35253:21368,35254:24681,35255:28201,35256:31311,35257:38899,35258:19979,35259:21270,35260:20206,35261:20309,35262:20285,35263:20385,35264:20339,35265:21152,35266:21487,35267:22025,35268:22799,35269:23233,35270:23478,35271:23521,35272:31185,35273:26247,35274:26524,35275:26550,35276:27468,35277:27827,35278:28779,35279:29634,35280:31117,35281:31166,35282:31292,35283:31623,35284:33457,35285:33499,35286:33540,35287:33655,35288:33775,35289:33747,35290:34662,35291:35506,35292:22057,35293:36008,35294:36838,35295:36942,35296:38686,35297:34442,35298:20420,35299:23784,35300:25105,35301:29273,35302:30011,35303:33253,35304:33469,35305:34558,35306:36032,35307:38597,35308:39187,35309:39381,35310:20171,35311:20250,35312:35299,35313:22238,35314:22602,35315:22730,35316:24315,35317:24555,35318:24618,35319:24724,35320:24674,35321:25040,35322:25106,35323:25296,35324:25913,35392:39745,35393:26214,35394:26800,35395:28023,35396:28784,35397:30028,35398:30342,35399:32117,35400:33445,35401:34809,35402:38283,35403:38542,35404:35997,35405:20977,35406:21182,35407:22806,35408:21683,35409:23475,35410:23830,35411:24936,35412:27010,35413:28079,35414:30861,35415:33995,35416:34903,35417:35442,35418:37799,35419:39608,35420:28012,35421:39336,35422:34521,35423:22435,35424:26623,35425:34510,35426:37390,35427:21123,35428:22151,35429:21508,35430:24275,35431:25313,35432:25785,35433:26684,35434:26680,35435:27579,35436:29554,35437:30906,35438:31339,35439:35226,35440:35282,35441:36203,35442:36611,35443:37101,35444:38307,35445:38548,35446:38761,35447:23398,35448:23731,35449:27005,35450:38989,35451:38990,35452:25499,35453:31520,35454:27179,35456:27263,35457:26806,35458:39949,35459:28511,35460:21106,35461:21917,35462:24688,35463:25324,35464:27963,35465:28167,35466:28369,35467:33883,35468:35088,35469:36676,35470:19988,35471:39993,35472:21494,35473:26907,35474:27194,35475:38788,35476:26666,35477:20828,35478:31427,35479:33970,35480:37340,35481:37772,35482:22107,35483:40232,35484:26658,35485:33541,35486:33841,35487:31909,35488:21e3,35489:33477,35490:29926,35491:20094,35492:20355,35493:20896,35494:23506,35495:21002,35496:21208,35497:21223,35498:24059,35499:21914,35500:22570,35501:23014,35502:23436,35503:23448,35504:23515,35505:24178,35506:24185,35507:24739,35508:24863,35509:24931,35510:25022,35511:25563,35512:25954,35513:26577,35514:26707,35515:26874,35516:27454,35517:27475,35518:27735,35519:28450,35520:28567,35521:28485,35522:29872,35523:29976,35524:30435,35525:30475,35526:31487,35527:31649,35528:31777,35529:32233,35530:32566,35531:32752,35532:32925,35533:33382,35534:33694,35535:35251,35536:35532,35537:36011,35538:36996,35539:37969,35540:38291,35541:38289,35542:38306,35543:38501,35544:38867,35545:39208,35546:33304,35547:20024,35548:21547,35549:23736,35550:24012,35551:29609,35552:30284,35553:30524,35554:23721,35555:32747,35556:36107,35557:38593,35558:38929,35559:38996,35560:39e3,35561:20225,35562:20238,35563:21361,35564:21916,35565:22120,35566:22522,35567:22855,35568:23305,35569:23492,35570:23696,35571:24076,35572:24190,35573:24524,35574:25582,35575:26426,35576:26071,35577:26082,35578:26399,35579:26827,35580:26820,35648:27231,35649:24112,35650:27589,35651:27671,35652:27773,35653:30079,35654:31048,35655:23395,35656:31232,35657:32e3,35658:24509,35659:35215,35660:35352,35661:36020,35662:36215,35663:36556,35664:36637,35665:39138,35666:39438,35667:39740,35668:20096,35669:20605,35670:20736,35671:22931,35672:23452,35673:25135,35674:25216,35675:25836,35676:27450,35677:29344,35678:30097,35679:31047,35680:32681,35681:34811,35682:35516,35683:35696,35684:25516,35685:33738,35686:38816,35687:21513,35688:21507,35689:21931,35690:26708,35691:27224,35692:35440,35693:30759,35694:26485,35695:40653,35696:21364,35697:23458,35698:33050,35699:34384,35700:36870,35701:19992,35702:20037,35703:20167,35704:20241,35705:21450,35706:21560,35707:23470,35708:24339,35709:24613,35710:25937,35712:26429,35713:27714,35714:27762,35715:27875,35716:28792,35717:29699,35718:31350,35719:31406,35720:31496,35721:32026,35722:31998,35723:32102,35724:26087,35725:29275,35726:21435,35727:23621,35728:24040,35729:25298,35730:25312,35731:25369,35732:28192,35733:34394,35734:35377,35735:36317,35736:37624,35737:28417,35738:31142,35739:39770,35740:20136,35741:20139,35742:20140,35743:20379,35744:20384,35745:20689,35746:20807,35747:31478,35748:20849,35749:20982,35750:21332,35751:21281,35752:21375,35753:21483,35754:21932,35755:22659,35756:23777,35757:24375,35758:24394,35759:24623,35760:24656,35761:24685,35762:25375,35763:25945,35764:27211,35765:27841,35766:29378,35767:29421,35768:30703,35769:33016,35770:33029,35771:33288,35772:34126,35773:37111,35774:37857,35775:38911,35776:39255,35777:39514,35778:20208,35779:20957,35780:23597,35781:26241,35782:26989,35783:23616,35784:26354,35785:26997,35786:29577,35787:26704,35788:31873,35789:20677,35790:21220,35791:22343,35792:24062,35793:37670,35794:26020,35795:27427,35796:27453,35797:29748,35798:31105,35799:31165,35800:31563,35801:32202,35802:33465,35803:33740,35804:34943,35805:35167,35806:35641,35807:36817,35808:37329,35809:21535,35810:37504,35811:20061,35812:20534,35813:21477,35814:21306,35815:29399,35816:29590,35817:30697,35818:33510,35819:36527,35820:39366,35821:39368,35822:39378,35823:20855,35824:24858,35825:34398,35826:21936,35827:31354,35828:20598,35829:23507,35830:36935,35831:38533,35832:20018,35833:27355,35834:37351,35835:23633,35836:23624,35904:25496,35905:31391,35906:27795,35907:38772,35908:36705,35909:31402,35910:29066,35911:38536,35912:31874,35913:26647,35914:32368,35915:26705,35916:37740,35917:21234,35918:21531,35919:34219,35920:35347,35921:32676,35922:36557,35923:37089,35924:21350,35925:34952,35926:31041,35927:20418,35928:20670,35929:21009,35930:20804,35931:21843,35932:22317,35933:29674,35934:22411,35935:22865,35936:24418,35937:24452,35938:24693,35939:24950,35940:24935,35941:25001,35942:25522,35943:25658,35944:25964,35945:26223,35946:26690,35947:28179,35948:30054,35949:31293,35950:31995,35951:32076,35952:32153,35953:32331,35954:32619,35955:33550,35956:33610,35957:34509,35958:35336,35959:35427,35960:35686,35961:36605,35962:38938,35963:40335,35964:33464,35965:36814,35966:39912,35968:21127,35969:25119,35970:25731,35971:28608,35972:38553,35973:26689,35974:20625,35975:27424,35976:27770,35977:28500,35978:31348,35979:32080,35980:34880,35981:35363,35982:26376,35983:20214,35984:20537,35985:20518,35986:20581,35987:20860,35988:21048,35989:21091,35990:21927,35991:22287,35992:22533,35993:23244,35994:24314,35995:25010,35996:25080,35997:25331,35998:25458,35999:26908,36e3:27177,36001:29309,36002:29356,36003:29486,36004:30740,36005:30831,36006:32121,36007:30476,36008:32937,36009:35211,36010:35609,36011:36066,36012:36562,36013:36963,36014:37749,36015:38522,36016:38997,36017:39443,36018:40568,36019:20803,36020:21407,36021:21427,36022:24187,36023:24358,36024:28187,36025:28304,36026:29572,36027:29694,36028:32067,36029:33335,36030:35328,36031:35578,36032:38480,36033:20046,36034:20491,36035:21476,36036:21628,36037:22266,36038:22993,36039:23396,36040:24049,36041:24235,36042:24359,36043:25144,36044:25925,36045:26543,36046:28246,36047:29392,36048:31946,36049:34996,36050:32929,36051:32993,36052:33776,36053:34382,36054:35463,36055:36328,36056:37431,36057:38599,36058:39015,36059:40723,36060:20116,36061:20114,36062:20237,36063:21320,36064:21577,36065:21566,36066:23087,36067:24460,36068:24481,36069:24735,36070:26791,36071:27278,36072:29786,36073:30849,36074:35486,36075:35492,36076:35703,36077:37264,36078:20062,36079:39881,36080:20132,36081:20348,36082:20399,36083:20505,36084:20502,36085:20809,36086:20844,36087:21151,36088:21177,36089:21246,36090:21402,36091:21475,36092:21521,36160:21518,36161:21897,36162:22353,36163:22434,36164:22909,36165:23380,36166:23389,36167:23439,36168:24037,36169:24039,36170:24055,36171:24184,36172:24195,36173:24218,36174:24247,36175:24344,36176:24658,36177:24908,36178:25239,36179:25304,36180:25511,36181:25915,36182:26114,36183:26179,36184:26356,36185:26477,36186:26657,36187:26775,36188:27083,36189:27743,36190:27946,36191:28009,36192:28207,36193:28317,36194:30002,36195:30343,36196:30828,36197:31295,36198:31968,36199:32005,36200:32024,36201:32094,36202:32177,36203:32789,36204:32771,36205:32943,36206:32945,36207:33108,36208:33167,36209:33322,36210:33618,36211:34892,36212:34913,36213:35611,36214:36002,36215:36092,36216:37066,36217:37237,36218:37489,36219:30783,36220:37628,36221:38308,36222:38477,36224:38917,36225:39321,36226:39640,36227:40251,36228:21083,36229:21163,36230:21495,36231:21512,36232:22741,36233:25335,36234:28640,36235:35946,36236:36703,36237:40633,36238:20811,36239:21051,36240:21578,36241:22269,36242:31296,36243:37239,36244:40288,36245:40658,36246:29508,36247:28425,36248:33136,36249:29969,36250:24573,36251:24794,36252:39592,36253:29403,36254:36796,36255:27492,36256:38915,36257:20170,36258:22256,36259:22372,36260:22718,36261:23130,36262:24680,36263:25031,36264:26127,36265:26118,36266:26681,36267:26801,36268:28151,36269:30165,36270:32058,36271:33390,36272:39746,36273:20123,36274:20304,36275:21449,36276:21766,36277:23919,36278:24038,36279:24046,36280:26619,36281:27801,36282:29811,36283:30722,36284:35408,36285:37782,36286:35039,36287:22352,36288:24231,36289:25387,36290:20661,36291:20652,36292:20877,36293:26368,36294:21705,36295:22622,36296:22971,36297:23472,36298:24425,36299:25165,36300:25505,36301:26685,36302:27507,36303:28168,36304:28797,36305:37319,36306:29312,36307:30741,36308:30758,36309:31085,36310:25998,36311:32048,36312:33756,36313:35009,36314:36617,36315:38555,36316:21092,36317:22312,36318:26448,36319:32618,36320:36001,36321:20916,36322:22338,36323:38442,36324:22586,36325:27018,36326:32948,36327:21682,36328:23822,36329:22524,36330:30869,36331:40442,36332:20316,36333:21066,36334:21643,36335:25662,36336:26152,36337:26388,36338:26613,36339:31364,36340:31574,36341:32034,36342:37679,36343:26716,36344:39853,36345:31545,36346:21273,36347:20874,36348:21047,36416:23519,36417:25334,36418:25774,36419:25830,36420:26413,36421:27578,36422:34217,36423:38609,36424:30352,36425:39894,36426:25420,36427:37638,36428:39851,36429:30399,36430:26194,36431:19977,36432:20632,36433:21442,36434:23665,36435:24808,36436:25746,36437:25955,36438:26719,36439:29158,36440:29642,36441:29987,36442:31639,36443:32386,36444:34453,36445:35715,36446:36059,36447:37240,36448:39184,36449:26028,36450:26283,36451:27531,36452:20181,36453:20180,36454:20282,36455:20351,36456:21050,36457:21496,36458:21490,36459:21987,36460:22235,36461:22763,36462:22987,36463:22985,36464:23039,36465:23376,36466:23629,36467:24066,36468:24107,36469:24535,36470:24605,36471:25351,36472:25903,36473:23388,36474:26031,36475:26045,36476:26088,36477:26525,36478:27490,36480:27515,36481:27663,36482:29509,36483:31049,36484:31169,36485:31992,36486:32025,36487:32043,36488:32930,36489:33026,36490:33267,36491:35222,36492:35422,36493:35433,36494:35430,36495:35468,36496:35566,36497:36039,36498:36060,36499:38604,36500:39164,36501:27503,36502:20107,36503:20284,36504:20365,36505:20816,36506:23383,36507:23546,36508:24904,36509:25345,36510:26178,36511:27425,36512:28363,36513:27835,36514:29246,36515:29885,36516:30164,36517:30913,36518:31034,36519:32780,36520:32819,36521:33258,36522:33940,36523:36766,36524:27728,36525:40575,36526:24335,36527:35672,36528:40235,36529:31482,36530:36600,36531:23437,36532:38635,36533:19971,36534:21489,36535:22519,36536:22833,36537:23241,36538:23460,36539:24713,36540:28287,36541:28422,36542:30142,36543:36074,36544:23455,36545:34048,36546:31712,36547:20594,36548:26612,36549:33437,36550:23649,36551:34122,36552:32286,36553:33294,36554:20889,36555:23556,36556:25448,36557:36198,36558:26012,36559:29038,36560:31038,36561:32023,36562:32773,36563:35613,36564:36554,36565:36974,36566:34503,36567:37034,36568:20511,36569:21242,36570:23610,36571:26451,36572:28796,36573:29237,36574:37196,36575:37320,36576:37675,36577:33509,36578:23490,36579:24369,36580:24825,36581:20027,36582:21462,36583:23432,36584:25163,36585:26417,36586:27530,36587:29417,36588:29664,36589:31278,36590:33131,36591:36259,36592:37202,36593:39318,36594:20754,36595:21463,36596:21610,36597:23551,36598:25480,36599:27193,36600:32172,36601:38656,36602:22234,36603:21454,36604:21608,36672:23447,36673:23601,36674:24030,36675:20462,36676:24833,36677:25342,36678:27954,36679:31168,36680:31179,36681:32066,36682:32333,36683:32722,36684:33261,36685:33311,36686:33936,36687:34886,36688:35186,36689:35728,36690:36468,36691:36655,36692:36913,36693:37195,36694:37228,36695:38598,36696:37276,36697:20160,36698:20303,36699:20805,36700:21313,36701:24467,36702:25102,36703:26580,36704:27713,36705:28171,36706:29539,36707:32294,36708:37325,36709:37507,36710:21460,36711:22809,36712:23487,36713:28113,36714:31069,36715:32302,36716:31899,36717:22654,36718:29087,36719:20986,36720:34899,36721:36848,36722:20426,36723:23803,36724:26149,36725:30636,36726:31459,36727:33308,36728:39423,36729:20934,36730:24490,36731:26092,36732:26991,36733:27529,36734:28147,36736:28310,36737:28516,36738:30462,36739:32020,36740:24033,36741:36981,36742:37255,36743:38918,36744:20966,36745:21021,36746:25152,36747:26257,36748:26329,36749:28186,36750:24246,36751:32210,36752:32626,36753:26360,36754:34223,36755:34295,36756:35576,36757:21161,36758:21465,36759:22899,36760:24207,36761:24464,36762:24661,36763:37604,36764:38500,36765:20663,36766:20767,36767:21213,36768:21280,36769:21319,36770:21484,36771:21736,36772:21830,36773:21809,36774:22039,36775:22888,36776:22974,36777:23100,36778:23477,36779:23558,36780:23567,36781:23569,36782:23578,36783:24196,36784:24202,36785:24288,36786:24432,36787:25215,36788:25220,36789:25307,36790:25484,36791:25463,36792:26119,36793:26124,36794:26157,36795:26230,36796:26494,36797:26786,36798:27167,36799:27189,36800:27836,36801:28040,36802:28169,36803:28248,36804:28988,36805:28966,36806:29031,36807:30151,36808:30465,36809:30813,36810:30977,36811:31077,36812:31216,36813:31456,36814:31505,36815:31911,36816:32057,36817:32918,36818:33750,36819:33931,36820:34121,36821:34909,36822:35059,36823:35359,36824:35388,36825:35412,36826:35443,36827:35937,36828:36062,36829:37284,36830:37478,36831:37758,36832:37912,36833:38556,36834:38808,36835:19978,36836:19976,36837:19998,36838:20055,36839:20887,36840:21104,36841:22478,36842:22580,36843:22732,36844:23330,36845:24120,36846:24773,36847:25854,36848:26465,36849:26454,36850:27972,36851:29366,36852:30067,36853:31331,36854:33976,36855:35698,36856:37304,36857:37664,36858:22065,36859:22516,36860:39166,36928:25325,36929:26893,36930:27542,36931:29165,36932:32340,36933:32887,36934:33394,36935:35302,36936:39135,36937:34645,36938:36785,36939:23611,36940:20280,36941:20449,36942:20405,36943:21767,36944:23072,36945:23517,36946:23529,36947:24515,36948:24910,36949:25391,36950:26032,36951:26187,36952:26862,36953:27035,36954:28024,36955:28145,36956:30003,36957:30137,36958:30495,36959:31070,36960:31206,36961:32051,36962:33251,36963:33455,36964:34218,36965:35242,36966:35386,36967:36523,36968:36763,36969:36914,36970:37341,36971:38663,36972:20154,36973:20161,36974:20995,36975:22645,36976:22764,36977:23563,36978:29978,36979:23613,36980:33102,36981:35338,36982:36805,36983:38499,36984:38765,36985:31525,36986:35535,36987:38920,36988:37218,36989:22259,36990:21416,36992:36887,36993:21561,36994:22402,36995:24101,36996:25512,36997:27700,36998:28810,36999:30561,37e3:31883,37001:32736,37002:34928,37003:36930,37004:37204,37005:37648,37006:37656,37007:38543,37008:29790,37009:39620,37010:23815,37011:23913,37012:25968,37013:26530,37014:36264,37015:38619,37016:25454,37017:26441,37018:26905,37019:33733,37020:38935,37021:38592,37022:35070,37023:28548,37024:25722,37025:23544,37026:19990,37027:28716,37028:30045,37029:26159,37030:20932,37031:21046,37032:21218,37033:22995,37034:24449,37035:24615,37036:25104,37037:25919,37038:25972,37039:26143,37040:26228,37041:26866,37042:26646,37043:27491,37044:28165,37045:29298,37046:29983,37047:30427,37048:31934,37049:32854,37050:22768,37051:35069,37052:35199,37053:35488,37054:35475,37055:35531,37056:36893,37057:37266,37058:38738,37059:38745,37060:25993,37061:31246,37062:33030,37063:38587,37064:24109,37065:24796,37066:25114,37067:26021,37068:26132,37069:26512,37070:30707,37071:31309,37072:31821,37073:32318,37074:33034,37075:36012,37076:36196,37077:36321,37078:36447,37079:30889,37080:20999,37081:25305,37082:25509,37083:25666,37084:25240,37085:35373,37086:31363,37087:31680,37088:35500,37089:38634,37090:32118,37091:33292,37092:34633,37093:20185,37094:20808,37095:21315,37096:21344,37097:23459,37098:23554,37099:23574,37100:24029,37101:25126,37102:25159,37103:25776,37104:26643,37105:26676,37106:27849,37107:27973,37108:27927,37109:26579,37110:28508,37111:29006,37112:29053,37113:26059,37114:31359,37115:31661,37116:32218,37184:32330,37185:32680,37186:33146,37187:33307,37188:33337,37189:34214,37190:35438,37191:36046,37192:36341,37193:36984,37194:36983,37195:37549,37196:37521,37197:38275,37198:39854,37199:21069,37200:21892,37201:28472,37202:28982,37203:20840,37204:31109,37205:32341,37206:33203,37207:31950,37208:22092,37209:22609,37210:23720,37211:25514,37212:26366,37213:26365,37214:26970,37215:29401,37216:30095,37217:30094,37218:30990,37219:31062,37220:31199,37221:31895,37222:32032,37223:32068,37224:34311,37225:35380,37226:38459,37227:36961,37228:40736,37229:20711,37230:21109,37231:21452,37232:21474,37233:20489,37234:21930,37235:22766,37236:22863,37237:29245,37238:23435,37239:23652,37240:21277,37241:24803,37242:24819,37243:25436,37244:25475,37245:25407,37246:25531,37248:25805,37249:26089,37250:26361,37251:24035,37252:27085,37253:27133,37254:28437,37255:29157,37256:20105,37257:30185,37258:30456,37259:31379,37260:31967,37261:32207,37262:32156,37263:32865,37264:33609,37265:33624,37266:33900,37267:33980,37268:34299,37269:35013,37270:36208,37271:36865,37272:36973,37273:37783,37274:38684,37275:39442,37276:20687,37277:22679,37278:24974,37279:33235,37280:34101,37281:36104,37282:36896,37283:20419,37284:20596,37285:21063,37286:21363,37287:24687,37288:25417,37289:26463,37290:28204,37291:36275,37292:36895,37293:20439,37294:23646,37295:36042,37296:26063,37297:32154,37298:21330,37299:34966,37300:20854,37301:25539,37302:23384,37303:23403,37304:23562,37305:25613,37306:26449,37307:36956,37308:20182,37309:22810,37310:22826,37311:27760,37312:35409,37313:21822,37314:22549,37315:22949,37316:24816,37317:25171,37318:26561,37319:33333,37320:26965,37321:38464,37322:39364,37323:39464,37324:20307,37325:22534,37326:23550,37327:32784,37328:23729,37329:24111,37330:24453,37331:24608,37332:24907,37333:25140,37334:26367,37335:27888,37336:28382,37337:32974,37338:33151,37339:33492,37340:34955,37341:36024,37342:36864,37343:36910,37344:38538,37345:40667,37346:39899,37347:20195,37348:21488,37349:22823,37350:31532,37351:37261,37352:38988,37353:40441,37354:28381,37355:28711,37356:21331,37357:21828,37358:23429,37359:25176,37360:25246,37361:25299,37362:27810,37363:28655,37364:29730,37365:35351,37366:37944,37367:28609,37368:35582,37369:33592,37370:20967,37371:34552,37372:21482,37440:21481,37441:20294,37442:36948,37443:36784,37444:22890,37445:33073,37446:24061,37447:31466,37448:36799,37449:26842,37450:35895,37451:29432,37452:40008,37453:27197,37454:35504,37455:20025,37456:21336,37457:22022,37458:22374,37459:25285,37460:25506,37461:26086,37462:27470,37463:28129,37464:28251,37465:28845,37466:30701,37467:31471,37468:31658,37469:32187,37470:32829,37471:32966,37472:34507,37473:35477,37474:37723,37475:22243,37476:22727,37477:24382,37478:26029,37479:26262,37480:27264,37481:27573,37482:30007,37483:35527,37484:20516,37485:30693,37486:22320,37487:24347,37488:24677,37489:26234,37490:27744,37491:30196,37492:31258,37493:32622,37494:33268,37495:34584,37496:36933,37497:39347,37498:31689,37499:30044,37500:31481,37501:31569,37502:33988,37504:36880,37505:31209,37506:31378,37507:33590,37508:23265,37509:30528,37510:20013,37511:20210,37512:23449,37513:24544,37514:25277,37515:26172,37516:26609,37517:27880,37518:34411,37519:34935,37520:35387,37521:37198,37522:37619,37523:39376,37524:27159,37525:28710,37526:29482,37527:33511,37528:33879,37529:36015,37530:19969,37531:20806,37532:20939,37533:21899,37534:23541,37535:24086,37536:24115,37537:24193,37538:24340,37539:24373,37540:24427,37541:24500,37542:25074,37543:25361,37544:26274,37545:26397,37546:28526,37547:29266,37548:30010,37549:30522,37550:32884,37551:33081,37552:33144,37553:34678,37554:35519,37555:35548,37556:36229,37557:36339,37558:37530,37559:38263,37560:38914,37561:40165,37562:21189,37563:25431,37564:30452,37565:26389,37566:27784,37567:29645,37568:36035,37569:37806,37570:38515,37571:27941,37572:22684,37573:26894,37574:27084,37575:36861,37576:37786,37577:30171,37578:36890,37579:22618,37580:26626,37581:25524,37582:27131,37583:20291,37584:28460,37585:26584,37586:36795,37587:34086,37588:32180,37589:37716,37590:26943,37591:28528,37592:22378,37593:22775,37594:23340,37595:32044,37596:29226,37597:21514,37598:37347,37599:40372,37600:20141,37601:20302,37602:20572,37603:20597,37604:21059,37605:35998,37606:21576,37607:22564,37608:23450,37609:24093,37610:24213,37611:24237,37612:24311,37613:24351,37614:24716,37615:25269,37616:25402,37617:25552,37618:26799,37619:27712,37620:30855,37621:31118,37622:31243,37623:32224,37624:33351,37625:35330,37626:35558,37627:36420,37628:36883,37696:37048,37697:37165,37698:37336,37699:40718,37700:27877,37701:25688,37702:25826,37703:25973,37704:28404,37705:30340,37706:31515,37707:36969,37708:37841,37709:28346,37710:21746,37711:24505,37712:25764,37713:36685,37714:36845,37715:37444,37716:20856,37717:22635,37718:22825,37719:23637,37720:24215,37721:28155,37722:32399,37723:29980,37724:36028,37725:36578,37726:39003,37727:28857,37728:20253,37729:27583,37730:28593,37731:3e4,37732:38651,37733:20814,37734:21520,37735:22581,37736:22615,37737:22956,37738:23648,37739:24466,37740:26007,37741:26460,37742:28193,37743:30331,37744:33759,37745:36077,37746:36884,37747:37117,37748:37709,37749:30757,37750:30778,37751:21162,37752:24230,37753:22303,37754:22900,37755:24594,37756:20498,37757:20826,37758:20908,37760:20941,37761:20992,37762:21776,37763:22612,37764:22616,37765:22871,37766:23445,37767:23798,37768:23947,37769:24764,37770:25237,37771:25645,37772:26481,37773:26691,37774:26812,37775:26847,37776:30423,37777:28120,37778:28271,37779:28059,37780:28783,37781:29128,37782:24403,37783:30168,37784:31095,37785:31561,37786:31572,37787:31570,37788:31958,37789:32113,37790:21040,37791:33891,37792:34153,37793:34276,37794:35342,37795:35588,37796:35910,37797:36367,37798:36867,37799:36879,37800:37913,37801:38518,37802:38957,37803:39472,37804:38360,37805:20685,37806:21205,37807:21516,37808:22530,37809:23566,37810:24999,37811:25758,37812:27934,37813:30643,37814:31461,37815:33012,37816:33796,37817:36947,37818:37509,37819:23776,37820:40199,37821:21311,37822:24471,37823:24499,37824:28060,37825:29305,37826:30563,37827:31167,37828:31716,37829:27602,37830:29420,37831:35501,37832:26627,37833:27233,37834:20984,37835:31361,37836:26932,37837:23626,37838:40182,37839:33515,37840:23493,37841:37193,37842:28702,37843:22136,37844:23663,37845:24775,37846:25958,37847:27788,37848:35930,37849:36929,37850:38931,37851:21585,37852:26311,37853:37389,37854:22856,37855:37027,37856:20869,37857:20045,37858:20970,37859:34201,37860:35598,37861:28760,37862:25466,37863:37707,37864:26978,37865:39348,37866:32260,37867:30071,37868:21335,37869:26976,37870:36575,37871:38627,37872:27741,37873:20108,37874:23612,37875:24336,37876:36841,37877:21250,37878:36049,37879:32905,37880:34425,37881:24319,37882:26085,37883:20083,37884:20837,37952:22914,37953:23615,37954:38894,37955:20219,37956:22922,37957:24525,37958:35469,37959:28641,37960:31152,37961:31074,37962:23527,37963:33905,37964:29483,37965:29105,37966:24180,37967:24565,37968:25467,37969:25754,37970:29123,37971:31896,37972:20035,37973:24316,37974:20043,37975:22492,37976:22178,37977:24745,37978:28611,37979:32013,37980:33021,37981:33075,37982:33215,37983:36786,37984:35223,37985:34468,37986:24052,37987:25226,37988:25773,37989:35207,37990:26487,37991:27874,37992:27966,37993:29750,37994:30772,37995:23110,37996:32629,37997:33453,37998:39340,37999:20467,38e3:24259,38001:25309,38002:25490,38003:25943,38004:26479,38005:30403,38006:29260,38007:32972,38008:32954,38009:36649,38010:37197,38011:20493,38012:22521,38013:23186,38014:26757,38016:26995,38017:29028,38018:29437,38019:36023,38020:22770,38021:36064,38022:38506,38023:36889,38024:34687,38025:31204,38026:30695,38027:33833,38028:20271,38029:21093,38030:21338,38031:25293,38032:26575,38033:27850,38034:30333,38035:31636,38036:31893,38037:33334,38038:34180,38039:36843,38040:26333,38041:28448,38042:29190,38043:32283,38044:33707,38045:39361,38046:40614,38047:20989,38048:31665,38049:30834,38050:31672,38051:32903,38052:31560,38053:27368,38054:24161,38055:32908,38056:30033,38057:30048,38058:20843,38059:37474,38060:28300,38061:30330,38062:37271,38063:39658,38064:20240,38065:32624,38066:25244,38067:31567,38068:38309,38069:40169,38070:22138,38071:22617,38072:34532,38073:38588,38074:20276,38075:21028,38076:21322,38077:21453,38078:21467,38079:24070,38080:25644,38081:26001,38082:26495,38083:27710,38084:27726,38085:29256,38086:29359,38087:29677,38088:30036,38089:32321,38090:33324,38091:34281,38092:36009,38093:31684,38094:37318,38095:29033,38096:38930,38097:39151,38098:25405,38099:26217,38100:30058,38101:30436,38102:30928,38103:34115,38104:34542,38105:21290,38106:21329,38107:21542,38108:22915,38109:24199,38110:24444,38111:24754,38112:25161,38113:25209,38114:25259,38115:26e3,38116:27604,38117:27852,38118:30130,38119:30382,38120:30865,38121:31192,38122:32203,38123:32631,38124:32933,38125:34987,38126:35513,38127:36027,38128:36991,38129:38750,38130:39131,38131:27147,38132:31800,38133:20633,38134:23614,38135:24494,38136:26503,38137:27608,38138:29749,38139:30473,38140:32654,38208:40763,38209:26570,38210:31255,38211:21305,38212:30091,38213:39661,38214:24422,38215:33181,38216:33777,38217:32920,38218:24380,38219:24517,38220:30050,38221:31558,38222:36924,38223:26727,38224:23019,38225:23195,38226:32016,38227:30334,38228:35628,38229:20469,38230:24426,38231:27161,38232:27703,38233:28418,38234:29922,38235:31080,38236:34920,38237:35413,38238:35961,38239:24287,38240:25551,38241:30149,38242:31186,38243:33495,38244:37672,38245:37618,38246:33948,38247:34541,38248:39981,38249:21697,38250:24428,38251:25996,38252:27996,38253:28693,38254:36007,38255:36051,38256:38971,38257:25935,38258:29942,38259:19981,38260:20184,38261:22496,38262:22827,38263:23142,38264:23500,38265:20904,38266:24067,38267:24220,38268:24598,38269:25206,38270:25975,38272:26023,38273:26222,38274:28014,38275:29238,38276:31526,38277:33104,38278:33178,38279:33433,38280:35676,38281:36e3,38282:36070,38283:36212,38284:38428,38285:38468,38286:20398,38287:25771,38288:27494,38289:33310,38290:33889,38291:34154,38292:37096,38293:23553,38294:26963,38295:39080,38296:33914,38297:34135,38298:20239,38299:21103,38300:24489,38301:24133,38302:26381,38303:31119,38304:33145,38305:35079,38306:35206,38307:28149,38308:24343,38309:25173,38310:27832,38311:20175,38312:29289,38313:39826,38314:20998,38315:21563,38316:22132,38317:22707,38318:24996,38319:25198,38320:28954,38321:22894,38322:31881,38323:31966,38324:32027,38325:38640,38326:25991,38327:32862,38328:19993,38329:20341,38330:20853,38331:22592,38332:24163,38333:24179,38334:24330,38335:26564,38336:20006,38337:34109,38338:38281,38339:38491,38340:31859,38341:38913,38342:20731,38343:22721,38344:30294,38345:30887,38346:21029,38347:30629,38348:34065,38349:31622,38350:20559,38351:22793,38352:29255,38353:31687,38354:32232,38355:36794,38356:36820,38357:36941,38358:20415,38359:21193,38360:23081,38361:24321,38362:38829,38363:20445,38364:33303,38365:37610,38366:22275,38367:25429,38368:27497,38369:29995,38370:35036,38371:36628,38372:31298,38373:21215,38374:22675,38375:24917,38376:25098,38377:26286,38378:27597,38379:31807,38380:33769,38381:20515,38382:20472,38383:21253,38384:21574,38385:22577,38386:22857,38387:23453,38388:23792,38389:23791,38390:23849,38391:24214,38392:25265,38393:25447,38394:25918,38395:26041,38396:26379,38464:27861,38465:27873,38466:28921,38467:30770,38468:32299,38469:32990,38470:33459,38471:33804,38472:34028,38473:34562,38474:35090,38475:35370,38476:35914,38477:37030,38478:37586,38479:39165,38480:40179,38481:40300,38482:20047,38483:20129,38484:20621,38485:21078,38486:22346,38487:22952,38488:24125,38489:24536,38490:24537,38491:25151,38492:26292,38493:26395,38494:26576,38495:26834,38496:20882,38497:32033,38498:32938,38499:33192,38500:35584,38501:35980,38502:36031,38503:37502,38504:38450,38505:21536,38506:38956,38507:21271,38508:20693,38509:21340,38510:22696,38511:25778,38512:26420,38513:29287,38514:30566,38515:31302,38516:37350,38517:21187,38518:27809,38519:27526,38520:22528,38521:24140,38522:22868,38523:26412,38524:32763,38525:20961,38526:30406,38528:25705,38529:30952,38530:39764,38531:40635,38532:22475,38533:22969,38534:26151,38535:26522,38536:27598,38537:21737,38538:27097,38539:24149,38540:33180,38541:26517,38542:39850,38543:26622,38544:40018,38545:26717,38546:20134,38547:20451,38548:21448,38549:25273,38550:26411,38551:27819,38552:36804,38553:20397,38554:32365,38555:40639,38556:19975,38557:24930,38558:28288,38559:28459,38560:34067,38561:21619,38562:26410,38563:39749,38564:24051,38565:31637,38566:23724,38567:23494,38568:34588,38569:28234,38570:34001,38571:31252,38572:33032,38573:22937,38574:31885,38575:27665,38576:30496,38577:21209,38578:22818,38579:28961,38580:29279,38581:30683,38582:38695,38583:40289,38584:26891,38585:23167,38586:23064,38587:20901,38588:21517,38589:21629,38590:26126,38591:30431,38592:36855,38593:37528,38594:40180,38595:23018,38596:29277,38597:28357,38598:20813,38599:26825,38600:32191,38601:32236,38602:38754,38603:40634,38604:25720,38605:27169,38606:33538,38607:22916,38608:23391,38609:27611,38610:29467,38611:30450,38612:32178,38613:32791,38614:33945,38615:20786,38616:26408,38617:40665,38618:30446,38619:26466,38620:21247,38621:39173,38622:23588,38623:25147,38624:31870,38625:36016,38626:21839,38627:24758,38628:32011,38629:38272,38630:21249,38631:20063,38632:20918,38633:22812,38634:29242,38635:32822,38636:37326,38637:24357,38638:30690,38639:21380,38640:24441,38641:32004,38642:34220,38643:35379,38644:36493,38645:38742,38646:26611,38647:34222,38648:37971,38649:24841,38650:24840,38651:27833,38652:30290,38720:35565,38721:36664,38722:21807,38723:20305,38724:20778,38725:21191,38726:21451,38727:23461,38728:24189,38729:24736,38730:24962,38731:25558,38732:26377,38733:26586,38734:28263,38735:28044,38736:29494,38737:29495,38738:30001,38739:31056,38740:35029,38741:35480,38742:36938,38743:37009,38744:37109,38745:38596,38746:34701,38747:22805,38748:20104,38749:20313,38750:19982,38751:35465,38752:36671,38753:38928,38754:20653,38755:24188,38756:22934,38757:23481,38758:24248,38759:25562,38760:25594,38761:25793,38762:26332,38763:26954,38764:27096,38765:27915,38766:28342,38767:29076,38768:29992,38769:31407,38770:32650,38771:32768,38772:33865,38773:33993,38774:35201,38775:35617,38776:36362,38777:36965,38778:38525,38779:39178,38780:24958,38781:25233,38782:27442,38784:27779,38785:28020,38786:32716,38787:32764,38788:28096,38789:32645,38790:34746,38791:35064,38792:26469,38793:33713,38794:38972,38795:38647,38796:27931,38797:32097,38798:33853,38799:37226,38800:20081,38801:21365,38802:23888,38803:27396,38804:28651,38805:34253,38806:34349,38807:35239,38808:21033,38809:21519,38810:23653,38811:26446,38812:26792,38813:29702,38814:29827,38815:30178,38816:35023,38817:35041,38818:37324,38819:38626,38820:38520,38821:24459,38822:29575,38823:31435,38824:33870,38825:25504,38826:30053,38827:21129,38828:27969,38829:28316,38830:29705,38831:30041,38832:30827,38833:31890,38834:38534,38835:31452,38836:40845,38837:20406,38838:24942,38839:26053,38840:34396,38841:20102,38842:20142,38843:20698,38844:20001,38845:20940,38846:23534,38847:26009,38848:26753,38849:28092,38850:29471,38851:30274,38852:30637,38853:31260,38854:31975,38855:33391,38856:35538,38857:36988,38858:37327,38859:38517,38860:38936,38861:21147,38862:32209,38863:20523,38864:21400,38865:26519,38866:28107,38867:29136,38868:29747,38869:33256,38870:36650,38871:38563,38872:40023,38873:40607,38874:29792,38875:22593,38876:28057,38877:32047,38878:39006,38879:20196,38880:20278,38881:20363,38882:20919,38883:21169,38884:23994,38885:24604,38886:29618,38887:31036,38888:33491,38889:37428,38890:38583,38891:38646,38892:38666,38893:40599,38894:40802,38895:26278,38896:27508,38897:21015,38898:21155,38899:28872,38900:35010,38901:24265,38902:24651,38903:24976,38904:28451,38905:29001,38906:31806,38907:32244,38908:32879,38976:34030,38977:36899,38978:37676,38979:21570,38980:39791,38981:27347,38982:28809,38983:36034,38984:36335,38985:38706,38986:21172,38987:23105,38988:24266,38989:24324,38990:26391,38991:27004,38992:27028,38993:28010,38994:28431,38995:29282,38996:29436,38997:31725,38998:32769,38999:32894,39e3:34635,39001:37070,39002:20845,39003:40595,39004:31108,39005:32907,39006:37682,39007:35542,39008:20525,39009:21644,39010:35441,39011:27498,39012:36036,39013:33031,39014:24785,39015:26528,39016:40434,39017:20121,39018:20120,39019:39952,39020:35435,39021:34241,39022:34152,39023:26880,39024:28286,39025:30871,39026:33109,39071:24332,39072:19984,39073:19989,39074:20010,39075:20017,39076:20022,39077:20028,39078:20031,39079:20034,39080:20054,39081:20056,39082:20098,39083:20101,39084:35947,39085:20106,39086:33298,39087:24333,39088:20110,39089:20126,39090:20127,39091:20128,39092:20130,39093:20144,39094:20147,39095:20150,39096:20174,39097:20173,39098:20164,39099:20166,39100:20162,39101:20183,39102:20190,39103:20205,39104:20191,39105:20215,39106:20233,39107:20314,39108:20272,39109:20315,39110:20317,39111:20311,39112:20295,39113:20342,39114:20360,39115:20367,39116:20376,39117:20347,39118:20329,39119:20336,39120:20369,39121:20335,39122:20358,39123:20374,39124:20760,39125:20436,39126:20447,39127:20430,39128:20440,39129:20443,39130:20433,39131:20442,39132:20432,39133:20452,39134:20453,39135:20506,39136:20520,39137:20500,39138:20522,39139:20517,39140:20485,39141:20252,39142:20470,39143:20513,39144:20521,39145:20524,39146:20478,39147:20463,39148:20497,39149:20486,39150:20547,39151:20551,39152:26371,39153:20565,39154:20560,39155:20552,39156:20570,39157:20566,39158:20588,39159:20600,39160:20608,39161:20634,39162:20613,39163:20660,39164:20658,39232:20681,39233:20682,39234:20659,39235:20674,39236:20694,39237:20702,39238:20709,39239:20717,39240:20707,39241:20718,39242:20729,39243:20725,39244:20745,39245:20737,39246:20738,39247:20758,39248:20757,39249:20756,39250:20762,39251:20769,39252:20794,39253:20791,39254:20796,39255:20795,39256:20799,39257:20800,39258:20818,39259:20812,39260:20820,39261:20834,39262:31480,39263:20841,39264:20842,39265:20846,39266:20864,39267:20866,39268:22232,39269:20876,39270:20873,39271:20879,39272:20881,39273:20883,39274:20885,39275:20886,39276:20900,39277:20902,39278:20898,39279:20905,39280:20906,39281:20907,39282:20915,39283:20913,39284:20914,39285:20912,39286:20917,39287:20925,39288:20933,39289:20937,39290:20955,39291:20960,39292:34389,39293:20969,39294:20973,39296:20976,39297:20981,39298:20990,39299:20996,39300:21003,39301:21012,39302:21006,39303:21031,39304:21034,39305:21038,39306:21043,39307:21049,39308:21071,39309:21060,39310:21067,39311:21068,39312:21086,39313:21076,39314:21098,39315:21108,39316:21097,39317:21107,39318:21119,39319:21117,39320:21133,39321:21140,39322:21138,39323:21105,39324:21128,39325:21137,39326:36776,39327:36775,39328:21164,39329:21165,39330:21180,39331:21173,39332:21185,39333:21197,39334:21207,39335:21214,39336:21219,39337:21222,39338:39149,39339:21216,39340:21235,39341:21237,39342:21240,39343:21241,39344:21254,39345:21256,39346:30008,39347:21261,39348:21264,39349:21263,39350:21269,39351:21274,39352:21283,39353:21295,39354:21297,39355:21299,39356:21304,39357:21312,39358:21318,39359:21317,39360:19991,39361:21321,39362:21325,39363:20950,39364:21342,39365:21353,39366:21358,39367:22808,39368:21371,39369:21367,39370:21378,39371:21398,39372:21408,39373:21414,39374:21413,39375:21422,39376:21424,39377:21430,39378:21443,39379:31762,39380:38617,39381:21471,39382:26364,39383:29166,39384:21486,39385:21480,39386:21485,39387:21498,39388:21505,39389:21565,39390:21568,39391:21548,39392:21549,39393:21564,39394:21550,39395:21558,39396:21545,39397:21533,39398:21582,39399:21647,39400:21621,39401:21646,39402:21599,39403:21617,39404:21623,39405:21616,39406:21650,39407:21627,39408:21632,39409:21622,39410:21636,39411:21648,39412:21638,39413:21703,39414:21666,39415:21688,39416:21669,39417:21676,39418:21700,39419:21704,39420:21672,39488:21675,39489:21698,39490:21668,39491:21694,39492:21692,39493:21720,39494:21733,39495:21734,39496:21775,39497:21780,39498:21757,39499:21742,39500:21741,39501:21754,39502:21730,39503:21817,39504:21824,39505:21859,39506:21836,39507:21806,39508:21852,39509:21829,39510:21846,39511:21847,39512:21816,39513:21811,39514:21853,39515:21913,39516:21888,39517:21679,39518:21898,39519:21919,39520:21883,39521:21886,39522:21912,39523:21918,39524:21934,39525:21884,39526:21891,39527:21929,39528:21895,39529:21928,39530:21978,39531:21957,39532:21983,39533:21956,39534:21980,39535:21988,39536:21972,39537:22036,39538:22007,39539:22038,39540:22014,39541:22013,39542:22043,39543:22009,39544:22094,39545:22096,39546:29151,39547:22068,39548:22070,39549:22066,39550:22072,39552:22123,39553:22116,39554:22063,39555:22124,39556:22122,39557:22150,39558:22144,39559:22154,39560:22176,39561:22164,39562:22159,39563:22181,39564:22190,39565:22198,39566:22196,39567:22210,39568:22204,39569:22209,39570:22211,39571:22208,39572:22216,39573:22222,39574:22225,39575:22227,39576:22231,39577:22254,39578:22265,39579:22272,39580:22271,39581:22276,39582:22281,39583:22280,39584:22283,39585:22285,39586:22291,39587:22296,39588:22294,39589:21959,39590:22300,39591:22310,39592:22327,39593:22328,39594:22350,39595:22331,39596:22336,39597:22351,39598:22377,39599:22464,39600:22408,39601:22369,39602:22399,39603:22409,39604:22419,39605:22432,39606:22451,39607:22436,39608:22442,39609:22448,39610:22467,39611:22470,39612:22484,39613:22482,39614:22483,39615:22538,39616:22486,39617:22499,39618:22539,39619:22553,39620:22557,39621:22642,39622:22561,39623:22626,39624:22603,39625:22640,39626:27584,39627:22610,39628:22589,39629:22649,39630:22661,39631:22713,39632:22687,39633:22699,39634:22714,39635:22750,39636:22715,39637:22712,39638:22702,39639:22725,39640:22739,39641:22737,39642:22743,39643:22745,39644:22744,39645:22757,39646:22748,39647:22756,39648:22751,39649:22767,39650:22778,39651:22777,39652:22779,39653:22780,39654:22781,39655:22786,39656:22794,39657:22800,39658:22811,39659:26790,39660:22821,39661:22828,39662:22829,39663:22834,39664:22840,39665:22846,39666:31442,39667:22869,39668:22864,39669:22862,39670:22874,39671:22872,39672:22882,39673:22880,39674:22887,39675:22892,39676:22889,39744:22904,39745:22913,39746:22941,39747:20318,39748:20395,39749:22947,39750:22962,39751:22982,39752:23016,39753:23004,39754:22925,39755:23001,39756:23002,39757:23077,39758:23071,39759:23057,39760:23068,39761:23049,39762:23066,39763:23104,39764:23148,39765:23113,39766:23093,39767:23094,39768:23138,39769:23146,39770:23194,39771:23228,39772:23230,39773:23243,39774:23234,39775:23229,39776:23267,39777:23255,39778:23270,39779:23273,39780:23254,39781:23290,39782:23291,39783:23308,39784:23307,39785:23318,39786:23346,39787:23248,39788:23338,39789:23350,39790:23358,39791:23363,39792:23365,39793:23360,39794:23377,39795:23381,39796:23386,39797:23387,39798:23397,39799:23401,39800:23408,39801:23411,39802:23413,39803:23416,39804:25992,39805:23418,39806:23424,39808:23427,39809:23462,39810:23480,39811:23491,39812:23495,39813:23497,39814:23508,39815:23504,39816:23524,39817:23526,39818:23522,39819:23518,39820:23525,39821:23531,39822:23536,39823:23542,39824:23539,39825:23557,39826:23559,39827:23560,39828:23565,39829:23571,39830:23584,39831:23586,39832:23592,39833:23608,39834:23609,39835:23617,39836:23622,39837:23630,39838:23635,39839:23632,39840:23631,39841:23409,39842:23660,39843:23662,39844:20066,39845:23670,39846:23673,39847:23692,39848:23697,39849:23700,39850:22939,39851:23723,39852:23739,39853:23734,39854:23740,39855:23735,39856:23749,39857:23742,39858:23751,39859:23769,39860:23785,39861:23805,39862:23802,39863:23789,39864:23948,39865:23786,39866:23819,39867:23829,39868:23831,39869:23900,39870:23839,39871:23835,39872:23825,39873:23828,39874:23842,39875:23834,39876:23833,39877:23832,39878:23884,39879:23890,39880:23886,39881:23883,39882:23916,39883:23923,39884:23926,39885:23943,39886:23940,39887:23938,39888:23970,39889:23965,39890:23980,39891:23982,39892:23997,39893:23952,39894:23991,39895:23996,39896:24009,39897:24013,39898:24019,39899:24018,39900:24022,39901:24027,39902:24043,39903:24050,39904:24053,39905:24075,39906:24090,39907:24089,39908:24081,39909:24091,39910:24118,39911:24119,39912:24132,39913:24131,39914:24128,39915:24142,39916:24151,39917:24148,39918:24159,39919:24162,39920:24164,39921:24135,39922:24181,39923:24182,39924:24186,39925:40636,39926:24191,39927:24224,39928:24257,39929:24258,39930:24264,39931:24272,39932:24271,4e4:24278,40001:24291,40002:24285,40003:24282,40004:24283,40005:24290,40006:24289,40007:24296,40008:24297,40009:24300,40010:24305,40011:24307,40012:24304,40013:24308,40014:24312,40015:24318,40016:24323,40017:24329,40018:24413,40019:24412,40020:24331,40021:24337,40022:24342,40023:24361,40024:24365,40025:24376,40026:24385,40027:24392,40028:24396,40029:24398,40030:24367,40031:24401,40032:24406,40033:24407,40034:24409,40035:24417,40036:24429,40037:24435,40038:24439,40039:24451,40040:24450,40041:24447,40042:24458,40043:24456,40044:24465,40045:24455,40046:24478,40047:24473,40048:24472,40049:24480,40050:24488,40051:24493,40052:24508,40053:24534,40054:24571,40055:24548,40056:24568,40057:24561,40058:24541,40059:24755,40060:24575,40061:24609,40062:24672,40064:24601,40065:24592,40066:24617,40067:24590,40068:24625,40069:24603,40070:24597,40071:24619,40072:24614,40073:24591,40074:24634,40075:24666,40076:24641,40077:24682,40078:24695,40079:24671,40080:24650,40081:24646,40082:24653,40083:24675,40084:24643,40085:24676,40086:24642,40087:24684,40088:24683,40089:24665,40090:24705,40091:24717,40092:24807,40093:24707,40094:24730,40095:24708,40096:24731,40097:24726,40098:24727,40099:24722,40100:24743,40101:24715,40102:24801,40103:24760,40104:24800,40105:24787,40106:24756,40107:24560,40108:24765,40109:24774,40110:24757,40111:24792,40112:24909,40113:24853,40114:24838,40115:24822,40116:24823,40117:24832,40118:24820,40119:24826,40120:24835,40121:24865,40122:24827,40123:24817,40124:24845,40125:24846,40126:24903,40127:24894,40128:24872,40129:24871,40130:24906,40131:24895,40132:24892,40133:24876,40134:24884,40135:24893,40136:24898,40137:24900,40138:24947,40139:24951,40140:24920,40141:24921,40142:24922,40143:24939,40144:24948,40145:24943,40146:24933,40147:24945,40148:24927,40149:24925,40150:24915,40151:24949,40152:24985,40153:24982,40154:24967,40155:25004,40156:24980,40157:24986,40158:24970,40159:24977,40160:25003,40161:25006,40162:25036,40163:25034,40164:25033,40165:25079,40166:25032,40167:25027,40168:25030,40169:25018,40170:25035,40171:32633,40172:25037,40173:25062,40174:25059,40175:25078,40176:25082,40177:25076,40178:25087,40179:25085,40180:25084,40181:25086,40182:25088,40183:25096,40184:25097,40185:25101,40186:25100,40187:25108,40188:25115,40256:25118,40257:25121,40258:25130,40259:25134,40260:25136,40261:25138,40262:25139,40263:25153,40264:25166,40265:25182,40266:25187,40267:25179,40268:25184,40269:25192,40270:25212,40271:25218,40272:25225,40273:25214,40274:25234,40275:25235,40276:25238,40277:25300,40278:25219,40279:25236,40280:25303,40281:25297,40282:25275,40283:25295,40284:25343,40285:25286,40286:25812,40287:25288,40288:25308,40289:25292,40290:25290,40291:25282,40292:25287,40293:25243,40294:25289,40295:25356,40296:25326,40297:25329,40298:25383,40299:25346,40300:25352,40301:25327,40302:25333,40303:25424,40304:25406,40305:25421,40306:25628,40307:25423,40308:25494,40309:25486,40310:25472,40311:25515,40312:25462,40313:25507,40314:25487,40315:25481,40316:25503,40317:25525,40318:25451,40320:25449,40321:25534,40322:25577,40323:25536,40324:25542,40325:25571,40326:25545,40327:25554,40328:25590,40329:25540,40330:25622,40331:25652,40332:25606,40333:25619,40334:25638,40335:25654,40336:25885,40337:25623,40338:25640,40339:25615,40340:25703,40341:25711,40342:25718,40343:25678,40344:25898,40345:25749,40346:25747,40347:25765,40348:25769,40349:25736,40350:25788,40351:25818,40352:25810,40353:25797,40354:25799,40355:25787,40356:25816,40357:25794,40358:25841,40359:25831,40360:33289,40361:25824,40362:25825,40363:25260,40364:25827,40365:25839,40366:25900,40367:25846,40368:25844,40369:25842,40370:25850,40371:25856,40372:25853,40373:25880,40374:25884,40375:25861,40376:25892,40377:25891,40378:25899,40379:25908,40380:25909,40381:25911,40382:25910,40383:25912,40384:30027,40385:25928,40386:25942,40387:25941,40388:25933,40389:25944,40390:25950,40391:25949,40392:25970,40393:25976,40394:25986,40395:25987,40396:35722,40397:26011,40398:26015,40399:26027,40400:26039,40401:26051,40402:26054,40403:26049,40404:26052,40405:26060,40406:26066,40407:26075,40408:26073,40409:26080,40410:26081,40411:26097,40412:26482,40413:26122,40414:26115,40415:26107,40416:26483,40417:26165,40418:26166,40419:26164,40420:26140,40421:26191,40422:26180,40423:26185,40424:26177,40425:26206,40426:26205,40427:26212,40428:26215,40429:26216,40430:26207,40431:26210,40432:26224,40433:26243,40434:26248,40435:26254,40436:26249,40437:26244,40438:26264,40439:26269,40440:26305,40441:26297,40442:26313,40443:26302,40444:26300,40512:26308,40513:26296,40514:26326,40515:26330,40516:26336,40517:26175,40518:26342,40519:26345,40520:26352,40521:26357,40522:26359,40523:26383,40524:26390,40525:26398,40526:26406,40527:26407,40528:38712,40529:26414,40530:26431,40531:26422,40532:26433,40533:26424,40534:26423,40535:26438,40536:26462,40537:26464,40538:26457,40539:26467,40540:26468,40541:26505,40542:26480,40543:26537,40544:26492,40545:26474,40546:26508,40547:26507,40548:26534,40549:26529,40550:26501,40551:26551,40552:26607,40553:26548,40554:26604,40555:26547,40556:26601,40557:26552,40558:26596,40559:26590,40560:26589,40561:26594,40562:26606,40563:26553,40564:26574,40565:26566,40566:26599,40567:27292,40568:26654,40569:26694,40570:26665,40571:26688,40572:26701,40573:26674,40574:26702,40576:26803,40577:26667,40578:26713,40579:26723,40580:26743,40581:26751,40582:26783,40583:26767,40584:26797,40585:26772,40586:26781,40587:26779,40588:26755,40589:27310,40590:26809,40591:26740,40592:26805,40593:26784,40594:26810,40595:26895,40596:26765,40597:26750,40598:26881,40599:26826,40600:26888,40601:26840,40602:26914,40603:26918,40604:26849,40605:26892,40606:26829,40607:26836,40608:26855,40609:26837,40610:26934,40611:26898,40612:26884,40613:26839,40614:26851,40615:26917,40616:26873,40617:26848,40618:26863,40619:26920,40620:26922,40621:26906,40622:26915,40623:26913,40624:26822,40625:27001,40626:26999,40627:26972,40628:27e3,40629:26987,40630:26964,40631:27006,40632:26990,40633:26937,40634:26996,40635:26941,40636:26969,40637:26928,40638:26977,40639:26974,40640:26973,40641:27009,40642:26986,40643:27058,40644:27054,40645:27088,40646:27071,40647:27073,40648:27091,40649:27070,40650:27086,40651:23528,40652:27082,40653:27101,40654:27067,40655:27075,40656:27047,40657:27182,40658:27025,40659:27040,40660:27036,40661:27029,40662:27060,40663:27102,40664:27112,40665:27138,40666:27163,40667:27135,40668:27402,40669:27129,40670:27122,40671:27111,40672:27141,40673:27057,40674:27166,40675:27117,40676:27156,40677:27115,40678:27146,40679:27154,40680:27329,40681:27171,40682:27155,40683:27204,40684:27148,40685:27250,40686:27190,40687:27256,40688:27207,40689:27234,40690:27225,40691:27238,40692:27208,40693:27192,40694:27170,40695:27280,40696:27277,40697:27296,40698:27268,40699:27298,40700:27299,40768:27287,40769:34327,40770:27323,40771:27331,40772:27330,40773:27320,40774:27315,40775:27308,40776:27358,40777:27345,40778:27359,40779:27306,40780:27354,40781:27370,40782:27387,40783:27397,40784:34326,40785:27386,40786:27410,40787:27414,40788:39729,40789:27423,40790:27448,40791:27447,40792:30428,40793:27449,40794:39150,40795:27463,40796:27459,40797:27465,40798:27472,40799:27481,40800:27476,40801:27483,40802:27487,40803:27489,40804:27512,40805:27513,40806:27519,40807:27520,40808:27524,40809:27523,40810:27533,40811:27544,40812:27541,40813:27550,40814:27556,40815:27562,40816:27563,40817:27567,40818:27570,40819:27569,40820:27571,40821:27575,40822:27580,40823:27590,40824:27595,40825:27603,40826:27615,40827:27628,40828:27627,40829:27635,40830:27631,40832:40638,40833:27656,40834:27667,40835:27668,40836:27675,40837:27684,40838:27683,40839:27742,40840:27733,40841:27746,40842:27754,40843:27778,40844:27789,40845:27802,40846:27777,40847:27803,40848:27774,40849:27752,40850:27763,40851:27794,40852:27792,40853:27844,40854:27889,40855:27859,40856:27837,40857:27863,40858:27845,40859:27869,40860:27822,40861:27825,40862:27838,40863:27834,40864:27867,40865:27887,40866:27865,40867:27882,40868:27935,40869:34893,40870:27958,40871:27947,40872:27965,40873:27960,40874:27929,40875:27957,40876:27955,40877:27922,40878:27916,40879:28003,40880:28051,40881:28004,40882:27994,40883:28025,40884:27993,40885:28046,40886:28053,40887:28644,40888:28037,40889:28153,40890:28181,40891:28170,40892:28085,40893:28103,40894:28134,40895:28088,40896:28102,40897:28140,40898:28126,40899:28108,40900:28136,40901:28114,40902:28101,40903:28154,40904:28121,40905:28132,40906:28117,40907:28138,40908:28142,40909:28205,40910:28270,40911:28206,40912:28185,40913:28274,40914:28255,40915:28222,40916:28195,40917:28267,40918:28203,40919:28278,40920:28237,40921:28191,40922:28227,40923:28218,40924:28238,40925:28196,40926:28415,40927:28189,40928:28216,40929:28290,40930:28330,40931:28312,40932:28361,40933:28343,40934:28371,40935:28349,40936:28335,40937:28356,40938:28338,40939:28372,40940:28373,40941:28303,40942:28325,40943:28354,40944:28319,40945:28481,40946:28433,40947:28748,40948:28396,40949:28408,40950:28414,40951:28479,40952:28402,40953:28465,40954:28399,40955:28466,40956:28364,161:65377,162:65378,163:65379,164:65380,165:65381,166:65382,167:65383,168:65384,169:65385,170:65386,171:65387,172:65388,173:65389,174:65390,175:65391,176:65392,177:65393,178:65394,179:65395,180:65396,181:65397,182:65398,183:65399,184:65400,185:65401,186:65402,187:65403,188:65404,189:65405,190:65406,191:65407,192:65408,193:65409,194:65410,195:65411,196:65412,197:65413,198:65414,199:65415,200:65416,201:65417,202:65418,203:65419,204:65420,205:65421,206:65422,207:65423,208:65424,209:65425,210:65426,211:65427,212:65428,213:65429,214:65430,215:65431,216:65432,217:65433,218:65434,219:65435,220:65436,221:65437,222:65438,223:65439,57408:28478,57409:28435,57410:28407,57411:28550,57412:28538,57413:28536,57414:28545,57415:28544,57416:28527,57417:28507,57418:28659,57419:28525,57420:28546,57421:28540,57422:28504,57423:28558,57424:28561,57425:28610,57426:28518,57427:28595,57428:28579,57429:28577,57430:28580,57431:28601,57432:28614,57433:28586,57434:28639,57435:28629,57436:28652,57437:28628,57438:28632,57439:28657,57440:28654,57441:28635,57442:28681,57443:28683,57444:28666,57445:28689,57446:28673,57447:28687,57448:28670,57449:28699,57450:28698,57451:28532,57452:28701,57453:28696,57454:28703,57455:28720,57456:28734,57457:28722,57458:28753,57459:28771,57460:28825,57461:28818,57462:28847,57463:28913,57464:28844,57465:28856,57466:28851,57467:28846,57468:28895,57469:28875,57470:28893,57472:28889,57473:28937,57474:28925,57475:28956,57476:28953,57477:29029,57478:29013,57479:29064,57480:29030,57481:29026,57482:29004,57483:29014,57484:29036,57485:29071,57486:29179,57487:29060,57488:29077,57489:29096,57490:29100,57491:29143,57492:29113,57493:29118,57494:29138,57495:29129,57496:29140,57497:29134,57498:29152,57499:29164,57500:29159,57501:29173,57502:29180,57503:29177,57504:29183,57505:29197,57506:29200,57507:29211,57508:29224,57509:29229,57510:29228,57511:29232,57512:29234,57513:29243,57514:29244,57515:29247,57516:29248,57517:29254,57518:29259,57519:29272,57520:29300,57521:29310,57522:29314,57523:29313,57524:29319,57525:29330,57526:29334,57527:29346,57528:29351,57529:29369,57530:29362,57531:29379,57532:29382,57533:29380,57534:29390,57535:29394,57536:29410,57537:29408,57538:29409,57539:29433,57540:29431,57541:20495,57542:29463,57543:29450,57544:29468,57545:29462,57546:29469,57547:29492,57548:29487,57549:29481,57550:29477,57551:29502,57552:29518,57553:29519,57554:40664,57555:29527,57556:29546,57557:29544,57558:29552,57559:29560,57560:29557,57561:29563,57562:29562,57563:29640,57564:29619,57565:29646,57566:29627,57567:29632,57568:29669,57569:29678,57570:29662,57571:29858,57572:29701,57573:29807,57574:29733,57575:29688,57576:29746,57577:29754,57578:29781,57579:29759,57580:29791,57581:29785,57582:29761,57583:29788,57584:29801,57585:29808,57586:29795,57587:29802,57588:29814,57589:29822,57590:29835,57591:29854,57592:29863,57593:29898,57594:29903,57595:29908,57596:29681,57664:29920,57665:29923,57666:29927,57667:29929,57668:29934,57669:29938,57670:29936,57671:29937,57672:29944,57673:29943,57674:29956,57675:29955,57676:29957,57677:29964,57678:29966,57679:29965,57680:29973,57681:29971,57682:29982,57683:29990,57684:29996,57685:30012,57686:30020,57687:30029,57688:30026,57689:30025,57690:30043,57691:30022,57692:30042,57693:30057,57694:30052,57695:30055,57696:30059,57697:30061,57698:30072,57699:30070,57700:30086,57701:30087,57702:30068,57703:30090,57704:30089,57705:30082,57706:30100,57707:30106,57708:30109,57709:30117,57710:30115,57711:30146,57712:30131,57713:30147,57714:30133,57715:30141,57716:30136,57717:30140,57718:30129,57719:30157,57720:30154,57721:30162,57722:30169,57723:30179,57724:30174,57725:30206,57726:30207,57728:30204,57729:30209,57730:30192,57731:30202,57732:30194,57733:30195,57734:30219,57735:30221,57736:30217,57737:30239,57738:30247,57739:30240,57740:30241,57741:30242,57742:30244,57743:30260,57744:30256,57745:30267,57746:30279,57747:30280,57748:30278,57749:30300,57750:30296,57751:30305,57752:30306,57753:30312,57754:30313,57755:30314,57756:30311,57757:30316,57758:30320,57759:30322,57760:30326,57761:30328,57762:30332,57763:30336,57764:30339,57765:30344,57766:30347,57767:30350,57768:30358,57769:30355,57770:30361,57771:30362,57772:30384,57773:30388,57774:30392,57775:30393,57776:30394,57777:30402,57778:30413,57779:30422,57780:30418,57781:30430,57782:30433,57783:30437,57784:30439,57785:30442,57786:34351,57787:30459,57788:30472,57789:30471,57790:30468,57791:30505,57792:30500,57793:30494,57794:30501,57795:30502,57796:30491,57797:30519,57798:30520,57799:30535,57800:30554,57801:30568,57802:30571,57803:30555,57804:30565,57805:30591,57806:30590,57807:30585,57808:30606,57809:30603,57810:30609,57811:30624,57812:30622,57813:30640,57814:30646,57815:30649,57816:30655,57817:30652,57818:30653,57819:30651,57820:30663,57821:30669,57822:30679,57823:30682,57824:30684,57825:30691,57826:30702,57827:30716,57828:30732,57829:30738,57830:31014,57831:30752,57832:31018,57833:30789,57834:30862,57835:30836,57836:30854,57837:30844,57838:30874,57839:30860,57840:30883,57841:30901,57842:30890,57843:30895,57844:30929,57845:30918,57846:30923,57847:30932,57848:30910,57849:30908,57850:30917,57851:30922,57852:30956,57920:30951,57921:30938,57922:30973,57923:30964,57924:30983,57925:30994,57926:30993,57927:31001,57928:31020,57929:31019,57930:31040,57931:31072,57932:31063,57933:31071,57934:31066,57935:31061,57936:31059,57937:31098,57938:31103,57939:31114,57940:31133,57941:31143,57942:40779,57943:31146,57944:31150,57945:31155,57946:31161,57947:31162,57948:31177,57949:31189,57950:31207,57951:31212,57952:31201,57953:31203,57954:31240,57955:31245,57956:31256,57957:31257,57958:31264,57959:31263,57960:31104,57961:31281,57962:31291,57963:31294,57964:31287,57965:31299,57966:31319,57967:31305,57968:31329,57969:31330,57970:31337,57971:40861,57972:31344,57973:31353,57974:31357,57975:31368,57976:31383,57977:31381,57978:31384,57979:31382,57980:31401,57981:31432,57982:31408,57984:31414,57985:31429,57986:31428,57987:31423,57988:36995,57989:31431,57990:31434,57991:31437,57992:31439,57993:31445,57994:31443,57995:31449,57996:31450,57997:31453,57998:31457,57999:31458,58e3:31462,58001:31469,58002:31472,58003:31490,58004:31503,58005:31498,58006:31494,58007:31539,58008:31512,58009:31513,58010:31518,58011:31541,58012:31528,58013:31542,58014:31568,58015:31610,58016:31492,58017:31565,58018:31499,58019:31564,58020:31557,58021:31605,58022:31589,58023:31604,58024:31591,58025:31600,58026:31601,58027:31596,58028:31598,58029:31645,58030:31640,58031:31647,58032:31629,58033:31644,58034:31642,58035:31627,58036:31634,58037:31631,58038:31581,58039:31641,58040:31691,58041:31681,58042:31692,58043:31695,58044:31668,58045:31686,58046:31709,58047:31721,58048:31761,58049:31764,58050:31718,58051:31717,58052:31840,58053:31744,58054:31751,58055:31763,58056:31731,58057:31735,58058:31767,58059:31757,58060:31734,58061:31779,58062:31783,58063:31786,58064:31775,58065:31799,58066:31787,58067:31805,58068:31820,58069:31811,58070:31828,58071:31823,58072:31808,58073:31824,58074:31832,58075:31839,58076:31844,58077:31830,58078:31845,58079:31852,58080:31861,58081:31875,58082:31888,58083:31908,58084:31917,58085:31906,58086:31915,58087:31905,58088:31912,58089:31923,58090:31922,58091:31921,58092:31918,58093:31929,58094:31933,58095:31936,58096:31941,58097:31938,58098:31960,58099:31954,58100:31964,58101:31970,58102:39739,58103:31983,58104:31986,58105:31988,58106:31990,58107:31994,58108:32006,58176:32002,58177:32028,58178:32021,58179:32010,58180:32069,58181:32075,58182:32046,58183:32050,58184:32063,58185:32053,58186:32070,58187:32115,58188:32086,58189:32078,58190:32114,58191:32104,58192:32110,58193:32079,58194:32099,58195:32147,58196:32137,58197:32091,58198:32143,58199:32125,58200:32155,58201:32186,58202:32174,58203:32163,58204:32181,58205:32199,58206:32189,58207:32171,58208:32317,58209:32162,58210:32175,58211:32220,58212:32184,58213:32159,58214:32176,58215:32216,58216:32221,58217:32228,58218:32222,58219:32251,58220:32242,58221:32225,58222:32261,58223:32266,58224:32291,58225:32289,58226:32274,58227:32305,58228:32287,58229:32265,58230:32267,58231:32290,58232:32326,58233:32358,58234:32315,58235:32309,58236:32313,58237:32323,58238:32311,58240:32306,58241:32314,58242:32359,58243:32349,58244:32342,58245:32350,58246:32345,58247:32346,58248:32377,58249:32362,58250:32361,58251:32380,58252:32379,58253:32387,58254:32213,58255:32381,58256:36782,58257:32383,58258:32392,58259:32393,58260:32396,58261:32402,58262:32400,58263:32403,58264:32404,58265:32406,58266:32398,58267:32411,58268:32412,58269:32568,58270:32570,58271:32581,58272:32588,58273:32589,58274:32590,58275:32592,58276:32593,58277:32597,58278:32596,58279:32600,58280:32607,58281:32608,58282:32616,58283:32617,58284:32615,58285:32632,58286:32642,58287:32646,58288:32643,58289:32648,58290:32647,58291:32652,58292:32660,58293:32670,58294:32669,58295:32666,58296:32675,58297:32687,58298:32690,58299:32697,58300:32686,58301:32694,58302:32696,58303:35697,58304:32709,58305:32710,58306:32714,58307:32725,58308:32724,58309:32737,58310:32742,58311:32745,58312:32755,58313:32761,58314:39132,58315:32774,58316:32772,58317:32779,58318:32786,58319:32792,58320:32793,58321:32796,58322:32801,58323:32808,58324:32831,58325:32827,58326:32842,58327:32838,58328:32850,58329:32856,58330:32858,58331:32863,58332:32866,58333:32872,58334:32883,58335:32882,58336:32880,58337:32886,58338:32889,58339:32893,58340:32895,58341:32900,58342:32902,58343:32901,58344:32923,58345:32915,58346:32922,58347:32941,58348:20880,58349:32940,58350:32987,58351:32997,58352:32985,58353:32989,58354:32964,58355:32986,58356:32982,58357:33033,58358:33007,58359:33009,58360:33051,58361:33065,58362:33059,58363:33071,58364:33099,58432:38539,58433:33094,58434:33086,58435:33107,58436:33105,58437:33020,58438:33137,58439:33134,58440:33125,58441:33126,58442:33140,58443:33155,58444:33160,58445:33162,58446:33152,58447:33154,58448:33184,58449:33173,58450:33188,58451:33187,58452:33119,58453:33171,58454:33193,58455:33200,58456:33205,58457:33214,58458:33208,58459:33213,58460:33216,58461:33218,58462:33210,58463:33225,58464:33229,58465:33233,58466:33241,58467:33240,58468:33224,58469:33242,58470:33247,58471:33248,58472:33255,58473:33274,58474:33275,58475:33278,58476:33281,58477:33282,58478:33285,58479:33287,58480:33290,58481:33293,58482:33296,58483:33302,58484:33321,58485:33323,58486:33336,58487:33331,58488:33344,58489:33369,58490:33368,58491:33373,58492:33370,58493:33375,58494:33380,58496:33378,58497:33384,58498:33386,58499:33387,58500:33326,58501:33393,58502:33399,58503:33400,58504:33406,58505:33421,58506:33426,58507:33451,58508:33439,58509:33467,58510:33452,58511:33505,58512:33507,58513:33503,58514:33490,58515:33524,58516:33523,58517:33530,58518:33683,58519:33539,58520:33531,58521:33529,58522:33502,58523:33542,58524:33500,58525:33545,58526:33497,58527:33589,58528:33588,58529:33558,58530:33586,58531:33585,58532:33600,58533:33593,58534:33616,58535:33605,58536:33583,58537:33579,58538:33559,58539:33560,58540:33669,58541:33690,58542:33706,58543:33695,58544:33698,58545:33686,58546:33571,58547:33678,58548:33671,58549:33674,58550:33660,58551:33717,58552:33651,58553:33653,58554:33696,58555:33673,58556:33704,58557:33780,58558:33811,58559:33771,58560:33742,58561:33789,58562:33795,58563:33752,58564:33803,58565:33729,58566:33783,58567:33799,58568:33760,58569:33778,58570:33805,58571:33826,58572:33824,58573:33725,58574:33848,58575:34054,58576:33787,58577:33901,58578:33834,58579:33852,58580:34138,58581:33924,58582:33911,58583:33899,58584:33965,58585:33902,58586:33922,58587:33897,58588:33862,58589:33836,58590:33903,58591:33913,58592:33845,58593:33994,58594:33890,58595:33977,58596:33983,58597:33951,58598:34009,58599:33997,58600:33979,58601:34010,58602:34e3,58603:33985,58604:33990,58605:34006,58606:33953,58607:34081,58608:34047,58609:34036,58610:34071,58611:34072,58612:34092,58613:34079,58614:34069,58615:34068,58616:34044,58617:34112,58618:34147,58619:34136,58620:34120,58688:34113,58689:34306,58690:34123,58691:34133,58692:34176,58693:34212,58694:34184,58695:34193,58696:34186,58697:34216,58698:34157,58699:34196,58700:34203,58701:34282,58702:34183,58703:34204,58704:34167,58705:34174,58706:34192,58707:34249,58708:34234,58709:34255,58710:34233,58711:34256,58712:34261,58713:34269,58714:34277,58715:34268,58716:34297,58717:34314,58718:34323,58719:34315,58720:34302,58721:34298,58722:34310,58723:34338,58724:34330,58725:34352,58726:34367,58727:34381,58728:20053,58729:34388,58730:34399,58731:34407,58732:34417,58733:34451,58734:34467,58735:34473,58736:34474,58737:34443,58738:34444,58739:34486,58740:34479,58741:34500,58742:34502,58743:34480,58744:34505,58745:34851,58746:34475,58747:34516,58748:34526,58749:34537,58750:34540,58752:34527,58753:34523,58754:34543,58755:34578,58756:34566,58757:34568,58758:34560,58759:34563,58760:34555,58761:34577,58762:34569,58763:34573,58764:34553,58765:34570,58766:34612,58767:34623,58768:34615,58769:34619,58770:34597,58771:34601,58772:34586,58773:34656,58774:34655,58775:34680,58776:34636,58777:34638,58778:34676,58779:34647,58780:34664,58781:34670,58782:34649,58783:34643,58784:34659,58785:34666,58786:34821,58787:34722,58788:34719,58789:34690,58790:34735,58791:34763,58792:34749,58793:34752,58794:34768,58795:38614,58796:34731,58797:34756,58798:34739,58799:34759,58800:34758,58801:34747,58802:34799,58803:34802,58804:34784,58805:34831,58806:34829,58807:34814,58808:34806,58809:34807,58810:34830,58811:34770,58812:34833,58813:34838,58814:34837,58815:34850,58816:34849,58817:34865,58818:34870,58819:34873,58820:34855,58821:34875,58822:34884,58823:34882,58824:34898,58825:34905,58826:34910,58827:34914,58828:34923,58829:34945,58830:34942,58831:34974,58832:34933,58833:34941,58834:34997,58835:34930,58836:34946,58837:34967,58838:34962,58839:34990,58840:34969,58841:34978,58842:34957,58843:34980,58844:34992,58845:35007,58846:34993,58847:35011,58848:35012,58849:35028,58850:35032,58851:35033,58852:35037,58853:35065,58854:35074,58855:35068,58856:35060,58857:35048,58858:35058,58859:35076,58860:35084,58861:35082,58862:35091,58863:35139,58864:35102,58865:35109,58866:35114,58867:35115,58868:35137,58869:35140,58870:35131,58871:35126,58872:35128,58873:35148,58874:35101,58875:35168,58876:35166,58944:35174,58945:35172,58946:35181,58947:35178,58948:35183,58949:35188,58950:35191,58951:35198,58952:35203,58953:35208,58954:35210,58955:35219,58956:35224,58957:35233,58958:35241,58959:35238,58960:35244,58961:35247,58962:35250,58963:35258,58964:35261,58965:35263,58966:35264,58967:35290,58968:35292,58969:35293,58970:35303,58971:35316,58972:35320,58973:35331,58974:35350,58975:35344,58976:35340,58977:35355,58978:35357,58979:35365,58980:35382,58981:35393,58982:35419,58983:35410,58984:35398,58985:35400,58986:35452,58987:35437,58988:35436,58989:35426,58990:35461,58991:35458,58992:35460,58993:35496,58994:35489,58995:35473,58996:35493,58997:35494,58998:35482,58999:35491,59e3:35524,59001:35533,59002:35522,59003:35546,59004:35563,59005:35571,59006:35559,59008:35556,59009:35569,59010:35604,59011:35552,59012:35554,59013:35575,59014:35550,59015:35547,59016:35596,59017:35591,59018:35610,59019:35553,59020:35606,59021:35600,59022:35607,59023:35616,59024:35635,59025:38827,59026:35622,59027:35627,59028:35646,59029:35624,59030:35649,59031:35660,59032:35663,59033:35662,59034:35657,59035:35670,59036:35675,59037:35674,59038:35691,59039:35679,59040:35692,59041:35695,59042:35700,59043:35709,59044:35712,59045:35724,59046:35726,59047:35730,59048:35731,59049:35734,59050:35737,59051:35738,59052:35898,59053:35905,59054:35903,59055:35912,59056:35916,59057:35918,59058:35920,59059:35925,59060:35938,59061:35948,59062:35960,59063:35962,59064:35970,59065:35977,59066:35973,59067:35978,59068:35981,59069:35982,59070:35988,59071:35964,59072:35992,59073:25117,59074:36013,59075:36010,59076:36029,59077:36018,59078:36019,59079:36014,59080:36022,59081:36040,59082:36033,59083:36068,59084:36067,59085:36058,59086:36093,59087:36090,59088:36091,59089:36100,59090:36101,59091:36106,59092:36103,59093:36111,59094:36109,59095:36112,59096:40782,59097:36115,59098:36045,59099:36116,59100:36118,59101:36199,59102:36205,59103:36209,59104:36211,59105:36225,59106:36249,59107:36290,59108:36286,59109:36282,59110:36303,59111:36314,59112:36310,59113:36300,59114:36315,59115:36299,59116:36330,59117:36331,59118:36319,59119:36323,59120:36348,59121:36360,59122:36361,59123:36351,59124:36381,59125:36382,59126:36368,59127:36383,59128:36418,59129:36405,59130:36400,59131:36404,59132:36426,59200:36423,59201:36425,59202:36428,59203:36432,59204:36424,59205:36441,59206:36452,59207:36448,59208:36394,59209:36451,59210:36437,59211:36470,59212:36466,59213:36476,59214:36481,59215:36487,59216:36485,59217:36484,59218:36491,59219:36490,59220:36499,59221:36497,59222:36500,59223:36505,59224:36522,59225:36513,59226:36524,59227:36528,59228:36550,59229:36529,59230:36542,59231:36549,59232:36552,59233:36555,59234:36571,59235:36579,59236:36604,59237:36603,59238:36587,59239:36606,59240:36618,59241:36613,59242:36629,59243:36626,59244:36633,59245:36627,59246:36636,59247:36639,59248:36635,59249:36620,59250:36646,59251:36659,59252:36667,59253:36665,59254:36677,59255:36674,59256:36670,59257:36684,59258:36681,59259:36678,59260:36686,59261:36695,59262:36700,59264:36706,59265:36707,59266:36708,59267:36764,59268:36767,59269:36771,59270:36781,59271:36783,59272:36791,59273:36826,59274:36837,59275:36834,59276:36842,59277:36847,59278:36999,59279:36852,59280:36869,59281:36857,59282:36858,59283:36881,59284:36885,59285:36897,59286:36877,59287:36894,59288:36886,59289:36875,59290:36903,59291:36918,59292:36917,59293:36921,59294:36856,59295:36943,59296:36944,59297:36945,59298:36946,59299:36878,59300:36937,59301:36926,59302:36950,59303:36952,59304:36958,59305:36968,59306:36975,59307:36982,59308:38568,59309:36978,59310:36994,59311:36989,59312:36993,59313:36992,59314:37002,59315:37001,59316:37007,59317:37032,59318:37039,59319:37041,59320:37045,59321:37090,59322:37092,59323:25160,59324:37083,59325:37122,59326:37138,59327:37145,59328:37170,59329:37168,59330:37194,59331:37206,59332:37208,59333:37219,59334:37221,59335:37225,59336:37235,59337:37234,59338:37259,59339:37257,59340:37250,59341:37282,59342:37291,59343:37295,59344:37290,59345:37301,59346:37300,59347:37306,59348:37312,59349:37313,59350:37321,59351:37323,59352:37328,59353:37334,59354:37343,59355:37345,59356:37339,59357:37372,59358:37365,59359:37366,59360:37406,59361:37375,59362:37396,59363:37420,59364:37397,59365:37393,59366:37470,59367:37463,59368:37445,59369:37449,59370:37476,59371:37448,59372:37525,59373:37439,59374:37451,59375:37456,59376:37532,59377:37526,59378:37523,59379:37531,59380:37466,59381:37583,59382:37561,59383:37559,59384:37609,59385:37647,59386:37626,59387:37700,59388:37678,59456:37657,59457:37666,59458:37658,59459:37667,59460:37690,59461:37685,59462:37691,59463:37724,59464:37728,59465:37756,59466:37742,59467:37718,59468:37808,59469:37804,59470:37805,59471:37780,59472:37817,59473:37846,59474:37847,59475:37864,59476:37861,59477:37848,59478:37827,59479:37853,59480:37840,59481:37832,59482:37860,59483:37914,59484:37908,59485:37907,59486:37891,59487:37895,59488:37904,59489:37942,59490:37931,59491:37941,59492:37921,59493:37946,59494:37953,59495:37970,59496:37956,59497:37979,59498:37984,59499:37986,59500:37982,59501:37994,59502:37417,59503:38e3,59504:38005,59505:38007,59506:38013,59507:37978,59508:38012,59509:38014,59510:38017,59511:38015,59512:38274,59513:38279,59514:38282,59515:38292,59516:38294,59517:38296,59518:38297,59520:38304,59521:38312,59522:38311,59523:38317,59524:38332,59525:38331,59526:38329,59527:38334,59528:38346,59529:28662,59530:38339,59531:38349,59532:38348,59533:38357,59534:38356,59535:38358,59536:38364,59537:38369,59538:38373,59539:38370,59540:38433,59541:38440,59542:38446,59543:38447,59544:38466,59545:38476,59546:38479,59547:38475,59548:38519,59549:38492,59550:38494,59551:38493,59552:38495,59553:38502,59554:38514,59555:38508,59556:38541,59557:38552,59558:38549,59559:38551,59560:38570,59561:38567,59562:38577,59563:38578,59564:38576,59565:38580,59566:38582,59567:38584,59568:38585,59569:38606,59570:38603,59571:38601,59572:38605,59573:35149,59574:38620,59575:38669,59576:38613,59577:38649,59578:38660,59579:38662,59580:38664,59581:38675,59582:38670,59583:38673,59584:38671,59585:38678,59586:38681,59587:38692,59588:38698,59589:38704,59590:38713,59591:38717,59592:38718,59593:38724,59594:38726,59595:38728,59596:38722,59597:38729,59598:38748,59599:38752,59600:38756,59601:38758,59602:38760,59603:21202,59604:38763,59605:38769,59606:38777,59607:38789,59608:38780,59609:38785,59610:38778,59611:38790,59612:38795,59613:38799,59614:38800,59615:38812,59616:38824,59617:38822,59618:38819,59619:38835,59620:38836,59621:38851,59622:38854,59623:38856,59624:38859,59625:38876,59626:38893,59627:40783,59628:38898,59629:31455,59630:38902,59631:38901,59632:38927,59633:38924,59634:38968,59635:38948,59636:38945,59637:38967,59638:38973,59639:38982,59640:38991,59641:38987,59642:39019,59643:39023,59644:39024,59712:39025,59713:39028,59714:39027,59715:39082,59716:39087,59717:39089,59718:39094,59719:39108,59720:39107,59721:39110,59722:39145,59723:39147,59724:39171,59725:39177,59726:39186,59727:39188,59728:39192,59729:39201,59730:39197,59731:39198,59732:39204,59733:39200,59734:39212,59735:39214,59736:39229,59737:39230,59738:39234,59739:39241,59740:39237,59741:39248,59742:39243,59743:39249,59744:39250,59745:39244,59746:39253,59747:39319,59748:39320,59749:39333,59750:39341,59751:39342,59752:39356,59753:39391,59754:39387,59755:39389,59756:39384,59757:39377,59758:39405,59759:39406,59760:39409,59761:39410,59762:39419,59763:39416,59764:39425,59765:39439,59766:39429,59767:39394,59768:39449,59769:39467,59770:39479,59771:39493,59772:39490,59773:39488,59774:39491,59776:39486,59777:39509,59778:39501,59779:39515,59780:39511,59781:39519,59782:39522,59783:39525,59784:39524,59785:39529,59786:39531,59787:39530,59788:39597,59789:39600,59790:39612,59791:39616,59792:39631,59793:39633,59794:39635,59795:39636,59796:39646,59797:39647,59798:39650,59799:39651,59800:39654,59801:39663,59802:39659,59803:39662,59804:39668,59805:39665,59806:39671,59807:39675,59808:39686,59809:39704,59810:39706,59811:39711,59812:39714,59813:39715,59814:39717,59815:39719,59816:39720,59817:39721,59818:39722,59819:39726,59820:39727,59821:39730,59822:39748,59823:39747,59824:39759,59825:39757,59826:39758,59827:39761,59828:39768,59829:39796,59830:39827,59831:39811,59832:39825,59833:39830,59834:39831,59835:39839,59836:39840,59837:39848,59838:39860,59839:39872,59840:39882,59841:39865,59842:39878,59843:39887,59844:39889,59845:39890,59846:39907,59847:39906,59848:39908,59849:39892,59850:39905,59851:39994,59852:39922,59853:39921,59854:39920,59855:39957,59856:39956,59857:39945,59858:39955,59859:39948,59860:39942,59861:39944,59862:39954,59863:39946,59864:39940,59865:39982,59866:39963,59867:39973,59868:39972,59869:39969,59870:39984,59871:40007,59872:39986,59873:40006,59874:39998,59875:40026,59876:40032,59877:40039,59878:40054,59879:40056,59880:40167,59881:40172,59882:40176,59883:40201,59884:40200,59885:40171,59886:40195,59887:40198,59888:40234,59889:40230,59890:40367,59891:40227,59892:40223,59893:40260,59894:40213,59895:40210,59896:40257,59897:40255,59898:40254,59899:40262,59900:40264,59968:40285,59969:40286,59970:40292,59971:40273,59972:40272,59973:40281,59974:40306,59975:40329,59976:40327,59977:40363,59978:40303,59979:40314,59980:40346,59981:40356,59982:40361,59983:40370,59984:40388,59985:40385,59986:40379,59987:40376,59988:40378,59989:40390,59990:40399,59991:40386,59992:40409,59993:40403,59994:40440,59995:40422,59996:40429,59997:40431,59998:40445,59999:40474,6e4:40475,60001:40478,60002:40565,60003:40569,60004:40573,60005:40577,60006:40584,60007:40587,60008:40588,60009:40594,60010:40597,60011:40593,60012:40605,60013:40613,60014:40617,60015:40632,60016:40618,60017:40621,60018:38753,60019:40652,60020:40654,60021:40655,60022:40656,60023:40660,60024:40668,60025:40670,60026:40669,60027:40672,60028:40677,60029:40680,60030:40687,60032:40692,60033:40694,60034:40695,60035:40697,60036:40699,60037:40700,60038:40701,60039:40711,60040:40712,60041:30391,60042:40725,60043:40737,60044:40748,60045:40766,60046:40778,60047:40786,60048:40788,60049:40803,60050:40799,60051:40800,60052:40801,60053:40806,60054:40807,60055:40812,60056:40810,60057:40823,60058:40818,60059:40822,60060:40853,60061:40860,60062:40864,60063:22575,60064:27079,60065:36953,60066:29796,60067:20956,60068:29081}},function(r,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var n=t(1),i=t(2);function s(x,h,o,u){var f;h.degree()<o.degree()&&(f=[o,h],h=f[0],o=f[1]);for(var d=h,p=o,v=x.zero,E=x.one;p.degree()>=u/2;){var m=d,g=v;if(d=p,v=E,d.isZero())return null;p=m;for(var y=x.zero,C=d.getCoefficient(d.degree()),A=x.inverse(C);p.degree()>=d.degree()&&!p.isZero();){var B=p.degree()-d.degree(),_=x.multiply(p.getCoefficient(p.degree()),A);y=y.addOrSubtract(x.buildMonomial(B,_)),p=p.addOrSubtract(d.multiplyByMonomial(B,_))}if(E=y.multiplyPoly(v).addOrSubtract(g),p.degree()>=d.degree())return null}var b=E.getCoefficient(0);if(b===0)return null;var M=x.inverse(b);return[E.multiply(M),p.multiply(M)]}function a(x,h){var o=h.degree();if(o===1)return[h.getCoefficient(1)];for(var u=new Array(o),f=0,d=1;d<x.size&&f<o;d++)h.evaluateAt(d)===0&&(u[f]=x.inverse(d),f++);return f!==o?null:u}function l(x,h,o){for(var u=o.length,f=new Array(u),d=0;d<u;d++){for(var p=x.inverse(o[d]),v=1,E=0;E<u;E++)d!==E&&(v=x.multiply(v,n.addOrSubtractGF(1,x.multiply(o[E],p))));f[d]=x.multiply(h.evaluateAt(p),x.inverse(v)),x.generatorBase!==0&&(f[d]=x.multiply(f[d],p))}return f}function c(x,h){var o=new Uint8ClampedArray(x.length);o.set(x);for(var u=new n.default(285,256,0),f=new i.default(u,o),d=new Uint8ClampedArray(h),p=!1,v=0;v<h;v++){var E=f.evaluateAt(u.exp(v+u.generatorBase));d[d.length-1-v]=E,E!==0&&(p=!0)}if(!p)return o;var m=new i.default(u,d),g=s(u,u.buildMonomial(h,1),m,h);if(g===null)return null;var y=a(u,g[0]);if(y==null)return null;for(var C=l(u,g[1],y),A=0;A<y.length;A++){var B=o.length-1-u.log(y[A]);if(B<0)return null;o[B]=n.addOrSubtractGF(o[B],C[A])}return o}e.decode=c},function(r,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0}),e.VERSIONS=[{infoBits:null,versionNumber:1,alignmentPatternCenters:[],errorCorrectionLevels:[{ecCodewordsPerBlock:7,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:13,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:13}]},{ecCodewordsPerBlock:17,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:2,alignmentPatternCenters:[6,18],errorCorrectionLevels:[{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:34}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:28}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]}]},{infoBits:null,versionNumber:3,alignmentPatternCenters:[6,22],errorCorrectionLevels:[{ecCodewordsPerBlock:15,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:55}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:13}]}]},{infoBits:null,versionNumber:4,alignmentPatternCenters:[6,26],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:80}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:32}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:5,alignmentPatternCenters:[6,30],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:43}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:11},{numBlocks:2,dataCodewordsPerBlock:12}]}]},{infoBits:null,versionNumber:6,alignmentPatternCenters:[6,34],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:27}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:31892,versionNumber:7,alignmentPatternCenters:[6,22,38],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:78}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:31}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:13},{numBlocks:1,dataCodewordsPerBlock:14}]}]},{infoBits:34236,versionNumber:8,alignmentPatternCenters:[6,24,42],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:97}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:38},{numBlocks:2,dataCodewordsPerBlock:39}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:18},{numBlocks:2,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:14},{numBlocks:2,dataCodewordsPerBlock:15}]}]},{infoBits:39577,versionNumber:9,alignmentPatternCenters:[6,26,46],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:12},{numBlocks:4,dataCodewordsPerBlock:13}]}]},{infoBits:42195,versionNumber:10,alignmentPatternCenters:[6,28,50],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68},{numBlocks:2,dataCodewordsPerBlock:69}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:43},{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]}]},{infoBits:48118,versionNumber:11,alignmentPatternCenters:[6,30,54],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:81}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:50},{numBlocks:4,dataCodewordsPerBlock:51}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:22},{numBlocks:4,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:12},{numBlocks:8,dataCodewordsPerBlock:13}]}]},{infoBits:51042,versionNumber:12,alignmentPatternCenters:[6,32,58],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:92},{numBlocks:2,dataCodewordsPerBlock:93}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:20},{numBlocks:6,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:55367,versionNumber:13,alignmentPatternCenters:[6,34,62],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:37},{numBlocks:1,dataCodewordsPerBlock:38}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:20},{numBlocks:4,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:11},{numBlocks:4,dataCodewordsPerBlock:12}]}]},{infoBits:58893,versionNumber:14,alignmentPatternCenters:[6,26,46,66],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:40},{numBlocks:5,dataCodewordsPerBlock:41}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:16},{numBlocks:5,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:5,dataCodewordsPerBlock:13}]}]},{infoBits:63784,versionNumber:15,alignmentPatternCenters:[6,26,48,70],errorCorrectionLevels:[{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:87},{numBlocks:1,dataCodewordsPerBlock:88}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:41},{numBlocks:5,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:7,dataCodewordsPerBlock:13}]}]},{infoBits:68472,versionNumber:16,alignmentPatternCenters:[6,26,50,74],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:98},{numBlocks:1,dataCodewordsPerBlock:99}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:70749,versionNumber:17,alignmentPatternCenters:[6,30,54,78],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:1,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22},{numBlocks:15,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:17,dataCodewordsPerBlock:15}]}]},{infoBits:76311,versionNumber:18,alignmentPatternCenters:[6,30,56,82],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:120},{numBlocks:1,dataCodewordsPerBlock:121}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:43},{numBlocks:4,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:1,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:19,dataCodewordsPerBlock:15}]}]},{infoBits:79154,versionNumber:19,alignmentPatternCenters:[6,30,58,86],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:113},{numBlocks:4,dataCodewordsPerBlock:114}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:44},{numBlocks:11,dataCodewordsPerBlock:45}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:21},{numBlocks:4,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:13},{numBlocks:16,dataCodewordsPerBlock:14}]}]},{infoBits:84390,versionNumber:20,alignmentPatternCenters:[6,34,62,90],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:41},{numBlocks:13,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:5,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:15},{numBlocks:10,dataCodewordsPerBlock:16}]}]},{infoBits:87683,versionNumber:21,alignmentPatternCenters:[6,28,50,72,94],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:116},{numBlocks:4,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:16},{numBlocks:6,dataCodewordsPerBlock:17}]}]},{infoBits:92361,versionNumber:22,alignmentPatternCenters:[6,26,50,74,98],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:111},{numBlocks:7,dataCodewordsPerBlock:112}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:13}]}]},{infoBits:96236,versionNumber:23,alignmentPatternCenters:[6,30,54,74,102],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:121},{numBlocks:5,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:47},{numBlocks:14,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:16,dataCodewordsPerBlock:15},{numBlocks:14,dataCodewordsPerBlock:16}]}]},{infoBits:102084,versionNumber:24,alignmentPatternCenters:[6,28,54,80,106],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:45},{numBlocks:14,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:30,dataCodewordsPerBlock:16},{numBlocks:2,dataCodewordsPerBlock:17}]}]},{infoBits:102881,versionNumber:25,alignmentPatternCenters:[6,32,58,84,110],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:106},{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:47},{numBlocks:13,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:110507,versionNumber:26,alignmentPatternCenters:[6,30,58,86,114],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:114},{numBlocks:2,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:46},{numBlocks:4,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:28,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:33,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]}]},{infoBits:110734,versionNumber:27,alignmentPatternCenters:[6,34,62,90,118],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:23},{numBlocks:26,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:117786,versionNumber:28,alignmentPatternCenters:[6,26,50,74,98,122],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:117},{numBlocks:10,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:45},{numBlocks:23,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:24},{numBlocks:31,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:31,dataCodewordsPerBlock:16}]}]},{infoBits:119615,versionNumber:29,alignmentPatternCenters:[6,30,54,78,102,126],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:116},{numBlocks:7,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:21,dataCodewordsPerBlock:45},{numBlocks:7,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:23},{numBlocks:37,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:26,dataCodewordsPerBlock:16}]}]},{infoBits:126325,versionNumber:30,alignmentPatternCenters:[6,26,52,78,104,130],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:115},{numBlocks:10,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:47},{numBlocks:10,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:25,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:25,dataCodewordsPerBlock:16}]}]},{infoBits:127568,versionNumber:31,alignmentPatternCenters:[6,30,56,82,108,134],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:3,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:46},{numBlocks:29,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:24},{numBlocks:1,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:133589,versionNumber:32,alignmentPatternCenters:[6,34,60,86,112,138],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:24},{numBlocks:35,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:35,dataCodewordsPerBlock:16}]}]},{infoBits:136944,versionNumber:33,alignmentPatternCenters:[6,30,58,86,114,142],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:21,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:24},{numBlocks:19,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:141498,versionNumber:34,alignmentPatternCenters:[6,34,62,90,118,146],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:6,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:44,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:59,dataCodewordsPerBlock:16},{numBlocks:1,dataCodewordsPerBlock:17}]}]},{infoBits:145311,versionNumber:35,alignmentPatternCenters:[6,30,54,78,102,126,150],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:121},{numBlocks:7,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:47},{numBlocks:26,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:39,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:41,dataCodewordsPerBlock:16}]}]},{infoBits:150283,versionNumber:36,alignmentPatternCenters:[6,24,50,76,102,128,154],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:121},{numBlocks:14,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:47},{numBlocks:34,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:46,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:64,dataCodewordsPerBlock:16}]}]},{infoBits:152622,versionNumber:37,alignmentPatternCenters:[6,28,54,80,106,132,158],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:46},{numBlocks:14,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:49,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:24,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:158308,versionNumber:38,alignmentPatternCenters:[6,32,58,84,110,136,162],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:122},{numBlocks:18,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:46},{numBlocks:32,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:48,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:15},{numBlocks:32,dataCodewordsPerBlock:16}]}]},{infoBits:161089,versionNumber:39,alignmentPatternCenters:[6,26,54,82,110,138,166],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:40,dataCodewordsPerBlock:47},{numBlocks:7,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:43,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:15},{numBlocks:67,dataCodewordsPerBlock:16}]}]},{infoBits:167017,versionNumber:40,alignmentPatternCenters:[6,30,58,86,114,142,170],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:118},{numBlocks:6,dataCodewordsPerBlock:119}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:18,dataCodewordsPerBlock:47},{numBlocks:31,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:24},{numBlocks:34,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:15},{numBlocks:61,dataCodewordsPerBlock:16}]}]}]},function(r,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var n=t(0);function i(c,x,h,o){var u=c.x-x.x+h.x-o.x,f=c.y-x.y+h.y-o.y;if(u===0&&f===0)return{a11:x.x-c.x,a12:x.y-c.y,a13:0,a21:h.x-x.x,a22:h.y-x.y,a23:0,a31:c.x,a32:c.y,a33:1};var d=x.x-h.x,p=o.x-h.x,v=x.y-h.y,E=o.y-h.y,m=d*E-p*v,g=(u*E-p*f)/m,y=(d*f-u*v)/m;return{a11:x.x-c.x+g*x.x,a12:x.y-c.y+g*x.y,a13:g,a21:o.x-c.x+y*o.x,a22:o.y-c.y+y*o.y,a23:y,a31:c.x,a32:c.y,a33:1}}function s(c,x,h,o){var u=i(c,x,h,o);return{a11:u.a22*u.a33-u.a23*u.a32,a12:u.a13*u.a32-u.a12*u.a33,a13:u.a12*u.a23-u.a13*u.a22,a21:u.a23*u.a31-u.a21*u.a33,a22:u.a11*u.a33-u.a13*u.a31,a23:u.a13*u.a21-u.a11*u.a23,a31:u.a21*u.a32-u.a22*u.a31,a32:u.a12*u.a31-u.a11*u.a32,a33:u.a11*u.a22-u.a12*u.a21}}function a(c,x){return{a11:c.a11*x.a11+c.a21*x.a12+c.a31*x.a13,a12:c.a12*x.a11+c.a22*x.a12+c.a32*x.a13,a13:c.a13*x.a11+c.a23*x.a12+c.a33*x.a13,a21:c.a11*x.a21+c.a21*x.a22+c.a31*x.a23,a22:c.a12*x.a21+c.a22*x.a22+c.a32*x.a23,a23:c.a13*x.a21+c.a23*x.a22+c.a33*x.a23,a31:c.a11*x.a31+c.a21*x.a32+c.a31*x.a33,a32:c.a12*x.a31+c.a22*x.a32+c.a32*x.a33,a33:c.a13*x.a31+c.a23*x.a32+c.a33*x.a33}}function l(c,x){for(var h=s({x:3.5,y:3.5},{x:x.dimension-3.5,y:3.5},{x:x.dimension-6.5,y:x.dimension-6.5},{x:3.5,y:x.dimension-3.5}),o=i(x.topLeft,x.topRight,x.alignmentPattern,x.bottomLeft),u=a(o,h),f=n.BitMatrix.createEmpty(x.dimension,x.dimension),d=function(y,C){var A=u.a13*y+u.a23*C+u.a33;return{x:(u.a11*y+u.a21*C+u.a31)/A,y:(u.a12*y+u.a22*C+u.a32)/A}},p=0;p<x.dimension;p++)for(var v=0;v<x.dimension;v++){var E=v+.5,m=p+.5,g=d(E,m);f.set(v,p,c.get(Math.floor(g.x),Math.floor(g.y)))}return{matrix:f,mappingFunction:d}}e.extract=l},function(r,e,t){"use strict";Object.defineProperty(e,"__esModule",{value:!0});var n=4,i=.5,s=1.5,a=function(E,m){return Math.sqrt(Math.pow(m.x-E.x,2)+Math.pow(m.y-E.y,2))};function l(E){return E.reduce(function(m,g){return m+g})}function c(E,m,g){var y,C,A,B,_=a(E,m),b=a(m,g),M=a(E,g),S,w,P;return b>=_&&b>=M?(y=[m,E,g],S=y[0],w=y[1],P=y[2]):M>=b&&M>=_?(C=[E,m,g],S=C[0],w=C[1],P=C[2]):(A=[E,g,m],S=A[0],w=A[1],P=A[2]),(P.x-w.x)*(S.y-w.y)-(P.y-w.y)*(S.x-w.x)<0&&(B=[P,S],S=B[0],P=B[1]),{bottomLeft:S,topLeft:w,topRight:P}}function x(E,m,g,y){var C=(l(o(E,g,y,5))/7+l(o(E,m,y,5))/7+l(o(g,E,y,5))/7+l(o(m,E,y,5))/7)/4;if(C<1)throw new Error("Invalid module size");var A=Math.round(a(E,m)/C),B=Math.round(a(E,g)/C),_=Math.floor((A+B)/2)+7;switch(_%4){case 0:_++;break;case 2:_--;break}return{dimension:_,moduleSize:C}}function h(E,m,g,y){var C=[{x:Math.floor(E.x),y:Math.floor(E.y)}],A=Math.abs(m.y-E.y)>Math.abs(m.x-E.x),B,_,b,M;A?(B=Math.floor(E.y),_=Math.floor(E.x),b=Math.floor(m.y),M=Math.floor(m.x)):(B=Math.floor(E.x),_=Math.floor(E.y),b=Math.floor(m.x),M=Math.floor(m.y));for(var S=Math.abs(b-B),w=Math.abs(M-_),P=Math.floor(-S/2),O=B<b?1:-1,R=_<M?1:-1,W=!0,Q=B,ne=_;Q!==b+O;Q+=O){var L=A?ne:Q,re=A?Q:ne;if(g.get(L,re)!==W&&(W=!W,C.push({x:L,y:re}),C.length===y+1))break;if(P+=w,P>0){if(ne===M)break;ne+=R,P-=S}}for(var te=[],Y=0;Y<y;Y++)C[Y]&&C[Y+1]?te.push(a(C[Y],C[Y+1])):te.push(0);return te}function o(E,m,g,y){var C,A=m.y-E.y,B=m.x-E.x,_=h(E,m,g,Math.ceil(y/2)),b=h(E,{x:E.x-B,y:E.y-A},g,Math.ceil(y/2)),M=_.shift()+b.shift()-1;return(C=b.concat(M)).concat.apply(C,_)}function u(E,m){var g=l(E)/l(m),y=0;return m.forEach(function(C,A){y+=Math.pow(E[A]-C*g,2)}),{averageSize:g,error:y}}function f(E,m,g){try{var y=o(E,{x:-1,y:E.y},g,m.length),C=o(E,{x:E.x,y:-1},g,m.length),A={x:Math.max(0,E.x-E.y)-1,y:Math.max(0,E.y-E.x)-1},B=o(E,A,g,m.length),_={x:Math.min(g.width,E.x+E.y)+1,y:Math.min(g.height,E.y+E.x)+1},b=o(E,_,g,m.length),M=u(y,m),S=u(C,m),w=u(B,m),P=u(b,m),O=Math.sqrt(M.error*M.error+S.error*S.error+w.error*w.error+P.error*P.error),R=(M.averageSize+S.averageSize+w.averageSize+P.averageSize)/4,W=(Math.pow(M.averageSize-R,2)+Math.pow(S.averageSize-R,2)+Math.pow(w.averageSize-R,2)+Math.pow(P.averageSize-R,2))/R;return O+W}catch{return 1/0}}function d(E,m){for(var g=Math.round(m.x);E.get(g,Math.round(m.y));)g--;for(var y=Math.round(m.x);E.get(y,Math.round(m.y));)y++;for(var C=(g+y)/2,A=Math.round(m.y);E.get(Math.round(C),A);)A--;for(var B=Math.round(m.y);E.get(Math.round(C),B);)B++;var _=(A+B)/2;return{x:C,y:_}}function p(E){for(var m=[],g=[],y=[],C=[],A=function(L){for(var re=0,te=!1,Y=[0,0,0,0,0],pe=function(V){var q=E.get(V,L);if(q===te)re++;else{Y=[Y[1],Y[2],Y[3],Y[4],re],re=1,te=q;var Ae=l(Y)/7,J=Math.abs(Y[0]-Ae)<Ae&&Math.abs(Y[1]-Ae)<Ae&&Math.abs(Y[2]-3*Ae)<3*Ae&&Math.abs(Y[3]-Ae)<Ae&&Math.abs(Y[4]-Ae)<Ae&&!q,G=l(Y.slice(-3))/3,D=Math.abs(Y[2]-G)<G&&Math.abs(Y[3]-G)<G&&Math.abs(Y[4]-G)<G&&q;if(J){var F=V-Y[3]-Y[4],U=F-Y[2],z={startX:U,endX:F,y:L},H=g.filter(function(ae){return U>=ae.bottom.startX&&U<=ae.bottom.endX||F>=ae.bottom.startX&&U<=ae.bottom.endX||U<=ae.bottom.startX&&F>=ae.bottom.endX&&Y[2]/(ae.bottom.endX-ae.bottom.startX)<s&&Y[2]/(ae.bottom.endX-ae.bottom.startX)>i});H.length>0?H[0].bottom=z:g.push({top:z,bottom:z})}if(D){var se=V-Y[4],oe=se-Y[3],z={startX:oe,y:L,endX:se},H=C.filter(function(he){return oe>=he.bottom.startX&&oe<=he.bottom.endX||se>=he.bottom.startX&&oe<=he.bottom.endX||oe<=he.bottom.startX&&se>=he.bottom.endX&&Y[2]/(he.bottom.endX-he.bottom.startX)<s&&Y[2]/(he.bottom.endX-he.bottom.startX)>i});H.length>0?H[0].bottom=z:C.push({top:z,bottom:z})}}},xe=-1;xe<=E.width;xe++)pe(xe);m.push.apply(m,g.filter(function(V){return V.bottom.y!==L&&V.bottom.y-V.top.y>=2})),g=g.filter(function(V){return V.bottom.y===L}),y.push.apply(y,C.filter(function(V){return V.bottom.y!==L})),C=C.filter(function(V){return V.bottom.y===L})},B=0;B<=E.height;B++)A(B);m.push.apply(m,g.filter(function(L){return L.bottom.y-L.top.y>=2})),y.push.apply(y,C);var _=m.filter(function(L){return L.bottom.y-L.top.y>=2}).map(function(L){var re=(L.top.startX+L.top.endX+L.bottom.startX+L.bottom.endX)/4,te=(L.top.y+L.bottom.y+1)/2;if(E.get(Math.round(re),Math.round(te))){var Y=[L.top.endX-L.top.startX,L.bottom.endX-L.bottom.startX,L.bottom.y-L.top.y+1],pe=l(Y)/Y.length,xe=f({x:Math.round(re),y:Math.round(te)},[1,1,3,1,1],E);return{score:xe,x:re,y:te,size:pe}}}).filter(function(L){return!!L}).sort(function(L,re){return L.score-re.score}).map(function(L,re,te){if(re>n)return null;var Y=te.filter(function(xe,V){return re!==V}).map(function(xe){return{x:xe.x,y:xe.y,score:xe.score+Math.pow(xe.size-L.size,2)/L.size,size:xe.size}}).sort(function(xe,V){return xe.score-V.score});if(Y.length<2)return null;var pe=L.score+Y[0].score+Y[1].score;return{points:[L].concat(Y.slice(0,2)),score:pe}}).filter(function(L){return!!L}).sort(function(L,re){return L.score-re.score});if(_.length===0)return null;var b=c(_[0].points[0],_[0].points[1],_[0].points[2]),M=b.topRight,S=b.topLeft,w=b.bottomLeft,P=v(E,y,M,S,w),O=[];P&&O.push({alignmentPattern:{x:P.alignmentPattern.x,y:P.alignmentPattern.y},bottomLeft:{x:w.x,y:w.y},dimension:P.dimension,topLeft:{x:S.x,y:S.y},topRight:{x:M.x,y:M.y}});var R=d(E,M),W=d(E,S),Q=d(E,w),ne=v(E,y,R,W,Q);return ne&&O.push({alignmentPattern:{x:ne.alignmentPattern.x,y:ne.alignmentPattern.y},bottomLeft:{x:Q.x,y:Q.y},topLeft:{x:W.x,y:W.y},topRight:{x:R.x,y:R.y},dimension:ne.dimension}),O.length===0?null:O}e.locate=p;function v(E,m,g,y,C){var A,B,_;try{A=x(y,g,C,E),B=A.dimension,_=A.moduleSize}catch{return null}var b={x:g.x-y.x+C.x,y:g.y-y.y+C.y},M=(a(y,C)+a(y,g))/2/_,S=1-3/M,w={x:y.x+S*(b.x-y.x),y:y.y+S*(b.y-y.y)},P=m.map(function(R){var W=(R.top.startX+R.top.endX+R.bottom.startX+R.bottom.endX)/4,Q=(R.top.y+R.bottom.y+1)/2;if(E.get(Math.floor(W),Math.floor(Q))){var ne=[R.top.endX-R.top.startX,R.bottom.endX-R.bottom.startX,R.bottom.y-R.top.y+1],L=l(ne)/ne.length,re=f({x:Math.floor(W),y:Math.floor(Q)},[1,1,1],E),te=re+a({x:W,y:Q},w);return{x:W,y:Q,score:te}}}).filter(function(R){return!!R}).sort(function(R,W){return R.score-W.score}),O=M>=15&&P.length?P[0]:w;return{alignmentPattern:O,dimension:B}}}]).default})});var sc="170";var S0=0,D0=1,F0=2,w0=3,T0=4,P0=5,R0=6,k0=7;var oc=300;var I0=1e3,hr=1001,L0=1002;var Lx=1006;var Ux=1008;var Nx=1009;var Ox=1015;var zx=1023;var Cr=2300,$s=2301,zs=2302,U0=2400,N0=2401,O0=2402;var ac="",Dt="srgb",cc="srgb-linear",lc="linear",Qs="srgb";var z0=35044;var Mn=2e3,eo=2001,_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vs=Math.PI/180,V0=180/Math.PI;function Dr(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[r&255]+Oe[r>>8&255]+Oe[r>>16&255]+Oe[r>>24&255]+"-"+Oe[e&255]+Oe[e>>8&255]+"-"+Oe[e>>16&15|64]+Oe[e>>24&255]+"-"+Oe[t&63|128]+Oe[t>>8&255]+"-"+Oe[t>>16&255]+Oe[t>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function nt(r,e,t){return Math.max(e,Math.min(t,r))}function Vx(r,e){return(r%e+e)%e}function Hs(r,e,t){return(1-t)*r+t*e}function Ei(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function et(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Ue=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class r{constructor(e,t,n,i,s,a,l,c,x){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,l,c,x)}set(e,t,n,i,s,a,l,c,x){let h=this.elements;return h[0]=e,h[1]=i,h[2]=l,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=x,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],l=n[3],c=n[6],x=n[1],h=n[4],o=n[7],u=n[2],f=n[5],d=n[8],p=i[0],v=i[3],E=i[6],m=i[1],g=i[4],y=i[7],C=i[2],A=i[5],B=i[8];return s[0]=a*p+l*m+c*C,s[3]=a*v+l*g+c*A,s[6]=a*E+l*y+c*B,s[1]=x*p+h*m+o*C,s[4]=x*v+h*g+o*A,s[7]=x*E+h*y+o*B,s[2]=u*p+f*m+d*C,s[5]=u*v+f*g+d*A,s[8]=u*E+f*y+d*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],c=e[6],x=e[7],h=e[8];return t*a*h-t*l*x-n*s*h+n*l*c+i*s*x-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],c=e[6],x=e[7],h=e[8],o=h*a-l*x,u=l*c-h*s,f=x*s-a*c,d=t*o+n*u+i*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/d;return e[0]=o*p,e[1]=(i*x-h*n)*p,e[2]=(l*n-i*a)*p,e[3]=u*p,e[4]=(h*t-i*c)*p,e[5]=(i*s-l*t)*p,e[6]=f*p,e[7]=(n*c-x*t)*p,e[8]=(a*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,l){let c=Math.cos(s),x=Math.sin(s);return this.set(n*c,n*x,-n*(c*a+x*l)+a+e,-i*x,i*c,-i*(-x*a+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Gs.makeScale(e,t)),this}rotate(e){return this.premultiply(Gs.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gs=new le;function Hx(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function H0(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var dt={enabled:!0,workingColorSpace:cc,spaces:{},convert:function(r,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Qs&&(r.r=Xt(r.r),r.g=Xt(r.g),r.b=Xt(r.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(r.applyMatrix3(this.spaces[e].toXYZ),r.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Qs&&(r.r=Qn(r.r),r.g=Qn(r.g),r.b=Qn(r.b))),r},fromWorkingColorSpace:function(r,e){return this.convert(r,this.workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ac?lc:this.spaces[r].transfer},getLuminanceCoefficients:function(r,e=this.workingColorSpace){return r.fromArray(this.spaces[e].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,e,t){return r.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function Xt(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Qn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var G0=[.64,.33,.3,.6,.15,.06],W0=[.2126,.7152,.0722],X0=[.3127,.329],q0=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Y0=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt.define({[cc]:{primaries:G0,whitePoint:X0,transfer:lc,toXYZ:q0,fromXYZ:Y0,luminanceCoefficients:W0,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:G0,whitePoint:X0,transfer:Qs,toXYZ:q0,fromXYZ:Y0,luminanceCoefficients:W0,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}});var Wn,to=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Wn===void 0&&(Wn=H0("canvas")),Wn.width=e.width,Wn.height=e.height;let n=Wn.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Wn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=H0("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Xt(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xt(t[n]/255)*255):t[n]=Xt(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gx=0,no=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=Dr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,l=i.length;a<l;a++)i[a].isDataTexture?s.push(Ws(i[a].image)):s.push(Ws(i[a]))}else s=Ws(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ws(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?to.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wx=0,Bi=class r extends _i{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=hr,i=hr,s=Lx,a=Ux,l=zx,c=Nx,x=r.DEFAULT_ANISOTROPY,h=ac){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=Dr(),this.name="",this.source=new no(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=x,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case I0:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case L0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case I0:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case L0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bi.DEFAULT_IMAGE=null;Bi.DEFAULT_MAPPING=oc;Bi.DEFAULT_ANISOTROPY=1;var Rt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,l){let c=n[i+0],x=n[i+1],h=n[i+2],o=n[i+3],u=s[a+0],f=s[a+1],d=s[a+2],p=s[a+3];if(l===0){e[t+0]=c,e[t+1]=x,e[t+2]=h,e[t+3]=o;return}if(l===1){e[t+0]=u,e[t+1]=f,e[t+2]=d,e[t+3]=p;return}if(o!==p||c!==u||x!==f||h!==d){let v=1-l,E=c*u+x*f+h*d+o*p,m=E>=0?1:-1,g=1-E*E;if(g>Number.EPSILON){let C=Math.sqrt(g),A=Math.atan2(C,E*m);v=Math.sin(v*A)/C,l=Math.sin(l*A)/C}let y=l*m;if(c=c*v+u*y,x=x*v+f*y,h=h*v+d*y,o=o*v+p*y,v===1-l){let C=1/Math.sqrt(c*c+x*x+h*h+o*o);c*=C,x*=C,h*=C,o*=C}}e[t]=c,e[t+1]=x,e[t+2]=h,e[t+3]=o}static multiplyQuaternionsFlat(e,t,n,i,s,a){let l=n[i],c=n[i+1],x=n[i+2],h=n[i+3],o=s[a],u=s[a+1],f=s[a+2],d=s[a+3];return e[t]=l*d+h*o+c*f-x*u,e[t+1]=c*d+h*u+x*o-l*f,e[t+2]=x*d+h*f+l*u-c*o,e[t+3]=h*d-l*o-c*u-x*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,l=Math.cos,c=Math.sin,x=l(n/2),h=l(i/2),o=l(s/2),u=c(n/2),f=c(i/2),d=c(s/2);switch(a){case"XYZ":this._x=u*h*o+x*f*d,this._y=x*f*o-u*h*d,this._z=x*h*d+u*f*o,this._w=x*h*o-u*f*d;break;case"YXZ":this._x=u*h*o+x*f*d,this._y=x*f*o-u*h*d,this._z=x*h*d-u*f*o,this._w=x*h*o+u*f*d;break;case"ZXY":this._x=u*h*o-x*f*d,this._y=x*f*o+u*h*d,this._z=x*h*d+u*f*o,this._w=x*h*o-u*f*d;break;case"ZYX":this._x=u*h*o-x*f*d,this._y=x*f*o+u*h*d,this._z=x*h*d-u*f*o,this._w=x*h*o+u*f*d;break;case"YZX":this._x=u*h*o+x*f*d,this._y=x*f*o+u*h*d,this._z=x*h*d-u*f*o,this._w=x*h*o-u*f*d;break;case"XZY":this._x=u*h*o-x*f*d,this._y=x*f*o-u*h*d,this._z=x*h*d+u*f*o,this._w=x*h*o+u*f*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],l=t[5],c=t[9],x=t[2],h=t[6],o=t[10],u=n+l+o;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-x)*f,this._z=(a-i)*f}else if(n>l&&n>o){let f=2*Math.sqrt(1+n-l-o);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+x)/f}else if(l>o){let f=2*Math.sqrt(1+l-n-o);this._w=(s-x)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+o-n-l);this._w=(a-i)/f,this._x=(s+x)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,l=t._x,c=t._y,x=t._z,h=t._w;return this._x=n*h+a*l+i*x-s*c,this._y=i*h+a*c+s*l-n*x,this._z=s*h+a*x+n*c-i*l,this._w=a*h-n*l-i*c-s*x,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,a=this._w,l=a*e._w+n*e._x+i*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-l*l;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let x=Math.sqrt(c),h=Math.atan2(x,l),o=Math.sin((1-t)*h)/x,u=Math.sin(t*h)/x;return this._w=a*o+this._w*u,this._x=n*o+this._x*u,this._y=i*o+this._y*u,this._z=s*o+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Z0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Z0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,l=e.z,c=e.w,x=2*(a*i-l*n),h=2*(l*t-s*i),o=2*(s*n-a*t);return this.x=t+c*x+a*o-l*h,this.y=n+c*h+l*x-s*o,this.z=i+c*o+s*h-a*x,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,l=t.y,c=t.z;return this.x=i*c-s*l,this.y=s*a-n*c,this.z=n*l-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xs.copy(this).projectOnVector(e),this.sub(Xs)}reflect(e){return this.sub(Xs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xs=new k,Z0=new Rt,qt=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Mt):Mt.fromBufferAttribute(s,a),Mt.applyMatrix4(e.matrixWorld),this.expandByPoint(Mt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mt),Mt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vi),fr.subVectors(this.max,vi),Xn.subVectors(e.a,vi),qn.subVectors(e.b,vi),Yn.subVectors(e.c,vi),tn.subVectors(qn,Xn),nn.subVectors(Yn,qn),An.subVectors(Xn,Yn);let t=[0,-tn.z,tn.y,0,-nn.z,nn.y,0,-An.z,An.y,tn.z,0,-tn.x,nn.z,0,-nn.x,An.z,0,-An.x,-tn.y,tn.x,0,-nn.y,nn.x,0,-An.y,An.x,0];return!qs(t,Xn,qn,Yn,fr)||(t=[1,0,0,0,1,0,0,0,1],!qs(t,Xn,qn,Yn,fr))?!1:(dr.crossVectors(tn,nn),t=[dr.x,dr.y,dr.z],qs(t,Xn,qn,Yn,fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Gt=[new k,new k,new k,new k,new k,new k,new k,new k],Mt=new k,ur=new qt,Xn=new k,qn=new k,Yn=new k,tn=new k,nn=new k,An=new k,vi=new k,fr=new k,dr=new k,_n=new k;function qs(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){_n.fromArray(r,s);let l=i.x*Math.abs(_n.x)+i.y*Math.abs(_n.y)+i.z*Math.abs(_n.z),c=e.dot(_n),x=t.dot(_n),h=n.dot(_n);if(Math.max(-Math.max(c,x,h),Math.min(c,x,h))>l)return!1}return!0}var Xx=new qt,yi=new k,Ys=new k,ln=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xx.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yi.subVectors(e,this.center);let t=yi.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(yi,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ys.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yi.copy(e.center).add(Ys)),this.expandByPoint(yi.copy(e.center).sub(Ys))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}};var we=class r{constructor(e,t,n,i,s,a,l,c,x,h,o,u,f,d,p,v){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,l,c,x,h,o,u,f,d,p,v)}set(e,t,n,i,s,a,l,c,x,h,o,u,f,d,p,v){let E=this.elements;return E[0]=e,E[4]=t,E[8]=n,E[12]=i,E[1]=s,E[5]=a,E[9]=l,E[13]=c,E[2]=x,E[6]=h,E[10]=o,E[14]=u,E[3]=f,E[7]=d,E[11]=p,E[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Zn.setFromMatrixColumn(e,0).length(),s=1/Zn.setFromMatrixColumn(e,1).length(),a=1/Zn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(i),x=Math.sin(i),h=Math.cos(s),o=Math.sin(s);if(e.order==="XYZ"){let u=a*h,f=a*o,d=l*h,p=l*o;t[0]=c*h,t[4]=-c*o,t[8]=x,t[1]=f+d*x,t[5]=u-p*x,t[9]=-l*c,t[2]=p-u*x,t[6]=d+f*x,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*o,d=x*h,p=x*o;t[0]=u+p*l,t[4]=d*l-f,t[8]=a*x,t[1]=a*o,t[5]=a*h,t[9]=-l,t[2]=f*l-d,t[6]=p+u*l,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*o,d=x*h,p=x*o;t[0]=u-p*l,t[4]=-a*o,t[8]=d+f*l,t[1]=f+d*l,t[5]=a*h,t[9]=p-u*l,t[2]=-a*x,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*o,d=l*h,p=l*o;t[0]=c*h,t[4]=d*x-f,t[8]=u*x+p,t[1]=c*o,t[5]=p*x+u,t[9]=f*x-d,t[2]=-x,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*x,d=l*c,p=l*x;t[0]=c*h,t[4]=p-u*o,t[8]=d*o+f,t[1]=o,t[5]=a*h,t[9]=-l*h,t[2]=-x*h,t[6]=f*o+d,t[10]=u-p*o}else if(e.order==="XZY"){let u=a*c,f=a*x,d=l*c,p=l*x;t[0]=c*h,t[4]=-o,t[8]=x*h,t[1]=u*o+p,t[5]=a*h,t[9]=f*o-d,t[2]=d*o-f,t[6]=l*h,t[10]=p*o+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qx,e,Yx)}lookAt(e,t,n){let i=this.elements;return ot.subVectors(e,t),ot.lengthSq()===0&&(ot.z=1),ot.normalize(),rn.crossVectors(n,ot),rn.lengthSq()===0&&(Math.abs(n.z)===1?ot.x+=1e-4:ot.z+=1e-4,ot.normalize(),rn.crossVectors(n,ot)),rn.normalize(),pr.crossVectors(ot,rn),i[0]=rn.x,i[4]=pr.x,i[8]=ot.x,i[1]=rn.y,i[5]=pr.y,i[9]=ot.y,i[2]=rn.z,i[6]=pr.z,i[10]=ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],l=n[4],c=n[8],x=n[12],h=n[1],o=n[5],u=n[9],f=n[13],d=n[2],p=n[6],v=n[10],E=n[14],m=n[3],g=n[7],y=n[11],C=n[15],A=i[0],B=i[4],_=i[8],b=i[12],M=i[1],S=i[5],w=i[9],P=i[13],O=i[2],R=i[6],W=i[10],Q=i[14],ne=i[3],L=i[7],re=i[11],te=i[15];return s[0]=a*A+l*M+c*O+x*ne,s[4]=a*B+l*S+c*R+x*L,s[8]=a*_+l*w+c*W+x*re,s[12]=a*b+l*P+c*Q+x*te,s[1]=h*A+o*M+u*O+f*ne,s[5]=h*B+o*S+u*R+f*L,s[9]=h*_+o*w+u*W+f*re,s[13]=h*b+o*P+u*Q+f*te,s[2]=d*A+p*M+v*O+E*ne,s[6]=d*B+p*S+v*R+E*L,s[10]=d*_+p*w+v*W+E*re,s[14]=d*b+p*P+v*Q+E*te,s[3]=m*A+g*M+y*O+C*ne,s[7]=m*B+g*S+y*R+C*L,s[11]=m*_+g*w+y*W+C*re,s[15]=m*b+g*P+y*Q+C*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],l=e[5],c=e[9],x=e[13],h=e[2],o=e[6],u=e[10],f=e[14],d=e[3],p=e[7],v=e[11],E=e[15];return d*(+s*c*o-i*x*o-s*l*u+n*x*u+i*l*f-n*c*f)+p*(+t*c*f-t*x*u+s*a*u-i*a*f+i*x*h-s*c*h)+v*(+t*x*o-t*l*f-s*a*o+n*a*f+s*l*h-n*x*h)+E*(-i*l*h-t*c*o+t*l*u+i*a*o-n*a*u+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],l=e[5],c=e[6],x=e[7],h=e[8],o=e[9],u=e[10],f=e[11],d=e[12],p=e[13],v=e[14],E=e[15],m=o*v*x-p*u*x+p*c*f-l*v*f-o*c*E+l*u*E,g=d*u*x-h*v*x-d*c*f+a*v*f+h*c*E-a*u*E,y=h*p*x-d*o*x+d*l*f-a*p*f-h*l*E+a*o*E,C=d*o*c-h*p*c-d*l*u+a*p*u+h*l*v-a*o*v,A=t*m+n*g+i*y+s*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/A;return e[0]=m*B,e[1]=(p*u*s-o*v*s-p*i*f+n*v*f+o*i*E-n*u*E)*B,e[2]=(l*v*s-p*c*s+p*i*x-n*v*x-l*i*E+n*c*E)*B,e[3]=(o*c*s-l*u*s-o*i*x+n*u*x+l*i*f-n*c*f)*B,e[4]=g*B,e[5]=(h*v*s-d*u*s+d*i*f-t*v*f-h*i*E+t*u*E)*B,e[6]=(d*c*s-a*v*s-d*i*x+t*v*x+a*i*E-t*c*E)*B,e[7]=(a*u*s-h*c*s+h*i*x-t*u*x-a*i*f+t*c*f)*B,e[8]=y*B,e[9]=(d*o*s-h*p*s-d*n*f+t*p*f+h*n*E-t*o*E)*B,e[10]=(a*p*s-d*l*s+d*n*x-t*p*x-a*n*E+t*l*E)*B,e[11]=(h*l*s-a*o*s-h*n*x+t*o*x+a*n*f-t*l*f)*B,e[12]=C*B,e[13]=(h*p*i-d*o*i+d*n*u-t*p*u-h*n*v+t*o*v)*B,e[14]=(d*l*i-a*p*i-d*n*c+t*p*c+a*n*v-t*l*v)*B,e[15]=(a*o*i-h*l*i+h*n*c-t*o*c-a*n*u+t*l*u)*B,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,l=e.y,c=e.z,x=s*a,h=s*l;return this.set(x*a+n,x*l-i*c,x*c+i*l,0,x*l+i*c,h*l+n,h*c-i*a,0,x*c-i*l,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,l=t._z,c=t._w,x=s+s,h=a+a,o=l+l,u=s*x,f=s*h,d=s*o,p=a*h,v=a*o,E=l*o,m=c*x,g=c*h,y=c*o,C=n.x,A=n.y,B=n.z;return i[0]=(1-(p+E))*C,i[1]=(f+y)*C,i[2]=(d-g)*C,i[3]=0,i[4]=(f-y)*A,i[5]=(1-(u+E))*A,i[6]=(v+m)*A,i[7]=0,i[8]=(d+g)*B,i[9]=(v-m)*B,i[10]=(1-(u+p))*B,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Zn.set(i[0],i[1],i[2]).length(),a=Zn.set(i[4],i[5],i[6]).length(),l=Zn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],St.copy(this);let x=1/s,h=1/a,o=1/l;return St.elements[0]*=x,St.elements[1]*=x,St.elements[2]*=x,St.elements[4]*=h,St.elements[5]*=h,St.elements[6]*=h,St.elements[8]*=o,St.elements[9]*=o,St.elements[10]*=o,t.setFromRotationMatrix(St),n.x=s,n.y=a,n.z=l,this}makePerspective(e,t,n,i,s,a,l=Mn){let c=this.elements,x=2*s/(t-e),h=2*s/(n-i),o=(t+e)/(t-e),u=(n+i)/(n-i),f,d;if(l===Mn)f=-(a+s)/(a-s),d=-2*a*s/(a-s);else if(l===eo)f=-a/(a-s),d=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=x,c[4]=0,c[8]=o,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,l=Mn){let c=this.elements,x=1/(t-e),h=1/(n-i),o=1/(a-s),u=(t+e)*x,f=(n+i)*h,d,p;if(l===Mn)d=(a+s)*o,p=-2*o;else if(l===eo)d=s*o,p=-1*o;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*x,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=p,c[14]=-d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zn=new k,St=new we,qx=new k(0,0,0),Yx=new k(1,1,1),rn=new k,pr=new k,ot=new k,j0=new we,J0=new Rt,ei=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],l=i[8],c=i[1],x=i[5],h=i[9],o=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,x),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(c,x)):(this._y=Math.atan2(-o,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-o,f),this._z=Math.atan2(-a,x)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,x));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,x),this._y=Math.atan2(-o,s)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,x),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return j0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(j0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return J0.setFromEuler(this),this.setFromQuaternion(J0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zx=0,K0=new k,jn=new Rt,Wt=new we,mr=new k,Ci=new k,jx=new k,Jx=new Rt,$0=new k(1,0,0),Q0=new k(0,1,0),ec=new k(0,0,1),tc={type:"added"},Kx={type:"removed"},Jn={type:"childadded",child:null},Zs={type:"childremoved",child:null},xn=class r extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new k,t=new ei,n=new Rt,i=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new we},normalMatrix:{value:new le}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jn.setFromAxisAngle(e,t),this.quaternion.multiply(jn),this}rotateOnWorldAxis(e,t){return jn.setFromAxisAngle(e,t),this.quaternion.premultiply(jn),this}rotateX(e){return this.rotateOnAxis($0,e)}rotateY(e){return this.rotateOnAxis(Q0,e)}rotateZ(e){return this.rotateOnAxis(ec,e)}translateOnAxis(e,t){return K0.copy(e).applyQuaternion(this.quaternion),this.position.add(K0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($0,e)}translateY(e){return this.translateOnAxis(Q0,e)}translateZ(e){return this.translateOnAxis(ec,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mr.copy(e):mr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ci.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wt.lookAt(Ci,mr,this.up):Wt.lookAt(mr,Ci,this.up),this.quaternion.setFromRotationMatrix(Wt),i&&(Wt.extractRotation(i.matrixWorld),jn.setFromRotationMatrix(Wt),this.quaternion.premultiply(jn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tc),Jn.child=e,this.dispatchEvent(Jn),Jn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kx),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tc),Jn.child=e,this.dispatchEvent(Jn),Jn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,e,jx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ci,Jx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let x=0,h=c.length;x<h;x++){let o=c[x];s(e.shapes,o)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,x=this.material.length;c<x;c++)l.push(s(e.materials,this.material[c]));i.material=l}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];i.animations.push(s(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),x=a(e.textures),h=a(e.images),o=a(e.shapes),u=a(e.skeletons),f=a(e.animations),d=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),x.length>0&&(n.textures=x),h.length>0&&(n.images=h),o.length>0&&(n.shapes=o),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(l){let c=[];for(let x in l){let h=l[x];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};xn.DEFAULT_UP=new k(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sn={h:0,s:0,l:0},gr={h:0,s:0,l:0};function js(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=Vx(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=js(a,s,e+1/3),this.g=js(a,s,e),this.b=js(a,s,e-1/3)}return dt.toWorkingColorSpace(this,i),this}setStyle(e,t=Dt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],l=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=xc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xt(e.r),this.g=Xt(e.g),this.b=Xt(e.b),this}copyLinearToSRGB(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return dt.fromWorkingColorSpace(ze.copy(this),e),Math.round(nt(ze.r*255,0,255))*65536+Math.round(nt(ze.g*255,0,255))*256+Math.round(nt(ze.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(ze.copy(this),t);let n=ze.r,i=ze.g,s=ze.b,a=Math.max(n,i,s),l=Math.min(n,i,s),c,x,h=(l+a)/2;if(l===a)c=0,x=0;else{let o=a-l;switch(x=h<=.5?o/(a+l):o/(2-a-l),a){case n:c=(i-s)/o+(i<s?6:0);break;case i:c=(s-n)/o+2;break;case s:c=(n-i)/o+4;break}c/=6}return e.h=c,e.s=x,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(ze.copy(this),t),e.r=ze.r,e.g=ze.g,e.b=ze.b,e}getStyle(e=Dt){dt.fromWorkingColorSpace(ze.copy(this),e);let t=ze.r,n=ze.g,i=ze.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(sn),this.setHSL(sn.h+e,sn.s+t,sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(sn),e.getHSL(gr);let n=Hs(sn.h,gr.h,t),i=Hs(sn.s,gr.s,t),s=Hs(sn.l,gr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Le;Le.NAMES=xc;var Se=new k,Er=new Ue,cn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=z0,this.updateRanges=[],this.gpuType=Ox,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Er.fromBufferAttribute(this,t),Er.applyMatrix3(e),this.setXY(t,Er.x,Er.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Se.fromBufferAttribute(this,t),Se.applyMatrix3(e),this.setXYZ(t,Se.x,Se.y,Se.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Se.fromBufferAttribute(this,t),Se.applyMatrix4(e),this.setXYZ(t,Se.x,Se.y,Se.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Se.fromBufferAttribute(this,t),Se.applyNormalMatrix(e),this.setXYZ(t,Se.x,Se.y,Se.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Se.fromBufferAttribute(this,t),Se.transformDirection(e),this.setXYZ(t,Se.x,Se.y,Se.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ei(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),n=et(n,this.array),i=et(i,this.array),s=et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==z0&&(e.usage=this.usage),e}};var ro=class extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var so=class extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var be=class extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},$x=0,ft=new we,Js=new xn,Kn=new k,at=new qt,Ai=new qt,Re=new k,Ft=class r extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hx(e)?so:ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new le().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ft.makeRotationFromQuaternion(e),this.applyMatrix4(ft),this}rotateX(e){return ft.makeRotationX(e),this.applyMatrix4(ft),this}rotateY(e){return ft.makeRotationY(e),this.applyMatrix4(ft),this}rotateZ(e){return ft.makeRotationZ(e),this.applyMatrix4(ft),this}translate(e,t,n){return ft.makeTranslation(e,t,n),this.applyMatrix4(ft),this}scale(e,t,n){return ft.makeScale(e,t,n),this.applyMatrix4(ft),this}lookAt(e){return Js.lookAt(e),Js.updateMatrix(),this.applyMatrix4(Js.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kn).negate(),this.translate(Kn.x,Kn.y,Kn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{for(let n=0,i=t.count;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];at.setFromBufferAttribute(s),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,at.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,at.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(at.min),this.boundingBox.expandByPoint(at.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(at.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let l=t[s];Ai.setFromBufferAttribute(l),this.morphTargetsRelative?(Re.addVectors(at.min,Ai.min),at.expandByPoint(Re),Re.addVectors(at.max,Ai.max),at.expandByPoint(Re)):(at.expandByPoint(Ai.min),at.expandByPoint(Ai.max))}at.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)Re.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Re));if(t)for(let s=0,a=t.length;s<a;s++){let l=t[s],c=this.morphTargetsRelative;for(let x=0,h=l.count;x<h;x++)Re.fromBufferAttribute(l,x),c&&(Kn.fromBufferAttribute(e,x),Re.add(Kn)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),l=[],c=[];for(let _=0;_<n.count;_++)l[_]=new k,c[_]=new k;let x=new k,h=new k,o=new k,u=new Ue,f=new Ue,d=new Ue,p=new k,v=new k;function E(_,b,M){x.fromBufferAttribute(n,_),h.fromBufferAttribute(n,b),o.fromBufferAttribute(n,M),u.fromBufferAttribute(s,_),f.fromBufferAttribute(s,b),d.fromBufferAttribute(s,M),h.sub(x),o.sub(x),f.sub(u),d.sub(u);let S=1/(f.x*d.y-d.x*f.y);isFinite(S)&&(p.copy(h).multiplyScalar(d.y).addScaledVector(o,-f.y).multiplyScalar(S),v.copy(o).multiplyScalar(f.x).addScaledVector(h,-d.x).multiplyScalar(S),l[_].add(p),l[b].add(p),l[M].add(p),c[_].add(v),c[b].add(v),c[M].add(v))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let _=0,b=m.length;_<b;++_){let M=m[_],S=M.start,w=M.count;for(let P=S,O=S+w;P<O;P+=3)E(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let g=new k,y=new k,C=new k,A=new k;function B(_){C.fromBufferAttribute(i,_),A.copy(C);let b=l[_];g.copy(b),g.sub(C.multiplyScalar(C.dot(b))).normalize(),y.crossVectors(A,b);let S=y.dot(c[_])<0?-1:1;a.setXYZW(_,g.x,g.y,g.z,S)}for(let _=0,b=m.length;_<b;++_){let M=m[_],S=M.start,w=M.count;for(let P=S,O=S+w;P<O;P+=3)B(e.getX(P+0)),B(e.getX(P+1)),B(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new k,s=new k,a=new k,l=new k,c=new k,x=new k,h=new k,o=new k;if(e)for(let u=0,f=e.count;u<f;u+=3){let d=e.getX(u+0),p=e.getX(u+1),v=e.getX(u+2);i.fromBufferAttribute(t,d),s.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),h.subVectors(a,s),o.subVectors(i,s),h.cross(o),l.fromBufferAttribute(n,d),c.fromBufferAttribute(n,p),x.fromBufferAttribute(n,v),l.add(h),c.add(h),x.add(h),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z),n.setXYZ(v,x.x,x.y,x.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),o.subVectors(i,s),h.cross(o),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Re.fromBufferAttribute(e,t),Re.normalize(),e.setXYZ(t,Re.x,Re.y,Re.z)}toNonIndexed(){function e(l,c){let x=l.array,h=l.itemSize,o=l.normalized,u=new x.constructor(c.length*h),f=0,d=0;for(let p=0,v=c.length;p<v;p++){l.isInterleavedBufferAttribute?f=c[p]*l.data.stride+l.offset:f=c[p]*h;for(let E=0;E<h;E++)u[d++]=x[f++]}return new cn(u,h,o)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let l in i){let c=i[l],x=e(c,n);t.setAttribute(l,x)}let s=this.morphAttributes;for(let l in s){let c=[],x=s[l];for(let h=0,o=x.length;h<o;h++){let u=x[h],f=e(u,n);c.push(f)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let x=a[l];t.addGroup(x.start,x.count,x.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let x in c)c[x]!==void 0&&(e[x]=c[x]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let x=n[c];e.data.attributes[c]=x.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let x=this.morphAttributes[c],h=[];for(let o=0,u=x.length;o<u;o++){let f=x[o];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let x in i){let h=i[x];this.setAttribute(x,h.clone(t))}let s=e.morphAttributes;for(let x in s){let h=[],o=s[x];for(let u=0,f=o.length;u<f;u++)h.push(o[u].clone(t));this.morphAttributes[x]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let x=0,h=a.length;x<h;x++){let o=a[x];this.addGroup(o.start,o.count,o.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ti=class r extends Ft{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let l=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],x=[],h=[],o=[],u=0,f=0;d("z","y","x",-1,-1,n,t,e,a,s,0),d("z","y","x",1,-1,n,t,-e,a,s,1),d("x","z","y",1,1,e,n,t,i,a,2),d("x","z","y",1,-1,e,n,-t,i,a,3),d("x","y","z",1,-1,e,t,n,i,s,4),d("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new be(x,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(o,2));function d(p,v,E,m,g,y,C,A,B,_,b){let M=y/B,S=C/_,w=y/2,P=C/2,O=A/2,R=B+1,W=_+1,Q=0,ne=0,L=new k;for(let re=0;re<W;re++){let te=re*S-P;for(let Y=0;Y<R;Y++){let pe=Y*M-w;L[p]=pe*m,L[v]=te*g,L[E]=O,x.push(L.x,L.y,L.z),L[p]=0,L[v]=0,L[E]=A>0?1:-1,h.push(L.x,L.y,L.z),o.push(Y/B),o.push(1-re/_),Q+=1}}for(let re=0;re<_;re++)for(let te=0;te<B;te++){let Y=u+te+R*re,pe=u+te+R*(re+1),xe=u+(te+1)+R*(re+1),V=u+(te+1)+R*re;c.push(Y,pe,V),c.push(pe,xe,V),ne+=6}l.addGroup(f,ne,b),f+=ne,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qx(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function tt(r){let e={};for(let t=0;t<r.length;t++){let n=Qx(r[t]);for(let i in n)e[i]=n[i]}return e}var oo=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Mn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},on=new k,nc=new Ue,ic=new Ue,Ar=class extends oo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=V0*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return V0*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){on.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(on.x,on.y).multiplyScalar(-e/on.z),on.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(on.x,on.y).multiplyScalar(-e/on.z)}getViewSize(e,t){return this.getViewBounds(e,nc,ic),t.subVectors(ic,nc)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,x=a.fullHeight;s+=a.offsetX*i/c,t-=a.offsetY*n/x,i*=a.width/c,n*=a.height/x}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ks=new k,eh=new k,th=new le,an=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ks.subVectors(n,t).cross(eh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ks),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||th.getNormalMatrix(e),i=this.coplanarPoint(Ks).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Bn=new ln,vr=new k,_r=class{constructor(e=new an,t=new an,n=new an,i=new an,s=new an,a=new an){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(s),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn){let n=this.planes,i=e.elements,s=i[0],a=i[1],l=i[2],c=i[3],x=i[4],h=i[5],o=i[6],u=i[7],f=i[8],d=i[9],p=i[10],v=i[11],E=i[12],m=i[13],g=i[14],y=i[15];if(n[0].setComponents(c-s,u-x,v-f,y-E).normalize(),n[1].setComponents(c+s,u+x,v+f,y+E).normalize(),n[2].setComponents(c+a,u+h,v+d,y+m).normalize(),n[3].setComponents(c-a,u-h,v-d,y-m).normalize(),n[4].setComponents(c-l,u-o,v-p,y-g).normalize(),t===Mn)n[5].setComponents(c+l,u+o,v+p,y+g).normalize();else if(t===eo)n[5].setComponents(l,o,p,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(e){return Bn.center.set(0,0,0),Bn.radius=.7071067811865476,Bn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(vr.x=i.normal.x>0?e.max.x:e.min.x,vr.y=i.normal.y>0?e.max.y:e.min.y,vr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(vr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Br=class r extends Ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,l=Math.floor(n),c=Math.floor(i),x=l+1,h=c+1,o=e/l,u=t/c,f=[],d=[],p=[],v=[];for(let E=0;E<h;E++){let m=E*u-a;for(let g=0;g<x;g++){let y=g*o-s;d.push(y,-m,0),p.push(0,0,1),v.push(g/l),v.push(1-E/c)}}for(let E=0;E<c;E++)for(let m=0;m<l;m++){let g=m+x*E,y=m+x*(E+1),C=m+1+x*(E+1),A=m+1+x*E;f.push(g,y,A),f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(p,3)),this.setAttribute("uv",new be(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},nh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ih=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ah=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ch=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,lh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,hh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dh=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ph=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,mh=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Eh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ch=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ah=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_h=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bh=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Mh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Sh=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Dh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Th=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ph="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ih=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lh=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Uh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Oh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gh=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qh=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yh=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Zh=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,jh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jh=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$h=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qh=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,eu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tu=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,nu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,iu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ru=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,su=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ou=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,au=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hu=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,du=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gu=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Eu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,yu=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Au=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_u=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bu=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Su=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Du=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Tu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ru=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ku=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uu=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Nu=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ou=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,zu=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Vu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hu=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Gu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wu=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Xu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zu=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ju=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ju=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ku=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ef=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,af=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,lf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,xf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,hf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ff=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,df=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,gf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ef=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Af=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_f=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Sf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Df=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ff=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Tf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,If=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,de={alphahash_fragment:nh,alphahash_pars_fragment:ih,alphamap_fragment:rh,alphamap_pars_fragment:sh,alphatest_fragment:oh,alphatest_pars_fragment:ah,aomap_fragment:ch,aomap_pars_fragment:lh,batching_pars_vertex:xh,batching_vertex:hh,begin_vertex:uh,beginnormal_vertex:fh,bsdfs:dh,iridescence_fragment:ph,bumpmap_pars_fragment:mh,clipping_planes_fragment:gh,clipping_planes_pars_fragment:Eh,clipping_planes_pars_vertex:vh,clipping_planes_vertex:yh,color_fragment:Ch,color_pars_fragment:Ah,color_pars_vertex:_h,color_vertex:Bh,common:bh,cube_uv_reflection_fragment:Mh,defaultnormal_vertex:Sh,displacementmap_pars_vertex:Dh,displacementmap_vertex:Fh,emissivemap_fragment:wh,emissivemap_pars_fragment:Th,colorspace_fragment:Ph,colorspace_pars_fragment:Rh,envmap_fragment:kh,envmap_common_pars_fragment:Ih,envmap_pars_fragment:Lh,envmap_pars_vertex:Uh,envmap_physical_pars_fragment:Zh,envmap_vertex:Nh,fog_vertex:Oh,fog_pars_vertex:zh,fog_fragment:Vh,fog_pars_fragment:Hh,gradientmap_pars_fragment:Gh,lightmap_pars_fragment:Wh,lights_lambert_fragment:Xh,lights_lambert_pars_fragment:qh,lights_pars_begin:Yh,lights_toon_fragment:jh,lights_toon_pars_fragment:Jh,lights_phong_fragment:Kh,lights_phong_pars_fragment:$h,lights_physical_fragment:Qh,lights_physical_pars_fragment:eu,lights_fragment_begin:tu,lights_fragment_maps:nu,lights_fragment_end:iu,logdepthbuf_fragment:ru,logdepthbuf_pars_fragment:su,logdepthbuf_pars_vertex:ou,logdepthbuf_vertex:au,map_fragment:cu,map_pars_fragment:lu,map_particle_fragment:xu,map_particle_pars_fragment:hu,metalnessmap_fragment:uu,metalnessmap_pars_fragment:fu,morphinstance_vertex:du,morphcolor_vertex:pu,morphnormal_vertex:mu,morphtarget_pars_vertex:gu,morphtarget_vertex:Eu,normal_fragment_begin:vu,normal_fragment_maps:yu,normal_pars_fragment:Cu,normal_pars_vertex:Au,normal_vertex:_u,normalmap_pars_fragment:Bu,clearcoat_normal_fragment_begin:bu,clearcoat_normal_fragment_maps:Mu,clearcoat_pars_fragment:Su,iridescence_pars_fragment:Du,opaque_fragment:Fu,packing:wu,premultiplied_alpha_fragment:Tu,project_vertex:Pu,dithering_fragment:Ru,dithering_pars_fragment:ku,roughnessmap_fragment:Iu,roughnessmap_pars_fragment:Lu,shadowmap_pars_fragment:Uu,shadowmap_pars_vertex:Nu,shadowmap_vertex:Ou,shadowmask_pars_fragment:zu,skinbase_vertex:Vu,skinning_pars_vertex:Hu,skinning_vertex:Gu,skinnormal_vertex:Wu,specularmap_fragment:Xu,specularmap_pars_fragment:qu,tonemapping_fragment:Yu,tonemapping_pars_fragment:Zu,transmission_fragment:ju,transmission_pars_fragment:Ju,uv_pars_fragment:Ku,uv_pars_vertex:$u,uv_vertex:Qu,worldpos_vertex:ef,background_vert:tf,background_frag:nf,backgroundCube_vert:rf,backgroundCube_frag:sf,cube_vert:of,cube_frag:af,depth_vert:cf,depth_frag:lf,distanceRGBA_vert:xf,distanceRGBA_frag:hf,equirect_vert:uf,equirect_frag:ff,linedashed_vert:df,linedashed_frag:pf,meshbasic_vert:mf,meshbasic_frag:gf,meshlambert_vert:Ef,meshlambert_frag:vf,meshmatcap_vert:yf,meshmatcap_frag:Cf,meshnormal_vert:Af,meshnormal_frag:_f,meshphong_vert:Bf,meshphong_frag:bf,meshphysical_vert:Mf,meshphysical_frag:Sf,meshtoon_vert:Df,meshtoon_frag:Ff,points_vert:wf,points_frag:Tf,shadow_vert:Pf,shadow_frag:Rf,sprite_vert:kf,sprite_frag:If},Z={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},rc={basic:{uniforms:tt([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:tt([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Le(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:tt([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:tt([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:tt([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new Le(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:tt([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:tt([Z.points,Z.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:tt([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:tt([Z.common,Z.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:tt([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:tt([Z.sprite,Z.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:tt([Z.common,Z.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:tt([Z.lights,Z.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};rc.physical={uniforms:tt([rc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var bn=(1+Math.sqrt(5))/2,$n=1/bn,Vp=[new k(-bn,$n,0),new k(bn,$n,0),new k(-$n,0,bn),new k($n,0,bn),new k(0,bn,-$n),new k(0,bn,$n),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];var Hp=new Float32Array(16),Gp=new Float32Array(9),Wp=new Float32Array(4);var Xp={[S0]:D0,[F0]:R0,[T0]:k0,[w0]:P0,[D0]:S0,[R0]:F0,[k0]:T0,[P0]:w0};var bi=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Mi=class r extends Ft{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:c};let x=this;i=Math.floor(i),s=Math.floor(s);let h=[],o=[],u=[],f=[],d=0,p=[],v=n/2,E=0;m(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(f,2));function m(){let y=new k,C=new k,A=0,B=(t-e)/n;for(let _=0;_<=s;_++){let b=[],M=_/s,S=M*(t-e)+e;for(let w=0;w<=i;w++){let P=w/i,O=P*c+l,R=Math.sin(O),W=Math.cos(O);C.x=S*R,C.y=-M*n+v,C.z=S*W,o.push(C.x,C.y,C.z),y.set(R,B,W).normalize(),u.push(y.x,y.y,y.z),f.push(P,1-M),b.push(d++)}p.push(b)}for(let _=0;_<i;_++)for(let b=0;b<s;b++){let M=p[b][_],S=p[b+1][_],w=p[b+1][_+1],P=p[b][_+1];(e>0||b!==0)&&(h.push(M,S,P),A+=3),(t>0||b!==s-1)&&(h.push(S,w,P),A+=3)}x.addGroup(E,A,0),E+=A}function g(y){let C=d,A=new Ue,B=new k,_=0,b=y===!0?e:t,M=y===!0?1:-1;for(let w=1;w<=i;w++)o.push(0,v*M,0),u.push(0,M,0),f.push(.5,.5),d++;let S=d;for(let w=0;w<=i;w++){let O=w/i*c+l,R=Math.cos(O),W=Math.sin(O);B.x=b*W,B.y=v*M,B.z=b*R,o.push(B.x,B.y,B.z),u.push(0,M,0),A.x=R*.5+.5,A.y=W*.5*M+.5,f.push(A.x,A.y),d++}for(let w=0;w<i;w++){let P=C+w,O=S+w;y===!0?h.push(O,O+1,P):h.push(O+1,O,P),_+=3}x.addGroup(E,_,y===!0?1:2),E+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var br=class r extends Ft{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),x=0,h=[],o=new k,u=new k,f=[],d=[],p=[],v=[];for(let E=0;E<=n;E++){let m=[],g=E/n,y=0;E===0&&a===0?y=.5/t:E===n&&c===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){let A=C/t;o.x=-e*Math.cos(i+A*s)*Math.sin(a+g*l),o.y=e*Math.cos(a+g*l),o.z=e*Math.sin(i+A*s)*Math.sin(a+g*l),d.push(o.x,o.y,o.z),u.copy(o).normalize(),p.push(u.x,u.y,u.z),v.push(A+y,1-g),m.push(x++)}h.push(m)}for(let E=0;E<n;E++)for(let m=0;m<t;m++){let g=h[E][m+1],y=h[E][m],C=h[E+1][m],A=h[E+1][m+1];(E!==0||a>0)&&f.push(g,y,A),(E!==n-1||c<Math.PI)&&f.push(y,C,A)}this.setIndex(f),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(p,3)),this.setAttribute("uv",new be(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mr=class r extends Ft{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],x=[],h=new k,o=new k,u=new k;for(let f=0;f<=n;f++)for(let d=0;d<=i;d++){let p=d/i*s,v=f/n*Math.PI*2;o.x=(e+t*Math.cos(v))*Math.cos(p),o.y=(e+t*Math.cos(v))*Math.sin(p),o.z=t*Math.sin(v),l.push(o.x,o.y,o.z),h.x=e*Math.cos(p),h.y=e*Math.sin(p),u.subVectors(o,h).normalize(),c.push(u.x,u.y,u.z),x.push(d/i),x.push(f/n)}for(let f=1;f<=n;f++)for(let d=1;d<=i;d++){let p=(i+1)*f+d-1,v=(i+1)*(f-1)+d-1,E=(i+1)*(f-1)+d,m=(i+1)*f+d;a.push(p,v,m),a.push(v,E,m)}this.setIndex(a),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};function yr(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Lf(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var ni=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=s)){let l=t[1];e<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ao=class extends ni{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:U0,endingEnd:U0}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,l=i[s],c=i[a];if(l===void 0)switch(this.getSettings_().endingStart){case N0:s=e,l=2*t-n;break;case O0:s=i.length-2,l=t+i[s]-i[s+1];break;default:s=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case N0:a=e,c=2*n-t;break;case O0:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let x=(n-t)*.5,h=this.valueSize;this._weightPrev=x/(t-l),this._weightNext=x/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,x=c-l,h=this._offsetPrev,o=this._offsetNext,u=this._weightPrev,f=this._weightNext,d=(n-t)/(i-t),p=d*d,v=p*d,E=-u*v+2*u*p-u*d,m=(1+u)*v+(-1.5-2*u)*p+(-.5+u)*d+1,g=(-1-f)*v+(1.5+f)*p+.5*d,y=f*v-f*p;for(let C=0;C!==l;++C)s[C]=E*a[h+C]+m*a[x+C]+g*a[c+C]+y*a[o+C];return s}},co=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,x=c-l,h=(n-t)/(i-t),o=1-h;for(let u=0;u!==l;++u)s[u]=a[x+u]*o+a[c+u]*h;return s}},lo=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},wt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=yr(t,this.TimeBufferType),this.values=yr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yr(e.times,Array),values:yr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ao(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cr:t=this.InterpolantFactoryMethodDiscrete;break;case $s:t=this.InterpolantFactoryMethodLinear;break;case zs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return $s;case this.InterpolantFactoryMethodSmooth:return zs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==s;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(i!==void 0&&Lf(i))for(let l=0,c=i.length;l!==c;++l){let x=i[l];if(isNaN(x)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,x),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===zs,s=e.length-1,a=1;for(let l=1;l<s;++l){let c=!1,x=e[l],h=e[l+1];if(x!==h&&(l!==1||x!==e[0]))if(i)c=!0;else{let o=l*n,u=o-n,f=o+n;for(let d=0;d!==n;++d){let p=t[o+d];if(p!==t[u+d]||p!==t[f+d]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let o=l*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[o+f]}++a}}if(s>0){e[a]=e[s];for(let l=s*n,c=a*n,x=0;x!==n;++x)t[c+x]=t[l+x];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};wt.prototype.TimeBufferType=Float32Array;wt.prototype.ValueBufferType=Float32Array;wt.prototype.DefaultInterpolation=$s;var Sn=class extends wt{constructor(e,t,n){super(e,t,n)}};Sn.prototype.ValueTypeName="bool";Sn.prototype.ValueBufferType=Array;Sn.prototype.DefaultInterpolation=Cr;Sn.prototype.InterpolantFactoryMethodLinear=void 0;Sn.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends wt{};xo.prototype.ValueTypeName="color";var ho=class extends wt{};ho.prototype.ValueTypeName="number";var uo=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(i-t),x=e*l;for(let h=x+l;x!==h;x+=4)Rt.slerpFlat(s,0,a,x-l,a,x,c);return s}},Sr=class extends wt{InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dn=class extends wt{constructor(e,t,n){super(e,t,n)}};Dn.prototype.ValueTypeName="string";Dn.prototype.ValueBufferType=Array;Dn.prototype.DefaultInterpolation=Cr;Dn.prototype.InterpolantFactoryMethodLinear=void 0;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends wt{};fo.prototype.ValueTypeName="vector";var po=class{constructor(e,t,n){let i=this,s=!1,a=0,l=0,c,x=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){l++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,l),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,o){return x.push(h,o),this},this.removeHandler=function(h){let o=x.indexOf(h);return o!==-1&&x.splice(o,2),this},this.getHandler=function(h){for(let o=0,u=x.length;o<u;o+=2){let f=x[o],d=x[o+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null}}},Uf=new po,mo=class{constructor(e){this.manager=e!==void 0?e:Uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eo="\\[\\]\\.:\\/",Nf=new RegExp("["+Eo+"]","g"),vo="[^"+Eo+"]",Of="[^"+Eo.replace("\\.","")+"]",zf=/((?:WC+[\/:])*)/.source.replace("WC",vo),Vf=/(WCOD+)?/.source.replace("WCOD",Of),Hf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vo),Gf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vo),Wf=new RegExp("^"+zf+Vf+Hf+Gf+"$"),Xf=["material","materials","bones","map"],go=class{constructor(e,t,n){let i=n||Ce.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ce=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nf,"")}static parseTrackName(e){let t=Wf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Xf.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let x=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===x){x=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(x!==void 0){if(e[x]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[x]}}let a=e[i];if(a===void 0){let x=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+x+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=go;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qp=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sc);var Si=new k;function pt(r,e,t,n,i,s){let a=2*Math.PI*i/4,l=Math.max(s-2*i,0),c=Math.PI/4;Si.copy(e),Si[n]=0,Si.normalize();let x=.5*a/(a+l),h=1-Si.angleTo(r)/c;return Math.sign(Si[t])===1?h*x:l/(a+l)+x+x*(1-h)}var Fr=class extends ti{constructor(e=1,t=1,n=1,i=2,s=.1){if(i=i*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,x=new k(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,o=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,d=new k,p=.5/i;for(let v=0,E=0;v<h.length;v+=3,E+=2)switch(l.fromArray(h,v),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[v+0]=x.x*Math.sign(l.x)+c.x*s,h[v+1]=x.y*Math.sign(l.y)+c.y*s,h[v+2]=x.z*Math.sign(l.z)+c.z*s,o[v+0]=c.x,o[v+1]=c.y,o[v+2]=c.z,Math.floor(v/f)){case 0:d.set(1,0,0),u[E+0]=pt(d,c,"z","y",s,n),u[E+1]=1-pt(d,c,"y","z",s,t);break;case 1:d.set(-1,0,0),u[E+0]=1-pt(d,c,"z","y",s,n),u[E+1]=1-pt(d,c,"y","z",s,t);break;case 2:d.set(0,1,0),u[E+0]=1-pt(d,c,"x","z",s,e),u[E+1]=pt(d,c,"z","x",s,n);break;case 3:d.set(0,-1,0),u[E+0]=1-pt(d,c,"x","z",s,e),u[E+1]=1-pt(d,c,"z","x",s,n);break;case 4:d.set(0,0,1),u[E+0]=1-pt(d,c,"x","y",s,e),u[E+1]=1-pt(d,c,"y","x",s,t);break;case 5:d.set(0,0,-1),u[E+0]=pt(d,c,"x","y",s,e),u[E+1]=1-pt(d,c,"y","x",s,t);break}}};var $=(...r)=>new k(...r),T=Math.PI,K=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),Ve=(r,e,t)=>r+(e-r)*t,hc=55280,X=()=>(hc=Math.imul(1664525,hc)+1013904223>>>0)/4294967296,He=r=>r[Math.floor(X()*r.length)],ce=new bi,Je=[],kt={},ri=[];function ue(r=ce,e=0,t=0,n=0,i=0){let s=new bi;return r.add(s),s.position.set(e,t,n),s.rotation.y=i,s}function ke(r,e,t,n,i,s,a=.5){ri.push({parent:r,point:$(e,t,n),color:i,size:s,power:a})}function ct(r,e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t;let s=i.getContext("2d",{willReadFrequently:!0});return n(s,e,t),kt[r]={name:r,can:i,width:e,height:t}}async function dc(){await Promise.all(["shops","walls","sky","street","slabs"].map(async r=>{let e=new Image;e.src=window.shiftAssets?.[r]||"art/"+r+".webp",await e.decode();let t=r=="sky"||r=="shops"||r=="walls"?2048:1024,n=r=="walls"?2048:1024;ct(r,t,n,i=>i.drawImage(e,0,0,t,n))})),ct("shadow",128,128,r=>{for(let e=0;e<32;e++)r.fillStyle="rgba(4,8,21,.066)",r.beginPath(),r.roundRect(e*.98,e*.98,128-e*1.96,128-e*1.96,Math.max(1,38-e)),r.fill()}),ct("paint",256,256,(r,e,t)=>{r.fillStyle="#fffcf2",r.fillRect(0,0,e,t);for(let n=0;n<4100;n++)r.clearRect(X()*e,X()*t,X()*1.7,X()*2.9)})}var yo=new Map;function Di(r,e){return yo.has(r)||yo.set(r,e()),yo.get(r)}var qf=new Br(1,1),Yf=new ti(1,1,1),Co=new Rt,uc=new we,ii=$(),wr=$(),fc=$(),Zf=new ei,Me=(r,e=2,t=2,n=.003)=>[r%e/e+n,Math.floor(r/e)/t+n,1/e-2*n,1/t-2*n];function pc(r,e,t,n=0,i=175,s=0){if(!e.length)return;let a=e instanceof Float32Array?e:new Float32Array(e),l=new qt;for(let x=0;x<a.length;x+=12)l.expandByPoint(ii.fromArray(a,x));let c={parent:r,data:a,count:a.length/12,tex:t,kind:n,distance:i,min:s,sphere:l.getBoundingSphere(new ln)};return Je.push(c),c}var j=class{constructor(e=ce,t="",n=0,i=0){this.parent=e,this.tex=t,this.kind=n,this.mode=i,this.list=[]}finish(e,t){let n=pc(this.parent,this.list,this.tex,this.kind,e,t);return this.list=[],n}add(e,t,n,i,s,a,l,c,x=0,h=0,o=0,u=null,f=this.mode,d=null){uc.compose(ii.set(t,n,i),d||Co.setFromEuler(Zf.set(x,h,o,"YXZ")),fc.set(s,a,l));let{position:p,normal:v,uv:E}=e.attributes,m=e.index,g=c>>16&255,y=c>>8&255,C=c&255,A=m?m.count:p.count;for(let B=0;B<A;B++){let _=m?m.getX(B):B;ii.fromBufferAttribute(p,_).applyMatrix4(uc),wr.fromBufferAttribute(v,_).divide(fc).normalize().applyQuaternion(d||Co);let b=E?E.getX(_):0,M=E?1-E.getY(_):0;u&&(b=u[0]+b*u[2],M=u[1]+M*u[3]),this.list.push(ii.x,ii.y,ii.z,wr.x,wr.y,wr.z,b,M,g,y,C,f)}return this}box(e,t,n,i,s,a,l,c=0,x=0,h=0,o=this.mode){return this.add(Yf,e,t,n,i,s,a,l,x,c,h,null,o)}rounded(e,t,n,i,s,a,l,c,x=0,h=0,o=0,u=this.mode,f=1){let d=Di(["r",i,s,a,l,f].join(),()=>new Fr(i,s,a,f,l));return this.add(d,e,t,n,1,1,1,c,h,x,o,null,u)}ball(e,t,n,i,s,a,l,c=this.mode,x=10){let h=Di("s"+x,()=>new br(1,x,Math.ceil(x*.66)));return this.add(h,e,t,n,i,s,a,l,0,0,0,null,c)}cyl(e,t,n,i,s,a,l=0,c=0,x=12,h=this.mode,o=i){let u=Di(["c",o/i,x].join(),()=>new Mi(o/i,1,1,x));return this.add(u,e,t,n,i,s,i,a,l,0,c,null,h)}link(e,t,n,i,s=6,a=this.mode,l=n){let c=$().subVectors(t,e),x=$().lerpVectors(e,t,.5),h=Di(["c",l/n,s].join(),()=>new Mi(l/n,1,1,s));return this.add(h,x.x,x.y,x.z,n,c.length(),n,i,0,0,0,null,a,Co.setFromUnitVectors($(0,1,0),c.normalize()))}ring(e,t,n,i,s,a,l=0,c=0,x=16,h=this.mode){let o=Di(["t",s/i,x].join(),()=>new Mr(1,s/i,5,x));return this.add(o,e,t,n,i,i,i,a,l,c,0,null,h)}panel(e,t,n,i,s,a=16777215,l=0,c=null,x=0,h=0,o=1){return this.add(qf,e,t,n,i,s,1,a,x,l,h,c,o)}floor(e,t,n,i,s,a=16777215,l=0,c=null){return this.panel(e,t,n,i,s,a,l,c,-T/2)}loft(e,t,n=16,i=this.mode,s=0){let a=[],l=[];e.forEach(([x,h,o,u=0,f=0],d)=>{for(let p=0;p<n;p++){let v=2*T*p/n,E=1+s*(Math.sin(v*4+d*1.1)+Math.sin(v*3-d*.9));if(a.push(f+h*Math.sin(v)*E,x,u+o*Math.cos(v)*E),d){let m=(d-1)*n+p,g=(d-1)*n+(p+1)%n;l.push(m,g,m+n,g,g+n,m+n)}}});let c=new Ft;return c.setAttribute("position",new be(a,3)),c.setIndex(l),c.computeVertexNormals(),this.add(c,0,0,0,1,1,1,t,0,0,0,null,i)}};function mc(){let r=ue(),e=[];for(let t=0;t<20;t++)for(let n=0;n<64;n++)for(let[i,s]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let a=(n+i)/64,l=(t+s)/20,c=(a-.5)*T*2,x=(.5-l)*T;e.push(205*Math.cos(x)*Math.sin(c),205*Math.sin(x),-205*Math.cos(x)*Math.cos(c),0,1,0,a+.074,K(.6+(l-.5)*(l<.5?1.17:.76),.002,.995),255,255,255,1)}return pc(r,e,"sky",8,500),r}var td=`#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 st;
layout(location=3) in vec4 tint;
uniform mat4 mvp,model;
out vec3 color,N,P;
out vec2 uv;
flat out float mode;
void main(){
 gl_Position=mvp*vec4(position,1.0); color=tint.rgb/255.0;mode=tint.w;
 uv=st;P=(model*vec4(position,1.)).xyz;N=mat3(model)*normal;
}`,nd=`#version 300 es
precision highp float;
uniform sampler2D tex,envMap,floorMap,facades;
uniform int kind;
uniform vec2 res;
uniform vec3 eye;
uniform float flash, tideTime, dusk;
in vec2 uv;
in vec3 color,P,N;
flat in float mode;
out vec4 outColor;
void main(){
 float z=1./gl_FragCoord.w;
 vec4 base=texture(tex,uv);
 vec3 c=color;float alpha=1.;
 if(kind==8){outColor=vec4(base.rgb*mix(vec3(1.045,1.012,.98),vec3(.62,.69,.89),dusk),1.);return;}
 if(kind==4||kind==5){
  vec3 fine=texture(tex,uv*2.7).rgb;
  float noise=(base.b-.5)*.8+(fine.b-.5)*.4;
  vec2 offs=vec2(noise*.052,(noise+(fine.r-.5)*.24)*(.34-base.g*.27));
  vec2 coord=gl_FragCoord.xy/res;
  vec3 refl=texture(floorMap,coord+offs).rgb;
  refl+=texture(floorMap,coord+offs*.48+vec2(.0001,.004)).rgb;
  refl+=texture(floorMap,coord-offs*.47-vec2(.0001,.003)).rgb;
  refl/=3.;
  float puddle=smoothstep(.23,.48,base.g+fine.g*.145);
 float fac=(kind==4?1.:.51)*(.068+base.g*.14+puddle*.35+min(z*.034,1.)*.095);
  float grit=(base.r-.432)*.32+(fine.r-.45)*.13;
  c=(c+grit)*(1.-fac*.58)+refl*fac;
 }else{
  if(kind==6||kind==7){alpha=base.a;if(alpha<.04)discard;}
  if(mode<.5||mode>1.5){
   vec3 normal=normalize(N);
   float light=max(0.,dot(normal,vec3(-.52,.61,-.59)));
   c*=vec3(.655,.73,.85)+normal.y*.192+light*vec3(.83,.495,.235);
   if(mode>1.5){
    vec3 dir=normalize(P-eye),r=reflect(dir,normal);
    vec2 sampleUV=vec2(.566+atan(r.x,-r.z)/6.2831853,.584-asin(clamp(r.y,-1.,1.))*.258);
    vec3 sky=textureLod(envMap,sampleUV,mode>2.5?1.5:2.6).rgb;
    vec2 win=vec2(fract(sampleUV.x*6.+P.x*.009+P.z*.018),clamp(.85-r.y,0.,1.));
    vec3 tower=textureLod(facades,vec2(.502,.002)+win*.494,1.3).rgb;
    sky=mix(sky,tower,clamp(1.45-abs(r.y)*1.58,0.,.77));
    float edge=pow(1.-clamp(abs(dot(dir,normal)),0.,1.),3.);
    float gain=(mode>2.5?.37:.16)+edge*.58+max(r.y,0.)*.14;
    float shine=pow(max(0.,dot(r,vec3(-.49,.37,-.79))),68.);
 shine+=pow(max(0.,dot(r,normalize(vec3(-.052,.083,-1.)))),118.)*.86;
 c+=max(0.,normal.y)*vec3(.07,.1,.14)*edge;
    c=c*(mode>2.5?.27:.84)+sky*gain+shine*vec3(1.,.72,.44);
   }
  }
  c*=base.rgb;
  if(mode<.5){
   vec2 surface=P.xz+vec2(.39,.91)*P.y;
   float micro=fract(52.982*fract(dot(floor(surface*424.),vec2(.06711056,.00583715))));
   c*=1.+(micro-.5)*.084*clamp(1.2-z*.051,0.,1.);
  }
 }
 float fog=clamp((z-11.)*.00585,0.,1.);
 if(P.y < -1.60 && P.y > -1.76 && (abs(P.z)>150.5 || abs(P.x-24.)>134.)){
  vec3 ray=normalize(P-eye);
  vec2 q=P.xz*.18;
  float t=tideTime*.91;
  float rip=sin(q.x*3.7+sin(q.y*5.2-t)+t)*.31+sin(q.y*13.7+sin(q.x*4.+t)+t*.7)*.5;
  float chop=texture(tex,uv*1.72+vec2(.003,.007)*t).r-.265;
  vec3 norm=normalize(vec3(.067*rip,1.,.092*rip+.2*chop));
  vec3 ref=reflect(ray,norm);
  vec2 look=vec2(.566+atan(ref.x,-ref.z)/6.2831853,.584-asin(clamp(ref.y,-1.,1.))*.258);
  float edge=pow(1.-clamp(abs(dot(ray,norm)),0.,1.),3.);
  vec3 hue=textureLod(envMap,look,2.4).rgb;
  c=mix(vec3(.048,.175,.23)+.21*base.rgb,hue,.21+.52*edge);
  c+=vec3(1.,.72,.38)*pow(max(0.,dot(ref,normalize(vec3(-.052,.083,-1.)))),224.);
 }
 float warm=pow(max(0.,dot(normalize(P-eye),vec3(-.052,.07,-.996))),8.);
 vec3 air=mix(vec3(.503,.568,.658),vec3(.983,.665,.425),warm*.82);
 // Keep luminous signs distinct as the sky fades to blue hour.
 if(kind==4||kind==5||mode<.5||mode>1.5)
  c*=mix(vec3(1.),vec3(.69,.75,.93),dusk);
 air*=mix(vec3(1.),vec3(.62,.69,.89),dusk);
 c=mix(c,air,fog*(1.08-.08*fog));
 c*=vec3(1.026,1.008,.985);
 c+=vec3(.98,.49,.21)*warm*.04+flash*vec3(.39,.21,.062);
 outColor=vec4(c,alpha);
}`;function id(r){let e=r.createProgram();for(let[v,E]of[[r.VERTEX_SHADER,td],[r.FRAGMENT_SHADER,nd]]){let m=r.createShader(v);if(r.shaderSource(m,E),r.compileShader(m),!r.getShaderParameter(m,r.COMPILE_STATUS))throw Error(r.getShaderInfoLog(m));r.attachShader(e,m)}if(r.linkProgram(e),!r.getProgramParameter(e,r.LINK_STATUS))throw Error(r.getProgramInfoLog(e));r.useProgram(e);let t=v=>r.getUniformLocation(e,v),n=t("model"),i=t("mvp"),s=t("kind"),a=t("eye"),l=t("res"),c=t("flash"),waveTime=t("tideTime"),duskLoc=t("dusk");r.uniform1i(t("tex"),0),r.uniform1i(t("envMap"),1),r.uniform1i(t("floorMap"),2),r.uniform1i(t("facades"),3);let x=r.TEXTURE_2D,h=r.getExtension("EXT_texture_filter_anisotropic");function o(v){let E=r.createTexture();return r.bindTexture(x,E),v?r.texImage2D(x,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,v):r.texImage2D(x,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([255,255,255,255])),r.generateMipmap(x),r.texParameteri(x,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),h&&r.texParameterf(x,h.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,r.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),E}let u=o(null);for(let v of Object.values(kt))v.gl=o(v.can);r.activeTexture(r.TEXTURE3),r.bindTexture(x,kt.walls.gl),r.activeTexture(r.TEXTURE1),r.bindTexture(x,kt.sky.gl),r.activeTexture(r.TEXTURE2);let f=r.createTexture();r.bindTexture(x,f);for(let v of[r.TEXTURE_WRAP_S,r.TEXTURE_WRAP_T])r.texParameteri(x,v,r.CLAMP_TO_EDGE);r.texParameteri(x,r.TEXTURE_MIN_FILTER,r.LINEAR);let d=r.createFramebuffer(),p=r.createRenderbuffer();r.enable(r.DEPTH_TEST),r.enable(r.BLEND),r.blendFunc(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA),r.clearColor(.47,.54,.67,1);for(let v of Je){v.vao=r.createVertexArray(),r.bindVertexArray(v.vao);let E=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,E),r.bufferData(r.ARRAY_BUFFER,v.data,r.STATIC_DRAW),[3,3,2,4].forEach((m,g)=>{r.enableVertexAttribArray(g),r.vertexAttribPointer(g,m,r.FLOAT,!1,48,[0,12,24,32][g])}),v.data=null}return{resize(v,E,m,g){r.activeTexture(r.TEXTURE2),r.bindTexture(x,f),r.texImage2D(x,0,r.RGBA,m,g,0,r.RGBA,r.UNSIGNED_BYTE,null),r.bindFramebuffer(r.FRAMEBUFFER,d),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,x,f,0),r.bindRenderbuffer(r.RENDERBUFFER,p),r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_COMPONENT16,m,g),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,p),r.bindFramebuffer(r.FRAMEBUFFER,null)},begin(v,E,m,g,y){r.bindFramebuffer(r.FRAMEBUFFER,v?d:null),r.activeTexture(r.TEXTURE2),r.bindTexture(x,v?u:f),r.activeTexture(r.TEXTURE0),r.viewport(0,0,E,m),r.depthMask(!0),r.clear(r.DEPTH_BUFFER_BIT|r.COLOR_BUFFER_BIT),r.uniform3f(a,g.x,g.y,g.z),r.uniform2f(l,E,m),r.uniform1f(c,y),r.uniform1f(waveTime,performance.now()*.001),r.uniform1f(duskLoc,.5-.5*Math.cos(performance.now()*.000021))},draw(v,E,m){r.bindTexture(x,kt[v.tex]?.gl||u),r.bindVertexArray(v.vao),r.uniformMatrix4fv(n,!1,E.elements),r.uniformMatrix4fv(i,!1,m.elements),r.depthMask(v.kind!==7),r.uniform1i(s,v.kind),r.drawArrays(r.TRIANGLES,0,v.count)},end(){}}}async function rd(r){let e;try{let d=window.shiftAssets?.wasm?Uint8Array.from(atob(window.shiftAssets.wasm),p=>p.charCodeAt(0)):await(await fetch("raster.wasm")).arrayBuffer();e=(await WebAssembly.instantiate(d)).instance.exports}catch{e=await Promise.resolve().then(()=>(Ec(),gc))}let t=r.getContext("2d",{alpha:!1}),n=e.memory,i=65536;function s(d){let p=i;return i+=d,i>n.buffer.byteLength&&n.grow(Math.ceil((i-n.buffer.byteLength)/65536)),p}for(let d of Object.values(kt)){let{width:p,height:v,can:E}=d;for(d.addr=i;p>=4&&v>=4;){let m=E.getContext("2d").getImageData(0,0,p,v).data,g=s(m.length);new Uint8Array(n.buffer,g,m.length).set(m),p>>=1,v>>=1;let y=document.createElement("canvas");y.width=p,y.height=v,y.getContext("2d",{willReadFrequently:!0}).drawImage(E,0,0,p,v),E=y}}for(let d of Je)d.addr=s(d.data.byteLength),new Float32Array(n.buffer,d.addr,d.data.length).set(d.data),d.data=null;let a=i,l,c,x,h,o,u,f;return{resize(d,p,v,E){i=a,l=s(d*p*4),c=s(d*p*4),x=s(v*E*4),h=v,o=E,u=new Float32Array(n.buffer,4096,32),f=new ImageData(new Uint8ClampedArray(n.buffer,l,d*p*4),d,p)},begin(d,p,v,E,m){let g=kt.sky;e.camera(p,v,d?x:l,c,x,h,o,g.addr,g.width,g.height,E.x,E.y,E.z,m)},draw(d,p,v){u.set(v.elements,0),u.set(p.elements,16);let E=kt[d.tex];e.draw(d.addr,d.count,E?.addr||0,E?.width||1,E?.height||1,d.kind)},end(d){d||t.putImageData(f,0,0)}}}async function vc(r,e){let t=mc(),n=new we().makeScale(1,-1,1),i=new we,s=new we,a=new _r,l=new ln,c=r.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"}),x;if(c)try{x=id(c)}catch(A){console.warn("Using portable renderer.",A);let B=r.cloneNode();r.replaceWith(B),r=B,c=null}x||(x=await rd(r));for(let A of Object.values(kt))A.can.width=A.can.height=1,A.can=null;let h=A=>({8:-1,4:2,5:2,6:3,7:4})[A.kind]??1;Je.sort((A,B)=>h(A)-h(B));let o=0,u=0,f,d,p=1,v=0,E=new we,m=$();function g(A,B,_){p=_;let b=(c?[.47,1.22,2.85]:[.26,.68,1.35])[_]*1e6,M=Math.min(Math.sqrt(b/(A*B)),c?Math.min(window.devicePixelRatio,2):1);o=r.width=Math.ceil(A*M),u=r.height=Math.ceil(B*M);let S=c?[.21,.35,.55][_]:[.24,.32,.44][_];f=Math.ceil(o*S),d=Math.ceil(u*S),x.resize(o,u,f,d),e.aspect=A/B,e.updateProjectionMatrix(),v=0}function y(A,B){m.copy(e.position),A&&(m.y*=-1),t.position.copy(m),t.updateMatrixWorld(),i.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),A&&i.multiply(n),a.setFromProjectionMatrix(i),x.begin(A,A?f:o,A?d:u,m,B);for(let _ of Je){if(_.zone!==void 0&&_.zone!==(ce.userData.zone||0))continue;let b=_.parent;if(!b.visible||A&&(_.kind===4||_.kind===5||_.kind===7||_.noMirror))continue;let M=b.matrixWorld;if(l.copy(_.sphere).applyMatrix4(M),_.kind!==8){if(!a.intersectsSphere(l))continue;let S=l.center.distanceTo(m)-l.radius;if(S>_.distance||_.min>0&&S<_.min||A&&S>100)continue}s.multiplyMatrices(i,M),x.draw(_,M,s)}x.end(A)}function C(A){ce.updateMatrixWorld(),e.updateMatrixWorld(),(!v||p>0&&c||v%3===0||A>0||!E.equals(e.matrixWorld))&&(y(!0,A),E.copy(e.matrixWorld)),y(!1,A),v++}return{resize:g,render:C,hardware:!!c}}var Ke=[],Ge=[],We=[],bo=[],Mo=[];function Ie(r,e,t,n,i,s="wall",a=0){let l={x:r,z:e,w:t*.5,d:n*.5,h:i,kind:s,cos:Math.cos(a),sin:Math.sin(a),yaw:a};return Ge.push(l),l}function wi(r,e,t){return[(e-r.x)*r.cos-(t-r.z)*r.sin,(t-r.z)*r.cos+(e-r.x)*r.sin]}function mt(r,e,t){let[n,i]=wi(r,e,t);return Math.hypot(Math.max(0,Math.abs(n)-r.w),Math.max(0,Math.abs(i)-r.d))}function _c(r,e){return Math.abs(e)<10?"Портовая":r<24?"Проспект Мира":"Литейная"}function gt(r,e){return ce.userData.zone?0:Upgrade&&Upgrade.outer(r,e)?0:Math.abs(e)>6.8&&Math.abs(r)>6.8&&Math.abs(r-48)>6.8?.14:0}var _o=16756537,lt=3292492,Bc=8884379;function sd(){ct("freight",1024,512,(r,e,t)=>{r.fillStyle="#80949b",r.fillRect(0,0,e,t);for(let n=0;n<24;n++){let i=n*1024/24,s=e/24,a=r.createLinearGradient(i,0,i+s,0);for(let[l,c]of[[0,"#444a55"],[.11,"#67737a"],[.17,"#ccd5d5"],[.24,"#afbcbf"],[.7,"#959fa4"],[.76,"#525e63"],[.88,"#3f5054"],[1,"#64696f"]])a.addColorStop(l,c);r.fillStyle=a,r.fillRect(i,0,s+1,t)}r.fillStyle="#394049",r.fillRect(0,0,e,23),r.fillRect(0,t-19,e,19);for(let n of[10,500])for(let i=14;i<1024;i+=44)r.fillStyle="#92949a",r.fillRect(i,n,5,4);for(let n=0;n<48e3;n++){let i=Math.random(),s=Math.random();r.fillStyle=i<.7?"rgba(26,20,16,.22)":"rgba(209,204,182,.3)",r.fillRect(s*e,Math.random()*t,1+Math.random()*3,1+Math.random()*6)}r.fillStyle="#f9f8ef",r.font="23px OS, sans-serif",r.fillText("LOAD   23 800 KG",58,70),r.font="18px OS, sans-serif",r.fillText("TARE    2 300 KG",58,95),r.font="64px OS, sans-serif",r.fillText("D   0 7",815,441)}),ct("leaves",512,512,r=>{for(let e=0;e<2200;e++){let t=X()*2*T,n=Math.sqrt(X())*(.73+.22*X()+.064*Math.sin(t*9)),i=Math.cos(t)*n,s=Math.sin(t)*n,a=K(.65-s*.35+X()*.36-.18);r.fillStyle=`rgb(${28+a*62},${40+a*63},${38+a*28})`,r.beginPath(),r.ellipse(256+i*256,256+s*238,4+X()*12,2+X()*6,t+X()*3,0,T*2),r.fill()}}),ct("signs",1024,1024,(r,e,t)=>{["ОТЕЛЬ","АРКАДА","МЕТРО","КИНО","ПОРТ","АТЛАС","ПАРК","БАР"].forEach((i,s)=>{let a=s*128+64,l=["#ff5949","#ffb43a","#80f8ff","#ff3c4b","#ffea95","#5dfbfb","#e2f1ff","#ff7156"][s];r.fillStyle="#131c2d",r.fillRect(s*128,0,128,t),r.strokeStyle=l,r.lineWidth=4,r.shadowColor=l,r.shadowBlur=22,r.strokeRect(s*128+7,80,114,864),r.textAlign="center",r.textBaseline="middle",r.font="86px OS, sans-serif";for(let c=0;c<i.length;c++){r.fillStyle=l;for(let x=0;x<3;x++)r.fillText(i[c],a,512+(c-(i.length-1)/2)*136)}r.shadowBlur=0})}),ct("notice",1024,1024,r=>{[["07","СЕКТОР","#d85526"],["P","ПАРКОВКА","#2367b9"],["50","ЗОНА","#d54536"],["М","МЕТРО","#067d79"],["17","ДОК","#456080"],["РЕМОНТ","ДОРОГИ","#d48424"],["24/7","ОТКРЫТО","#b93136"],["01","ТЕРМИНАЛ","#434c56"]].forEach(([t,n,i],s)=>{let a=s%4*256,l=Math.floor(s/4)*256;r.fillStyle=i,r.fillRect(a,l,256,256),r.lineWidth=5,r.strokeStyle="white",r.strokeRect(a+10,l+10,236,236),r.textAlign="center",r.fillStyle="white",r.font=(t.length>4?54:t.length>2?82:140)+"px OS, sans-serif",r.fillText(t,a+128,l+161),r.font="32px OS, sans-serif",r.fillText(n,a+128,l+217)}),r.fillStyle="#1b2832",r.fillRect(0,512,1024,512);for(let t=0;t<20;t++)r.fillStyle="#f9ae30",r.beginPath(),r.moveTo(t*180,512),r.lineTo(t*180-300,1024),r.lineTo(t*180-207,1024),r.lineTo(t*180+93,512),r.fill();for(let t=0;t<38e3;t++)r.fillStyle="rgba(20,25,40,.34)",r.fillRect(X()*1024,X()*1024,1+X()*3,X()*5)})}function od(){let r=new j(ce,"street",4),e=new j(ce,"slabs",5),t=new j(ce,"paint",6),n=new j;r.floor(24,0,0,226,194,2700361,0,[0,0,226/9,194/9]),r.finish();for(let s of[-1,1])for(let[a,l]of[[-32.4,51.2],[24,34.4],[80.4,51.2]]){e.floor(a,.139,s*44.6,l,75.6,5858163,0,[0,0,l/6,75.6/6]);for(let c=0;c<l;c+=1.43)n.box(a-l/2+c+.7,.062,s*6.92,1.391,.166,.25,He([Bc,9870756,7831177]))}for(let s of[0,48])for(let a of[-1,1]){for(let l=6.9;l<80;l+=1.5)for(let c of[-1,1])n.box(s+a*6.92,.062,(l+.74)*c,.25,.17,1.466,He([9607070,9344161,8226961]));for(let l of[-1,1]){t.floor(s+a*.15,.012,l*45,.095,68,16759891,0,[0,0,1,26]),t.floor(s+a*6.42,.012,l*45,.125,68,11908793,0,[0,0,1,26]);for(let c=14;c<78;c+=6)t.floor(s+a*3.86,.013,l*c,.145,2.4,13881285);for(let c=0;c<11;c++)t.floor(s-5.8+c*1.16,.012,l*8.15,.62,2.8,13289924)}for(let l=0;l<11;l++)t.floor(s+a*8.15,.012,-5.8+l*1.16,2.8,.62,13289924)}for(let[s,a]of[[-33,45],[24,27],[81,45]])for(let l of[-1,1]){t.floor(s,.012,l*.15,a,.096,16563027,0,[0,0,a/3,1]),t.floor(s,.012,l*6.42,a,.12,11711674,0,[0,0,a/3,1]);for(let c=-a/2+3;c<a/2;c+=6)t.floor(s+c,.012,l*3.86,2.45,.138,13881285)}for(let s of[0,48])for(let a=0;a<10;a++){let l=-67+a*14.1;n.cyl(s+1.9,.012,l,.46,.017,4278611,0,0,24);for(let c=-3;c<=3;c++)n.box(s+1.9,.023,l+c*.084,.52,.008,.025,2567478)}e.finish(),n.finish();let i=t.finish();i.noMirror=!0}var ad=0;function yc(r,e,t,n,i){let s=ue(ce,r,0,e,t),a=new j(s),l=new j(s,"walls"),c=new j(s,"shops"),x=new j(s),h=new j(s,"signs"),o=new j(s,"notice"),u=ad++,f=He([1,1,1,2,2,3]),d=He([11,12.4,13.8]),p=d*f+4.8,v=Ke.length;Ke.push({id:v,root:s,yaw:t,w:n,x:r+Math.sin(t)*1.12,z:e+Math.cos(t)*1.12,y:.15,height:p,name:"Дом "+String(v+1).padStart(2,"0"),type:"house"});let E=[5587520,3360087,7763320,3489867][i],m=He([14477823,13751266,16051937,16772832,15001843]);a.box(0,2.38,-4.5,n,4.7,8.35,E);for(let g=0;g<2;g++){let y=(g-.5)*n/2,C=(u+g*3+Math.floor(X()*2))%4;c.panel(y,2.27,-.28,n*.5-.25,4.21,C===3?12633814:m,0,Me(C)),a.box(y,.208,.035,n*.5-.08,.13,.69,7828859),(u+g)%3===1&&(a.box(y,3.98,.49,n*.5-.34,.135,1.57,2305595,0,.09),x.box(y,3.83,1.24,n*.5-.44,.043,.05,g?16760448:12774655,0,0,0,1)),(C===0||C===2)&&ke(s,y,3.93,-.175,C===0?"#ff8b38":"#ff3430",4.2,.18)}for(let g=-1;g<2;g++)a.box(g*(n/2-.14),2.32,-.05,.32,4.65,.68,E),x.box(g*(n/2-.14),.54,-.01,.42,.8,.71,5461607);a.box(0,4.57,-.1,n+.08,.39,1.08,lt),a.box(0,4.79,-.08,n+.1,.09,1.13,Bc);for(let g=0;g<f;g++){let y=4.8+d*(g+.5);l.panel(0,y,-.021,n,d,m,0,Me(i));for(let C of[-1,1])l.panel(C*n/2,y,-6.03,12.1,d,11319758,C*T/2,Me(i));if(i===1||i===2)for(let C=0;C<6;C++)a.box((C/5-.5)*n,y,0,.105,d,.26,i===1?3425875:9341314);if(i===0||i===3)for(let C=1;C<=4;C++)x.box(0,y-d/2+d*C*.25-.16,.045,n,.09,.26,E)}if(a.box(0,p,-5.95,n+.48,.38,12.65,E),a.box(n*.2,p+1.26,-4.5,n*.38,2.5,4,3225927),a.cyl(-n*.21,p+2.6,-2,.06,5.4,lt,0,0,6),a.ball(-n*.21,p+5.33,-2,.104,.116,.104,16724787,1,5),u%3!==2){let g=(.5-X())*(n-5),y=(u*3+1)%8;a.box(g,7.63,1.16,.22,5.65,1.19,2369073);for(let C of[5.26,9.95])a.box(g,C,.38,.21,.17,1.08,1516334);for(let C of[-1,1])h.panel(g+C*.116,7.63,1.16,1.17,5.65,16777215,C*T/2,Me(y,8,1,.002));a.box(g,7.63,1.765,.057,4.85,.025,[16733e3,16762723,7267839,16074585][y%4],0,0,0,1),ke(s,g,7.6,1.84,["#ff3422","#ffa72a","#33f8ff","#fc2537"][y%4],4.6,.24)}if(o.panel(n*.5-1.1,2.3,.315,.7,.7,16053759,0,Me([0,1,3,4,6,7][u%6],4,4)),i===0)for(let g=0;g<2;g++){let y=-n*.33+g*.23;x.cyl(y,6.34,.21,.066,12.2,7952715,0,0,8);for(let C of[1.1,4,6.8,9.6])x.cyl(y,C,.21,.081,.11,lt)}a.finish(),l.finish(),c.finish(105),x.finish(50),h.finish(),o.finish(42)}function cd(){let r=new j(ce,"walls"),e=new j;for(let t=0;t<76;t++){let n=t*2*T/76,i=201+X()*25,s=11+X()*13,a=15+X()*58,l=24+i*Math.sin(n),c=i*Math.cos(n);if(Math.abs(l)<10&&c<0)continue;let x=Math.floor(a/13)+1;for(let h=0;h<x;h++){let o=(h+.5)*a/x,u=Me(t%2?1:t%4);r.panel(l,o,c,s,a/x,12963811,T+n,u),r.panel(l+Math.sin(n)*s*.73,o,c+Math.cos(n)*s*.73,s,a/x,11646403,n,u);
 for(let side of [-1,1])r.panel(l+Math.cos(n)*s*.5*side+Math.sin(n)*s*.365,o,c-Math.sin(n)*s*.5*side+Math.cos(n)*s*.365,s*.73,a/x,11646403,n+side*T/2,u)}
 e.box(l+Math.sin(n)*s*.365,a,c+Math.cos(n)*s*.365,s+.4,.34,s*.75,5592678,n),e.box(l+Math.sin(n)*s*.365,a+1,c+Math.cos(n)*s*.365,s*.54,2,s*.48,lt,n),t%4==0&&(e.cyl(l,a+5,c,.1,9,lt),e.ball(l,a+9.5,c,.24,.25,.24,16729913,1,6))}r.finish(),e.finish()}function Cc(r,e){let t=ue(ce,r,.14,e),n=new j(t,"leaves",6),i=new j(t),s=new j(t,"shadow",7),a=3+X()*1.04;i.box(0,.12,0,1.24,.24,1.24,5529192),i.box(0,.247,0,1.08,.02,1.08,2432546),i.cyl(0,a/2,0,.145,a,4536113,0,0,8,0,.077);for(let l=0;l<10;l++){let c=l*2.39,x=X()*1.16,h=$(Math.cos(c)*x,a+X()*1.9,Math.sin(c)*x);i.link($(0,a-1.32+X()*.82,0),h,.05,3682346,5,0,.019);let o=He([11129801,12310726,10534057,14083515,15388049]);for(let u=0;u<2;u++)n.panel(h.x,h.y,h.z,2.1,2.34,o,c+u*1.6,null,(X()-.5)*.8)}s.floor(0,.004,0,4.3,4.3),s.finish(40),i.finish(80),n.finish(92),Ie(r,e,1.13,1.13,3,"pole").tree=t}function Ac(r,e,t,n=!1){let i=ue(ce,r,.14,e,t),s=new j(i),a=new j(i,"notice"),l=n?5.7:6.25;if(s.cyl(0,l/2,0,.094,l,lt,0,0,9,0,.055),s.cyl(0,.49,0,.164,.98,2437954,0,0,9),s.link($(0,l-.68,0),$(0,l+.075,1.4),.045,lt),s.link($(0,l,0),$(0,l+.17,n?5:1.9),.064,lt),s.box(0,l+.17,1.85,.54,.146,1.19,2241607),s.box(0,l+.08,1.85,.49,.032,1.08,16770748,0,0,0,1),ke(i,0,l+.025,1.85,"#ffb96a",3.3,.64),n)for(let c of[1.5,4.7]){s.box(0,l-.47,c,.35,1.33,.5,1975856);for(let x of[-1,1])for(let h=0;h<3;h++){let o=l-.09-h*.379;s.cyl(x*.19,o,c,.142,.08,h===0?16724e3:2042158,0,T/2,10,1),h===0&&ke(i,x*.24,o,c,"#ff3018",1.68,.64)}}else for(let c of[-1,1])a.panel(c*.102,2.7,0,.73,.77,15397119,T/2*c,Me(r>24?2:1,4,4));s.finish(115),a.finish(62),Ie(r,e,.29,.29,7,"pole")}function Bo(r,e,t,n,i=1,s=3,a=.6){let l=gt(r,e),c=ue(ce,r,l,e,t),x=new j(c),h=new j(c,"notice"),o=new j(c,"shadow",7);if(n=="barrier"){x.box(0,.18,0,s,.36,a,8161170),x.box(0,(i+.31)/2,0,s,i-.31,a*.58,11645618);for(let f of[-1,1])h.panel(0,i-.22,f*a*.298,s-.11,.28,15460573,f===1?0:T,[0,.501,1,.495]);for(let f of[-1,1])x.box(f*(s/2-.19),i+.043,0,.156,.085,.115,_o,0,0,0,1)}else if(n=="crate"){x.box(0,i/2,0,s,i,a,He([4740195,8082999,4478561]));for(let f of[-1,1]){for(let d of[-1,1])x.box(f*s*.47,i/2,d*a*.47,.103,i,.105,2240315);x.box(0,i/2+f*(i*.5-.064),0,s+.058,.13,a+.061,2765883),h.panel(0,i*.53,f*(a/2+.011),.49,.49,13951470,f>0?0:T,Me(0,4,4)),x.box(f*s*.34,i+.012,0,.085,.017,a,_o)}}else{let f=n=="red"?10372658:2775656,d=new j(c,"freight");x.box(0,i/2,0,s,i,a,f);for(let p of[-1,1]){d.panel(0,i/2,p*(a/2+.048),s-.088,i-.069,n=="red"?13130055:3636119,p>0?0:T);for(let v of[-1,1])x.box(p*(s*.5+.02),i/2,v*a*.225,.071,i-.21,.059,11120039),x.box(p*(s*.5+.025),i*.35,v*a*.22,.091,.081,.303,lt);x.box(0,i/2+p*(i/2-.079),0,s+.14,.158,a+.16,4410706);for(let v of[-1,1])x.box(p*s*.491,i/2,v*a*.49,.14,i,.148,lt);h.panel(0,i*.55,p*(a/2+.06),1.25,1.25,14408425,p>0?0:T,Me(n=="red"?4:7,4,4)),x.box(0,i+.008,p*(a/2-.18),s-.3,.011,.078,_o)}d.finish(95)}o.floor(0,.006,0,s*1.2+1,a*1.3+.64),o.finish(43),x.finish(105),h.finish(72);let u=Ie(r,e,s,a,i+l,n==="barrier"?"vault":"climb",t);return bo.push(u),u}function ld(r){let e=ue(ce,r.x,r.h+.76,r.z),t=new j(e);t.ring(0,0,0,.324,.039,16760118,0,0,6,1),t.box(0,0,0,.25,.25,.095,16772235,0,0,T/4,1),t.finish(90),ke(e,0,0,0,"#ffaa11",1.83,.56),We.push({x:r.x,z:r.z,y:r.h,root:e,got:!1})}function xd(){for(let r of[0,48])for(let e of[-1,1]){let t=new j,n=new j(ce,"shadow",7);for(let i=0;i<5;i++){let s=r+e*9.36,a=-56+i*27.5;for(let l=0;l<5;l++)t.box(s+e*(l-2)*.103,.632,a,.094,.064,1.94,8738880),t.box(s+e*.254,.746+l*.078,a,.057,.068,1.94,7490872);for(let l of[-1,1])t.box(s,.385,a+l*.78,.46,.488,.103,lt),t.box(s+e*.268,.784,a+l*.78,.045,.58,.057,lt);t.cyl(s,.55,a+1.6,.266,.83,3556429,0,0,12),t.cyl(s,.956,a+1.6,.281,.123,lt),t.cyl(s,1.019,a+1.6,.191,.011,1517111),t.cyl(s,.843,a+1.6,.272,.052,14785081),n.floor(s,.152,a+.38,1.39,4.27),Ie(s,a,.63,2,.75,"vault"),Ie(s,a+1.6,.46,.46,1,"climb")}for(let i of[29,-34,61]){let s=$(r+e*10.98,9,i),a=$(r-e*10.98,8.33,i+3.46);for(let l=0;l<2;l++){let c=s.clone();for(let x=1;x<=16;x++){let h=x/16,o=s.clone().lerp(a,h);o.y-=(1.68+l*.35)*4*h*(1-h),o.z+=l*.29,t.link(c,o,.0156,1448739,4),c=o}}}t.finish(70),n.finish(55)}}function hd(){for(let[r,e,t,n]of[[-5,21,-1,0],[5.1,-21,-1,0],[43,-41,1,0],[52.7,54,-1,0],[27,-5,-1,T/2],[-24,5,-1,T/2]]){let i=(s,a,l,c,x)=>Bo(r+s*t*Math.sin(n),e+s*t*Math.cos(n),n,a,l,c,x);i(0,"barrier",.82,2.98,.61),i(2.6,"crate",1.2,1.57,1.57),ld(i(6.6,t>0?"red":"container",2.52,6.24,2.35)),i(11,"crate",.91,1.46,1.46)}for(let[r,e,t]of[[-4.9,39.7,.12],[6.1,16,-.16],[-6.12,-19,.2],[53,-16,0],[43,24,-.26],[-18,-4.4,1.57],[71,4.7,1.6]])Bo(r,e,t,"barrier",.94,2.95,.57);}function bc(){sd(),od(),cd();for(let[r,e]of[[-36,50],[24,26],[84,50]])for(let t of[-1,1])Mo.push(Ie(r,t*46,e,70,44));for(let r of[0,48])for(let e of[-1,1])for(let t of[-1,1]){for(let n=0;n<4;n++)yc(r+e*11,t*(19+16*n),-e*T/2,16,(n+(e>0?2:0)+(r?1:0)+(t>0?0:1))%4);for(let n=0;n<4;n++)Ac(r+e*7.43,t*(n===0?7.46:8+17*n+(e>0?-1:2)),-e*T/2,n===0),Cc(r+e*8.27,t*(16.35+16*n+(e>0?1.8:0)))}for(let r of[-1,1])for(let[e,t,n]of[[-32,42,3],[24,26,2],[80,42,3]])for(let i=0;i<n;i++){let s=e-t/2+(i+.5)*t/n;yc(s,r*11,r>0?T:0,t/n,(i+(r>0?1:0))%4),Cc(s,r*8),Ac(s+t*.29,r*7.45,r>0?T:0)}xd(),hd()}var ud=[["Вектор GT",4.62,36.46,.112,14295856,4.76,2.01,1.34,"sport",1],["Север 4\xD74",-4.9,29.3,3.04,12635611,4.92,2.04,1.86,"suv",0],["Спектр R",4.92,53.8,-.12,1205675,4.55,1.91,1.43,"coupe",2],["Оникс",-4.9,61.2,T,3290177,4.84,1.94,1.5,"sedan",0],["Грань",-4.9,-12.5,.1,1476477,4.06,1.79,1.52,"hatch",0],["Атлас 6",-4.91,-35.4,T,13876864,5.23,1.95,1.78,"wagon",1],["Тайга XL",4.85,-49.1,-.12,4609863,5.39,2.13,1.99,"suv",2],["Мираж",-5.01,-62.2,T,9911138,4.32,1.89,1.32,"sport",2],["Арктур",43.05,13.4,T-.22,4479358,4.63,1.88,1.48,"sedan",2],["Ладога",43.2,39,T+.19,15921640,5.32,2.08,2.18,"van",0],["Искра",43.12,60,.13,15239450,3.93,1.8,1.53,"hatch",1],["Пульсар",52.8,22,0,6505881,4.51,1.95,1.4,"coupe",1],["Риф",52.9,-27,T,10164519,4.76,1.96,1.69,"wagon",2],["Магистраль",43.1,-54.1,T-.19,13686186,5.5,2.18,2.34,"van",1],["Туман",52.98,-62.3,.16,5464948,5.05,1.91,1.51,"sedan",1],["Эхо",-15,4.72,-T/2,16107050,4.22,1.93,1.39,"sport",0],["Дельта",-38,-4.76,T/2+.11,3241376,4.39,1.87,1.64,"hatch",2],["Буря",19,4.9,T/2-.24,3306612,4.9,2.06,1.83,"suv",1],["Кварц",67,-4.85,-T/2,13159377,4.32,1.81,1.41,"coupe",0],["Форсаж",85,4.92,T/2-.15,15093017,4.66,2.11,1.29,"sport",2]],Xe=[],Tr=1316125,Yt=2369842,Fn=10068914,Mc=1977668;function Sc(r,e,t,n,i){let s=[],a=[];for(let c=0;c<e.length;c++){let[x,h,o,u]=e[c];t.forEach(([f,d],p)=>{s.push(f*h,o+d*(u-o),x);let v=c*t.length+p,E=v-t.length;c&&p&&a.push(E-1,v-1,E,v-1,v,E)})}let l=new Ft;l.setAttribute("position",new be(s,3)),l.setIndex(a),l.computeVertexNormals(),r.add(l,0,0,0,1,1,1,n,0,0,0,null,i)}var fd=[[-.001,0],[-.83,.01],[-.94,.09],[-.987,.24],[-1,.66],[-.994,.79],[-.96,.935],[-.89,.991],[-.71,.97],[0,1],[.71,.97],[.89,.991],[.96,.935],[.994,.79],[1,.66],[.987,.24],[.94,.09],[.83,.01],[.001,0]],dd=[[-.001,0],[-.96,0],[-.993,.1],[-.846,.83],[-.788,.955],[-.6,.986],[0,1],[.6,.986],[.788,.955],[.846,.83],[.993,.1],[.96,0],[.001,0]];function So(r,e){let[t,n,i,s,a,l,c,x,h,o]=r,u=l/2,f=c/2,d=h==="sport"||h==="coupe",p=h==="suv"||h==="van",v=h==="van",E=p||h==="wagon"||h==="hatch",m=x*(v?.54:p?.63:.656),g=p?.245:.151,y=p?.414:d?.342:.335,C=v?-.81:h==="sport"?-.60:h==="coupe"?-.58:p?-.69:-.65,A=v?.96:h==="suv"?.90:h==="hatch"?.93:h==="wagon"?.95:h==="sport"?.64:h==="coupe"?.76:.85,B=C+(v?.18:d?.47:p?.33:.38),_=A-(v?.065:h==="suv"?.13:h==="wagon"?.14:h==="hatch"?.25:h==="sport"?.40:h==="coupe"?.41:.40),b=ue(ce,n,0,i,s),M=new j(b),S=new j(b),w=new j(b),P=new j(b),O=new j(b,"plates");b.userData.auto=!0,Sc(M,[[-u,.001,g+.09,m*.81],[-u*.999,f*.71,g+.052,m*.815],[-u*.968,f*.94,g+.035,m*.875],[-u*.899,f*.987,g,m*.925],[-u*.745,f,g,m*.992],[-u*.52,f*.985,g,m],[-u*.3,f*.958,g,m*.99],[.23*u,f*.963,g,m*1.03],[.56*u,f,g,m*1.054],[.76*u,f,g,m*1.058],[.92*u,f*.987,g+.018,m*1.02],[.984*u,f*.93,g+.055,m*.98],[u,f*.77,g+.078,m*.964],[u*.999,.001,g+.078,m*.964]],fd,a,2);let R=m*.914,W=f*(v?.99:p?.945:h==="sport"?.875:.925);Sc(M,[[u*C,.001,R,R+.022],[u*C,W*.977,R,m],[u*(C+B)*.5,W*.992,R,m+(x-m)*.55],[u*B,W,R,x-.034],[u*(B+.073),W*.996,R,x],[u*(_-.073),W*.996,R,x],[u*_,W,R,x-.035],[u*(_+A)*.5,W*.99,R,m+(x-m)*.58],[u*A,W*.997,R,m*1.05],[u*A,.001,R,m]],dd,Mc,3);let Q=(_-B)*u+.114,ne=(_+B)*u*.5;const Gt=h==="sport"?.046:h==="coupe"?.093:.121,Gl=v?0xd4e8f3:p?0x8db7ce:0xb1d1e4;M.rounded(0,x-.038,ne,W*1.63,.105,Q,.051,d&&o===2?Yt:a,0,0,0,2),M.box(0,g+.05,0,f*1.91,.132,u*1.91,Yt);for(let V of[-1,1]){let q=f*V;M.link($(q*.887,m*.96,C*u),$(q*.733,x-.045,B*u),.044,a,6,2),M.link($(q*.894,m,A*u),$(q*.724,x-.047,_*u),E?.061:.071,a,6,2);let Ae=u*(d?.169:-.003);M.link($(q*.926,R,Ae),$(q*.745,x-.035,Ae+.081),d?.039:.061,Yt,6),S.link($(q*.939,R+.033,C*u),$(q*.95,R+.064,A*u),.016,Fn,5,2),S.box(q*.97,g+.061,0,.063,.104,u*1.07,1843240);for(let G=0;G<(d?1:2);G++){let D=Ae+G*u*.436;S.box(q*(G?.997:.969),m*.786,D-.134,.041,.046,.202,o?Fn:Yt,0,0,0,2),S.box(q*(G?.99:.96),m*.535,D,.007,m*.634,.014,1776420)}if(S.link($(q*.858,m*1.05,u*C+.46),$(q*1.035,m*1.125,u*C+.4),.041,Yt),S.rounded(q*1.058,m*1.128,u*C+.4,.237,.135,.184,.062,a,.35*V,0,0,2),S.box(q*1.061,m*1.134,u*C+.484,.186,.08,.019,Mc,.35*V,0,0,3),(p||h==="wagon")&&S.box(q*.58,x+.052,ne,.051,.069,Q*.95,Yt),S.link($(q*.902,R+.041,C*u+.02),$(q*.748,x-.046,B*u),.019,1514536,6),S.link($(q*.748,x-.057,B*u),$(q*.748,x-.057,_*u),.018,1514536,5),S.link($(q*.94,m*.921,u*A),$(q*.752,x-.052,_*u),.026,1514536,5),S.link($(q*.865,m*.977,u*A+.004),$(q*.725,x-.05,_*u),.015,1317155,5),S.box(q*.979,g+.132,.003,.026,.032,u*.97,o===2?Fn:3290177),S.box(q*.969,m*.694,.091,.011,.013,u*.867,5396072),d){S.box(q*.957,m*.52,u*.37,.067,.199,.324,2501172,0,.1);for(let G=0;G<3;G++)S.box(q*.997,m*.46+.045*G,u*.37,.015,.013,.26,7500404)}let J=m*.792;
S.link($(q*.735,x-.042,B*u+.05),$(q*.825,(x+m)*.5,C*u*.55+B*u*.45),.013,Gl,5,3),
S.link($(q*.729,x-.043,_*u-.05),$(q*.844,(x+m)*.5,A*u*.56+_*u*.44),.011,Gl,5,3),
S.link($(q*.96,m*.715,-u*.77),$(q*.974,m*.766,u*.76),.018,Gl,5,2);
if(p){for(let k of [-1,1])S.rounded(q*.964,m*.42,k*u*.626,.135,.17,.81,.062,Yt,0,0,0,2)}
if(v||h==="wagon")S.rounded(q*.515,x+.039,ne,.095,.089,Q*.83,.043,Fn,0,0,0,2);
if(h==="hatch")S.rounded(0,x-.093,u*.84,f*1.34,.075,.19,.035,Yt,0,0,0,2);
if(d){S.rounded(q*.467,m*.379,-u*.982,.39,.122,.084,.046,Yt,-V*.32,0,-V*.11,2);S.rounded(q*.715,m*.534,u*.986,.197,.082,.046,.026,Fn,V*.14,0,0,2)}M.box(q*.667,J,u*.994,.53,.172,.074,2559772,V*.126),P.box(q*.667,J+.023,u*1.008,.52,.057,.032,16722234,V*.14,0,0,1);for(let G=0;G<3;G++)P.box(q*(.789-G*.117),J-.011,1.009*u+(G-1)*.018,.043,.095,.037,16735563,V*.13,0,V*.27,1);o===1&&P.box(q*.97,J+.038,u*.92,.038,.061,.32,16720423,-V*.19,0,0,1),M.box(q*.637,m*.665,-u*.986,.548,.154,.095,2438212,-V*.176),P.rounded(q*.63,m*.69,-u*1.004,d?.563:.496,Gt,.049,.023,15138047,-V*.195,0,d?V*.08:0,1),P.box(q*.868,m*.648,-u*.987,.063,.142,.042,14547711,-V*.24,0,-V*.25,1),ke(b,q*.671,J,u*1.031,"#ff1624",1.64,.8),ke(b,q*.635,m*.683,-u*1.031,"#bcf5ff",1.98,.65),S.cyl(q*.668,g+.12,u*.978,.091,.245,Fn,T/2,0,12,2),S.cyl(q*.668,g+.12,u*.983,.067,.247,Tr,T/2,0,12),d&&o!==0&&S.box(q*.59,m*1.04,u*.835,.058,.158,.22,Yt);for(let G of[-1,1]){let D=u*(G>0?.631:-.645),F=y;M.cyl(q*.905,F,D,F,.252,Tr,0,T/2,18),M.cyl(q*1.038,F,D,F*.711,.026,3356483,0,T/2,16,2),S.ring(q*.996,F,D,F*.978,.031,Tr,0,T/2,18),S.ring(q*1.053,F,D,F*.756,.018,Fn,0,T/2,18,2),S.cyl(q*1.062,F,D,F*.181,.035,7567488,0,T/2,10,2),w.box(q*1.056,F+.012,D-F*.452,.023,F*.64,.079,13446178);let U=[8,5,11][o];for(let z=0;z<U;z++){let H=T*2*z/U;w.box(q*1.074,F+F*.428*Math.cos(H),D+F*.428*Math.sin(H),.024,F*.687,o===1?.051:.029,o===0?12634316:8489107,0,H+.16*G,0,2)}}}S.box(0,m*.629,u+.014,1.43*f,.016,.02,1646376),S.box(0,m*.37,u+.023,.736,.028,.012,Fn);for(let V=-3;V<=3;V++)S.box(V*.157,g+.091,u*.999,.032,.144,.186,1515305,0,-.116);o!==0&&P.box(0,m*.812,u*1.008,1.03*f,.039,.037,16722231,0,0,0,1),d&&o!==0&&S.rounded(0,m*1.153,u*.86,1.84*f,.057,.269,.027,Yt,0,-.116,0,2),M.box(0,m*.492,-u*.998,1.096*f,.33,.079,1185825);for(let V=0;V<4;V++)S.box(0,m*.373+.061*V,-u*1.016,1.067*f,.016,.018,5592674);M.box(0,g+.081,u*.971,f*1.82,.123,.234,1514535),S.box(0,m*.475,u+.024,.584,.153,.045,Yt),O.panel(0,m*.475,u+.049,.553,.125,14475241,0,Me(e,4,8)),O.panel(0,m*.472,-u-.061,.553,.127,14737382,T,Me(e,4,8)),S.box(0,m*.706,u+.023,.104,.074,.026,Fn,0,0,T/4,2),M.finish(112),S.finish(26),w.finish(26),P.finish(90),O.finish(26);let L=ue(ce,n,.027,i,s),re=new j(L,"shadow",7);re.floor(0,0,0,c*1.76,l*1.38),re.floor(0,.002,0,c*1.27,l*1.15),re.finish(62);let te=ue(ce,n,-.095,i,s),Y=new j(te);Y.rounded(0,m*.49,0,c,m*.92,l,.186,2434609),Y.rounded(0,m*.968,.15,c*.79,x*.425,l*.56,.23,1777704);for(let V of[-1,1]){Y.box(V*f*.91,m*.93,-.2,.059,.074,l*.56,1316636,0,V*.21);for(let q of[-1,1])Y.cyl(V*f*.91,y-.04,u*q*.63,y,.26,Tr,0,T/2,13)}Y.box(0,m*.93,-u*.741,c*.84,.092,u*.58,3289402,.013,-.27);for(let V=0;V<7;V++){let q=-1+V*.33;Y.box(q*f*.71,m*.906,.03,.021,.032,l*.51,5260350,q*.26,q*.22)}for(let V of[-1,1]){Y.box(.593*f*V,m*.628,u*.999,.5,.122,.042,1119516,.14*V),Y.box(0,m*.53,u*V,.58,.16,.022,4999501),Y.cyl(f*V*.66,.229,u*.98,.093,.259,5591898,T/2,0,10),Y.box(f*V*.99,m*.388,0,.022,.087,u*1.07,4144452);for(let q of[-1,1])Y.cyl(f*V*1.04,y-.04,u*q*.63,y*.57,.035,5590858,0,T/2,8)}Y.finish(110),te.visible=!1;let pe=ue(ce,n,.18,i,s),xe=new j(pe);xe.ring(0,0,0,1.06,.027,16737320,T/2,0,28,1),xe.ring(0,0,0,1.21,.016,16760637,T/2,0,28,1),xe.finish(90);for(let V of[-1,1])ke(pe,V*1.076,0,0,"#ff4010",2,.82);return pe.visible=!1,{id:e,name:t,style:h,trim:o,x:n,z:i,h:x,root:b,shadow:L,wreck:te,pulse:pe,state:0,body:Ie(n,i,c+.06,l,x,"car",s),yaw:s,age:0}}function Dc(){ct("plates",1024,512,r=>{r.fillStyle="#fffcf2",r.fillRect(0,0,1024,512),r.font="44px OS, sans-serif",r.textAlign="center";for(let e=0;e<21;e++){let t=e%4*256,n=Math.floor(e/4)*64;r.fillStyle="#202632",r.fillText(e===20?"BARON  07":["М","А","В","Х","С"][e%5]+(145+e*37)+" РТ | 07",t+128,n+51,223)}}),ud.forEach((r,e)=>Xe.push(So(r,e)))}var Zt=2106931,Fc=2238518,Ne=1317155,Do=4542568,si=16412185,Fo=16755765,wo=15197915,wc=12141339;function Tc(){let r=ue(),e=ue(r,0,.91,0),t=ue(e),n=ue(t,0,.635,-.043),i=[],s=new j(e);s.loft([[-.128,.01,.01],[-.098,.177,.122],[-.032,.201,.147],[.046,.186,.134],[.09,.16,.12]],Zt,14,0,.022),s.finish(),s=new j(t),s.loft([[-.04,.205,.152],[0,.211,.157],[.035,.194,.151]],Ne),s.loft([[.014,.196,.146],[.045,.226,.173],[.1,.22,.163],[.13,.205,.16],[.162,.222,.168],[.201,.211,.153],[.31,.228,.151,-.012],[.429,.262,.166,-.026],[.49,.253,.156,-.031],[.558,.215,.132,-.04],[.594,.123,.114,-.051],[.601,.03,.03,-.05]],si,20,0,.021),s.loft([[.417,.263,.165,-.026],[.487,.27,.169,-.026],[.534,.253,.143,-.04],[.58,.166,.134,-.044],[.599,.103,.101,-.053]],Fc,18,0,.02),s.loft([[.02,.216,.162],[.041,.223,.171],[.066,.229,.171]],wc,16,0,.02),s.box(0,.27,-.191,.022,.484,.02,Ne,0,-.055);for(let f of[-1,1])s.link($(f*.109,.12,-.146),$(f*.187,.29,-.119),.009,wc,5),s.link($(f*.132,.44,.118),$(f*.192,.519,.03),.039,Ne,7),s.link($(f*.19,.503,.024),$(f*.172,.41,-.142),.032,Zt),s.link($(f*.172,.41,-.142),$(f*.14,.16,-.122),.029,Ne),s.link($(f*.15,.177,.116),$(f*.199,.185,.049),.038,Zt),s.box(f*.145,.085,.136,.049,.097,.022,1909034,0,0,-.15*f);s.rounded(0,.323,.174,.339,.421,.164,.066,Ne,0,-.061,0,0,2),s.rounded(0,.298,.247,.302,.29,.066,.032,2962754,0,-.058),s.rounded(0,.172,.252,.281,.107,.079,.031,1843756,0,-.058);for(let f of[-1,1])s.box(f*.122,.283,.285,.009,.121,.011,Do),s.box(f*.052,.353,.288,.121,.029,.009,wo,0,0,f*.46,1),s.box(f*.041,.303,.289,.091,.024,.009,Fo,0,0,f*.46,1),s.box(f*.103,.175,.294,.023,.082,.01,Do);s.box(-.008,.185,.296,.127,.011,.008,12370103),s.box(.095,.408,.279,.032,.066,.017,si);for(let f of[-1,1]){s.rounded(f*.174,.262,.19,.057,.16,.08,.019,Zt),s.box(f*.174,.282,.235,.047,.024,.024,Fo);for(let d=0;d<6;d++)s.box(f*.132,.225+d*.035,.284,.008,.014,.006,12627342);s.box(f*.096,.478,.248,.082,.021,.027,6910333,0,0,f*.11),s.link($(f*.134,.41,.237),$(f*.174,.373,.213),.008,12041674),s.box(f*.158,.073,.127,.067,.054,.06,3290434)}s.box(0,.248,.289,.13,.06,.008,1383719);for(let[f,d,p,v]of[[-.025,0,.033,.007],[-.025,-.036,.033,.007],[-.041,-.018,.006,.04],[-.009,-.018,.006,.04],[.023,0,.035,.007],[.039,-.018,.007,.04]])s.box(f,.265+d,.295,p,v,.006,wo,0,0,0,1);s.finish(),s=new j(n),s.loft([[-.145,.133,.125,.061],[-.097,.181,.183,.052],[-.044,.161,.163,.042],[.021,.141,.136,.038]],Zt,18,0,.055),s.loft([[-.076,.125,.132,.02],[-.013,.152,.158,.019],[.076,.155,.171,.008],[.158,.148,.161,0],[.212,.127,.139,.008],[.258,.085,.105,.017],[.28,.032,.048,.027],[.279,.001,.001,.029]],Fc,20,0,.017),s.loft([[-.053,.145,.143,.019],[-.029,.146,.161,.016],[-.008,.149,.158,.019]],Ne,17,0,.023),s.ball(0,.089,-.121,.121,.14,.071,Ne,0,12),s.rounded(0,.105,-.18,.216,.063,.045,.02,2568766,0,.088,0,3),s.box(0,.12,-.207,.158,.007,.008,16165191,0,0,0,1);for(let f of[-1,1])s.link($(f*.104,-.041,-.102),$(f*.144,.145,-.079),.012,3292493,5),s.link($(f*.139,.145,-.078),$(f*.068,.251,-.031),.01,3488583,5);s.link($(0,.008,.181),$(0,.131,.172),.005,4409945,5),s.link($(0,.131,.172),$(0,.235,.137),.005,4278103,5);
for(let f of [-1,1]){
 s.link($(f*.123,.014,.115),$(f*.112,.113,.132),.006,0x405169,6)
 s.link($(f*.112,.113,.132),$(f*.078,.212,.118),.005,0x506273,6)
 s.link($(f*.078,.212,.118),$(f*.039,.261,.084),.004,0x405169,6)
 s.rounded(f*.149,.063,.023,.024,.094,.069,.011,0x2a3445)
 s.box(f*.148,.065,.057,.018,.036,.01,0xff8637,0,0,0,1)
 for(let stitch=0;stitch<5;stitch++)s.box(f*(.116-stitch*.006),.115+.018*stitch,.135-stitch*.003,.005,.009,.006,0x8e9da8)
}
s.rounded(0,.039,.181,.116,.044,.014,.005,0x28303a)
s.box(0,.041,.19,.075,.009,.008,0xef8839,0,0,0,1)
// Curved piping and stitching keep the runner readable from the rear camera.
for(const side of [-1,1]){
 s.link($(side*.10,.167,.102),$(side*.125,.235,.133),.006,0xc58244,7);
 s.link($(side*.125,.235,.133),$(side*.118,.292,.118),.004,0xc58244,7)
}
s.finish();for(let f of[-1,1]){let d=ue(t,f*.246,.463,-.018),p=ue(d,0,-.319,0),v=ue(e,f*.108,-.023,0),E=ue(v,0,-.409,0),m=ue(E,0,-.382,0);i.push({s:f,arm:d,fore:p,thigh:v,shin:E,shoe:m}),s=new j(d),s.loft([[-.362,.054,.068],[-.316,.088,.09],[-.245,.082,.098],[-.218,.094,.1],[-.11,.105,.122],[-.026,.117,.127],[.057,.092,.098],[.086,.03,.056],[.086,.001,.001]],si,13,0,.031),s.loft([[-.193,.104,.116],[-.17,.102,.115]],Zt,12),s.loft([[-.152,.107,.116],[-.127,.106,.12]],wo,12),s.box(f*.101,-.056,0,.022,.088,.12,Zt),s.box(f*.116,-.056,.009,.008,.021,.082,Fo,0,.02,0),s.finish(),s=new j(p),s.loft([[-.277,.062,.063],[-.232,.076,.079],[-.213,.068,.071],[-.184,.079,.073],[-.1,.083,.097],[-.037,.091,.099],[.022,.076,.079]],si,12,0,.036),s.cyl(0,-.239,0,.076,.085,Ne,0,0,12),s.cyl(0,-.202,0,.077,.022,Do),s.ball(0,-.309,0,.062,.104,.066,Zt,0,9),s.ball(-f*.041,-.312,-.043,.029,.061,.035,Ne,0,7),s.box(f*.055,-.321,0,.018,.064,.078,Ne);for(let g=0;g<3;g++)s.box(f*.058,-.31-g*.016,-.021,.015,.009,.071,4278362);f>0&&(s.rounded(0,-.394,-.073,.099,.272,.106,.023,Ne),s.box(0,-.434,-.127,.082,.192,.021,4413037),s.box(0,-.49,-.14,.033,.08,.017,6154751,0,0,0,1),s.cyl(0,-.531,-.074,.039,.017,5961727,0,0,8,1)),s.finish(),s=new j(v),s.loft([[-.456,.061,.061],[-.398,.087,.089],[-.36,.091,.086],[-.302,.086,.102],[-.249,.106,.114],[-.151,.114,.125],[-.044,.112,.131],[.041,.091,.101]],2502203,14,0,.032),s.loft([[-.146,.121,.138],[-.103,.123,.136]],Ne,12),s.rounded(f*.09,-.231,0,.083,.178,.166,.029,Ne),s.box(f*.128,-.19,0,.017,.058,.164,3489097),s.box(f*.092,-.234,.091,.046,.023,.006,si),s.finish(),s=new j(E),s.loft([[-.417,.065,.067],[-.366,.071,.071],[-.32,.081,.083],[-.274,.072,.077],[-.16,.087,.103,.016],[-.113,.092,.1,.009],[-.06,.078,.082],[0,.089,.095],[.048,.074,.073]],Zt,13,0,.034),s.rounded(0,-.02,-.074,.146,.167,.061,.026,Ne),s.cyl(0,-.333,0,.077,.05,Ne,0,0,10),s.finish(),s=new j(m),s.rounded(0,-.046,-.06,.163,.133,.319,.052,2435897,0,0,0,0,2),s.rounded(0,-.083,-.064,.176,.059,.342,.025,13882576),s.box(0,-.032,.097,.12,.028,.012,si);for(let g=0;g<4;g++)s.box(0,.032-g*.007,-.09-g*.021,.115,.008,.009,9544108);for(let g=0;g<6;g++)s.box(0,-.108,-.19+g*.046,.159,.016,.018,Ne);s.rounded(0,.004,-.043,.152,.1,.186,.035,Ne),s.finish()}let a=ue(),l=new j(a,"shadow",7);l.floor(0,0,0,1.08,1.47),l.floor(0,.002,0,.76,.67),l.finish();let c=0,x=0,h=0,o=0;function u(f,d,p){let v=Math.hypot(f.vx,f.vz),E=K(v/4.7),m=K((v-3)/4);x=Ve(x,f.ground?E:0,1-Math.exp(-d*13)),h+=d*2.7,c+=d*(5+v*1.41)*K(v*2),v>.86&&f.ground&&Math.sign(Math.cos(c))!==o&&(o=Math.sign(Math.cos(c)),p(m));let g=f.bend,y=f.trick?Math.sin(f.trick.t*T):0,C=f.install?Math.sin(T*f.install.t):0,A=!f.ground&&!f.trick?K(.65+f.vy*.08,.37,1):0,B=f.trick?.type==="climb"?y:0;r.position.set(f.x,f.y,f.z),r.rotation.y=f.face,a.position.set(f.x,f.floor+.032,f.z),a.scale.setScalar(1+K(f.y-f.floor)*.16),e.position.y=.92+Math.sin(h)*.005+x*(.035*Math.cos(2*c)-.04)-g*.19-C*.37-.16*y,e.rotation.y=.118*Math.sin(c)*x,t.rotation.set(-.04-.105*x-.18*m-.24*A-.48*y-.72*C-.46*g,-e.rotation.y*2,.032*Math.sin(c)*x+.12*C),n.rotation.x=-t.rotation.x*.66-.045+Math.sin(h)*.023;for(let{s:_,arm:b,fore:M,thigh:S,shin:w,shoe:P}of i){let O=Math.sin(c)*_,R=Math.max(0,Math.cos(c)*_);S.rotation.x=.056+x*(O*(.57+m*.28)+.225)+g*.65+C*(_>0?1.32:.42)+A*(_>0?1.21:.03)+y*(_>0?1.51:.885),S.rotation.z=_*(.098-.063*x+.16*C+.23*y),w.rotation.x=-.142-x*(.05+R*(.92+m*.63))-1.19*g-C*1.43-A*(_>0?.86:1.04)-y*1.14,P.rotation.x=-(S.rotation.x+w.rotation.x)*.71-.38*R*x,b.rotation.z=_*(.132+.055*x+.68*A+.2*y+.015*Math.sin(h)),b.rotation.x=-.141+x*(-O*(.61+m*.32)-.18)+A*(_>0?-.63:1.31)+y*.41+B*1.24+C*(_>0?.91:.58)+g*.57,M.rotation.x=.275+x*(.69+.55*m-.15*O)+A*.52+.32*y;let W=K((f.aim||0)*6);W&&(b.rotation.x=Ve(b.rotation.x,(_>0?1.42:.91)-t.rotation.x,W),b.rotation.z=Ve(b.rotation.z,_>0?.05:.28,W),M.rotation.x=Ve(M.rotation.x,_>0?.23+Math.max(0,f.aim-.35):.81,W))}}return u}var Pc=["#ffbe61","#ff541a","#edfaff","#ff951d"],Pr=$(),It=$(),Rc=$();function wn(r,e,t){let n=.5*t/Math.tan(r.fov*T/360);return(i,s,a)=>{Pr.set(i,s,a).applyMatrix4(r.matrixWorldInverse);let l=-Pr.z,c=n/Math.max(.061,l);return{x:e*.5+Pr.x*c,y:t*.5-Pr.y*c,s:c,d:l}}}function To(r,e){if(ce.userData.zone)return!1;let t=e.x-r.x,n=e.z-r.z;for(let i of Mo){let s=(i.x-i.w-r.x)/(t||1e-5),a=(i.x+i.w-r.x)/(t||1e-5),l=(i.z-i.d-r.z)/(n||1e-5),c=(i.z+i.d-r.z)/(n||1e-5);if(Math.max(0,Math.min(s,a),Math.min(l,c))<Math.min(.989,Math.max(s,a),Math.max(l,c)))return!0}return!1}function Ic(r,e){let t=document.createElement("canvas");t.width=t.height=r;let n=t.getContext("2d");return e(n,r),t}var kc=new Map;function it(r,e,t,n,i,s,a){if(n<.5||i<.5||a<=0)return;let l=kc.get(s);l||(l=Ic(160,(c,x)=>{let h=c.createRadialGradient(x/2,x/2,0,x/2,x/2,x/2);for(let[o,u]of[[0,"ff"],[.065,"b2"],[.17,"69"],[.4,"26"],[.71,"08"],[1,"00"]])h.addColorStop(o,s+u);c.fillStyle=h,c.fillRect(0,0,x,x)}),kc.set(s,l)),r.globalAlpha=K(a),r.drawImage(l,e-n/2,t-i/2,n,i)}function Ti(r){return Ic(192,(e,t)=>{for(let n=0;n<220;n++){let i=X()*6.28,s=X()**.59*.34,a=Math.cos(i)*s+.5,l=Math.sin(i)*s+.5,c=(.077+X()*.18)*(1-s*1.52),x=e.createRadialGradient(a*t,l*t,0,a*t,l*t,c*t);if(r)x.addColorStop(0,s<.17?"#fff5b4":"#ffaf3e"),x.addColorStop(.4,"#ff6303dc"),x.addColorStop(1,"#c71a0000");else{let h=Math.floor((1-l)*57+X()*20);x.addColorStop(0,`rgba(${h+6},${h+4},${h+9},.73)`),x.addColorStop(.62,`rgba(${h+6},${h+4},${h+8},.4)`),x.addColorStop(1,"rgba(24,22,33,0)")}e.fillStyle=x,e.fillRect(0,0,t,t)}})}var Rr=class{constructor(e){this.canvas=e,this.g=e.getContext("2d"),this.particles=[],this.parts=[],this.flash=0,this.shake=0,this.soundOn=!0,this.audio=null,this.t=0,this.smoke=[Ti(!1),Ti(!1),Ti(!1)],this.fire=[Ti(!0),Ti(!0)];for(let t=0;t<21;t++){let n=ue(),i=new j(n);t===0||t===1?(i.ring(0,0,0,.225,.083,2169891,0,0,15),i.cyl(0,0,0,.15,.092,4606293,T/2,0,9)):i.box(0,0,0,.12+X()*.48,.029+X()*.06,.09+X()*.29,He([1514273,4342347,7960694,2236201])),i.finish(79),n.visible=!1,this.parts.push({root:n})}}reset(){this.burst=null,this.particles=[],this.parts.forEach(e=>e.root.visible=!1),this.flash=this.shake=0}enable(){if(this.soundOn)try{if(!this.audio){let e=this.audio=new(window.AudioContext||window.webkitAudioContext);this.master=e.createGain(),this.master.gain.value=.54,this.master.connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let t=this.noise.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1}this.audio.state==="suspended"&&this.audio.resume().catch(()=>{})}catch{}}mute(){this.soundOn=!this.soundOn,this.soundOn&&this.enable(),this.master&&(this.master.gain.value=this.soundOn?.54:0)}note(e,t,n,i,s=!1,a=0){if(!this.soundOn||!this.audio||!this.master)return;let l=this.audio,c=l.currentTime+a,x=l.createGain(),h,o;if(s){h=l.createBufferSource(),h.buffer=this.noise;let u=l.createBiquadFilter();u.type="lowpass",u.Q.value=.74,o=u.frequency,h.connect(u),u.connect(x)}else h=l.createOscillator(),o=h.frequency,h.connect(x);o.setValueAtTime(e,c),o.exponentialRampToValueAtTime(t,c+n),x.gain.setValueAtTime(1e-4,c),x.gain.linearRampToValueAtTime(i,c+.008),x.gain.exponentialRampToValueAtTime(1e-4,c+n),x.connect(this.master),h.start(c),h.stop(c+n+.018)}sound(e){e==="arm"&&(this.note(300,970,.22,.21),this.note(1450,680,.19,.09,!1,.23)),e==="land"&&(this.note(840,150,.27,.39,!0),this.note(97,48,.22,.17)),e==="hop"&&this.note(1800,369,.31,.14,!0),e==="step"&&(this.note(1500+X()*600,216,.147,.13,!0),this.note(92+X()*20,38,.103,.08))}chime(){this.note(623,623,.27,.18),this.note(934,934,.38,.16,!1,.118)}blast(e,t){this.flash=1,this.shake=K(11/(t+2)),this.burst={x:e.x,y:.75,z:e.z,age:0},this.note(155,24,1.52,1.02),this.note(8e3,190,.56,.8,!0),this.note(630,48,1.94,1.18,!0,.078);for(let n=0;n<6;n++)this.note(2100+X()*6700,160,.145,.42,!0,.13+X()*.48);for(let n of this.parts){let i=X()*T*2,s=X()*7.8+1.4;n.root.visible=!0,n.root.position.set(e.x+X()-.5,.58+X(),e.z+X()-.5),n.v=$(Math.cos(i)*s,X()*8.6+3,Math.sin(i)*s),n.spin=$(X()*16,X()*12,X()*13),n.t=0}for(let n=0;n<140;n++){let i=X()*2*T,s=n<86?"spark":n<116?"fire":"smoke",a=X()*(s==="spark"?14:s==="fire"?5.4:2.33);this.particles.push({x:e.x+X()*1.7-.85,y:.42+X(),z:e.z+X()*1.9-.95,vx:Math.cos(i)*a,vy:X()*(s==="spark"?13:5.4)+2,vz:Math.sin(i)*a,t:-X()*(s==="smoke"?1.5:.11),life:s==="spark"?.79+X()*.94:s==="fire"?.49+X()*.91:3.26+X()*3.24,type:s,img:s==="smoke"?He(this.smoke):He(this.fire),size:X()*1.72+1.4,col:He(Pc)})}for(let n=0;n<37;n++)this.particles.push({type:"fire",img:He(this.fire),size:X()*1.1+.63,x:e.x+X()*1.7-.85,z:e.z+X()*2.5-1.25,y:.83,vx:.14,vy:1.55+X(),vz:.07,t:-X()*3.71,life:X()*.45+.49})}tower(e,t=1,n=!1){n?(this.flash=.38,this.shake=.38,this.note(117,29,1.63,.65),this.note(1323,62,1.39,.69,!0)):this.blast(e,12);for(let i=0;i<(n?46:123);i++){let s=i%4===0?"spark":i%3===0?"smoke":"fire",a=Math.random()*T*2,l=Math.random()*8*t,c=s==="smoke";this.particles.push({type:s,x:e.x+Math.cos(a)*l,y:(.2+Math.random()*14)*t,z:e.z+Math.sin(a)*l,vx:Math.cos(a)*l*1.35,vy:(4+Math.random()*(s==="spark"?14:8))*t,vz:Math.sin(a)*l*1.35,t:-Math.random()*(c?2.36:1.04),life:c?5.39:1.1+Math.random()*1.34,img:He(c?this.smoke:this.fire),size:(5+Math.random()*8)*t,col:He(Pc)})}}update(e){this.t+=e,this.flash=Math.max(0,this.flash-e*3.48),this.shake=Math.max(0,this.shake-e*1.84),this.burst&&(this.burst.age+=e);for(let t of this.parts)if(t.root.visible){t.t+=e;let n=t.root.position,i=t.root.rotation;t.v.y-=13.8*e,n.addScaledVector(t.v,e),i.x+=t.spin.x*e,i.y+=t.spin.y*e,i.z+=t.spin.z*e;let s=gt(n.x,n.z)+.094;n.y<s&&(n.y=s,t.v.y=-t.v.y*.39,t.v.x*=.69,t.v.z*=.69,t.spin.multiplyScalar(.67)),t.t>4.8&&(t.root.visible=!1)}this.particles=this.particles.filter(t=>(t.t+=e,t.t<0?!0:(t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.type==="spark"?(t.vy-=15*e,t.y<0&&(t.y=0,t.vy*=-.42)):(t.vx*=Math.exp(-1.85*e),t.vz*=Math.exp(-1.85*e),t.vy*=Math.exp(-e*.39)),t.t<t.life)))}draw(e,t,n,i){let s=this.g,a=wn(e,t,n);s.clearRect(0,0,t,n),s.globalCompositeOperation="lighter";for(let c of ri){if(!c.parent.visible||c.zone!==void 0&&c.zone!==(ce.userData.zone||0))continue;It.copy(c.point).applyMatrix4(c.parent.matrixWorld);let x=a(It.x,It.y,It.z);if(x.d<1.6||x.d>66||x.x<-80||x.x>t+80||x.y<-130||x.y>n||To(e.position,It)||c.parent.userData.auto&&(Rc.copy(e.position).sub(It).applyQuaternion(c.parent.quaternion.clone().invert()),Math.sign(Rc.z)!==Math.sign(c.point.z)))continue;let h=c.power*K((72-x.d)/45),o=Math.min(x.s*c.size,n*.71);if(it(s,x.x,x.y,o,o,c.color,h),h>.32&&it(s,x.x,x.y,o*1.28,o*.068,c.color,h*.76),It.y>5&&It.y<8){let u=a(It.x,.02,It.z);it(s,u.x,u.y,x.s*1.8,x.s*.81,c.color,.155)}}let l=a(e.position.x-5.3,e.position.y+7.86,e.position.z-108);if(!i.zone&&l.d>45&&l.x>0&&l.x<t&&l.y>0&&l.y<n){let c=e.position.x-1.42,x=e.position.z;(Math.abs(c)<8.6||Math.abs(c-48)<8.6)&&x>-59&&(it(s,l.x,l.y,n*.56,n*.48,"#ff9348",.52),it(s,l.x,l.y,n*.73,n*.083,"#ffc079",.24))}if(this.burst?.age<.85){let c=this.burst,x=a(c.x,c.y,c.z);if(x.d>.4&&!To(e.position,c)){let h=1-c.age/.85,o=x.s*(3+7*(1-h));it(s,x.x,x.y,o*1.79,o*1.73,"#ff8222",h),it(s,x.x,x.y,o*3,o*.29,"#ffe9b0",h*.96);let u=a(c.x,.06,c.z);s.lineWidth=1+3*h,s.strokeStyle="#ffcb85",s.globalAlpha=h*.56,s.beginPath(),s.ellipse(u.x,u.y,o*(1-h),o*(1-h)*.16,0,0,T*2),s.stroke()}}for(let c of this.particles){if(c.t<0)continue;let x=a(c.x,c.y,c.z);if(x.d<.4||x.d>205||!i.cut&&To(e.position,c))continue;let h=c.t/c.life;if(c.type==="spark"){let o=a(c.x-c.vx*.028,c.y-c.vy*.028,c.z-c.vz*.028);s.globalCompositeOperation="lighter",s.globalAlpha=1-h,s.strokeStyle=c.col,s.lineWidth=K(x.s*.016,1,3),s.beginPath(),s.moveTo(x.x,x.y),s.lineTo(o.x,o.y),s.stroke()}else{let o=c.type==="fire",u=x.s*c.size*(o?.62+Math.sin(T*h)*.69:.46+h*1.3);s.globalCompositeOperation=o?"lighter":"source-over",s.globalAlpha=K((o?.96:.61)*Math.min(1,h*9)*(1-h)),u>3*n&&(u=3*n),s.save(),s.translate(x.x,x.y),s.rotate(h*c.vx+c.z*.025),s.drawImage(c.img,-u/2,-u*.53,u,u*1.06),s.restore()}}if(s.globalCompositeOperation="source-over",s.globalAlpha=1,i.p.injured>5.3){let c=s.createRadialGradient(t/2,n/2,n*.2,t/2,n/2,t*.56);c.addColorStop(0,"#ff240000"),c.addColorStop(1,"#fa2600c9"),s.fillStyle=c,s.globalAlpha=K((i.p.injured-5.3)*1.3),s.fillRect(0,0,t,n),s.globalAlpha=1}}};var kr=(r,e)=>Math.hypot(r.x-e.x,r.z-e.z),Lc=r=>Math.atan2(Math.sin(r),Math.cos(r)),Ir=()=>({x:1.75,y:0,z:42,vx:0,vy:0,vz:0,face:0,ground:!0,bend:0,floor:0,hp:100,energy:100,grace:.1,trick:null,install:null,rest:0,injured:0,tired:!1}),Po="shift07.save.2",Lr=class r{constructor(e){this.fx=e,this.p=Ir(),this.time=0,this.notice="",this.timeout=0,this.skills=[0,0,0],this.xp=0,this.jumps=0,this.count=0,this.tags=0,this.playTime=0,this.look={heading:0,pitch:.186,y:0,dist:3.58},this.jumpTime=0,this.act=!1,this.armed=null,this.mark=null,this.guided=null,this.down=0,this.beat=!1,this.load(),this.objective()}get level(){return 1+Math.min(29,Math.floor(this.xp/320))}get points(){return Math.max(0,Math.min(9,this.level-1)-this.skills.reduce((e,t)=>e+t,0))}get maxHealth(){return 100+20*this.skills[2]}get end(){return this.tags===6&&this.count===20}message(e,t=2.3){this.notice=e,this.timeout=t}save(){let e={broken:Xe.filter(t=>t.state===2).map(t=>t.id),tags:We.map(t=>t.got),skills:this.skills,xp:this.xp,jumps:this.jumps,elapsed:this.playTime};try{return localStorage.setItem(Po,JSON.stringify(e)),!0}catch{return!1}}load(){let e;try{e=JSON.parse(localStorage.getItem(Po))}catch{}if(!(!e||!Array.isArray(e.broken)||!Array.isArray(e.tags)||e.skills?.length!==3)){for(let t of Xe)e.broken.includes(t.id)&&(this.wreck(t),this.count++);We.forEach((t,n)=>{e.tags[n]&&(t.got=!0,t.root.visible=!1,this.tags++)}),this.skills=Array.from({length:3},(_,i)=>K(e.skills[i]|0,0,3)),this.xp=K(e.xp|0,0,9280),this.jumps=e.jumps|0,this.playTime=e.elapsed||0,this.p.hp=this.maxHealth}}reset(){try{localStorage.removeItem(Po)}catch{}for(let e of Xe)e.state=0,e.root.visible=!0,e.wreck.visible=!1,e.pulse.visible=!1,e.age=0,e.body.h=e.h;for(let e of We)e.got=!1,e.root.visible=!0;Object.assign(this,new r(this.fx)),this.fx.reset(),this.save()}upgrade(e){Number.isInteger(e)&&e>=0&&e<3&&this.points>0&&this.skills[e]<3&&(this.skills[e]++,e===2&&(this.p.hp+=20),this.fx.chime(),this.save())}reward(e,t){let n=this.level,prev=this.xp;this.xp=K(this.xp+e,0,9280);let i=this.level>n;this.message(i?"Уровень "+this.level+(this.level<=10?"   ·   Очко навыка":""):t+(this.xp>prev?"   +"+(this.xp-prev)+" XP":""),i?3:2.1),i&&this.fx.chime(),this.save(),this.end&&(this.beat=!0)}wreck(e){e.state=2,e.root.visible=!1,e.pulse.visible=!1,e.wreck.visible=!0,e.body.h=e.h*.89}blast(){let e=this.armed,t=this.p,n=kr(e,t);this.armed=null,this.wreck(e),this.count++,e.age=1.28,this.guided===e&&(this.guided=null),this.fx.blast(e,n);let i=K((8.5-n)/6);if(i>.01){let s=i*10/Math.max(.5,n);t.trick=null,t.vx+=(t.x-e.x)*s,t.vz+=(t.z-e.z)*s,t.vy=Math.max(t.vy,i*4.9),t.ground=!1,t.grace=0,t.hp=Math.max(0,t.hp-Math.round(i*69)),t.injured=6,t.hp||(this.down=2.6,t.trick=null)}this.reward(140,e.name)}jump(){this.jumpTime=.19}action(){this.act=!0}nearest(e,t){let n=null,i=1/0;for(let s of e)if(t(s)){let a=kr(this.p,s);Math.abs(this.p.x-s.x)>20&&Math.abs(s.z)>10&&Math.abs(this.p.z)>10&&(a=Math.abs(this.p.z)+Math.abs(s.z)+Math.abs(this.p.x-s.x)),a<i&&(n=s,i=a)}return n}objective(){let e=this.p;this.near=Xe.find(s=>s.driver==null&&s.state===0&&e.y<.56&&mt(s.body,e.x,e.z)<1.76);let t=(this.count>0&&this.tags===0||this.count===20)&&this.tags<6;this.mark=this.armed||this.near||this.guided||(t?this.nearest(We,s=>!s.got):this.nearest(Xe,s=>!s.state&&s.driver==null));let n="Первый импульс",i="Подойди к отмеченной машине";this.count>0&&(n=this.count<7?"Ночная смена":this.count<14?"Вторая волна":"Последний заезд",i="Доберись до следующей машины"),this.mark?.got===!1&&(n="Выше улиц",i="Заберись на контейнер и возьми жетон"),this.near&&(n=this.near.name,i="Установи импульс под кузов"),e.install&&(n=e.install.car.name,i="Установка импульса\u2026"),this.armed&&(n=this.armed.name,i=kr(e,this.armed)<8.6?"Отойди от машины":"Активируй импульс"),this.end&&(n="Район пройден",i="Все цели выполнены"),this.title=n,this.hint=i}interact(){let e=this.p;if(!e.install){if(this.armed){this.blast();return}if(!this.near){this.mark&&(this.look.heading=Math.atan2(this.mark.x-e.x,e.z-this.mark.z),this.look.pitch=.19,this.message(this.mark.body?"Подойди ближе к машине":"Прыгай на ящик и подтягивайся"));return}!e.ground||e.trick||(e.face=-Math.atan2(this.near.x-e.x,e.z-this.near.z),e.install={car:this.near,t:0,turn:Lc(-e.face-this.look.heading)},e.vx=e.vz=0,this.fx.sound("arm"))}}ledge(e,t,n){let i=this.p,s=null,a=1/0;for(let l of Ge){if(l.kind==="wall"||l.kind==="pole"||l.h-i.y<.29||l.h-i.y>2.03||Math.abs(l.x-i.x)>6||Math.abs(l.z-i.z)>6||mt(l,i.x,i.z)>n+.12)continue;let[c,x]=wi(l,i.x,i.z),h=e*l.cos-t*l.sin,o=e*l.sin+t*l.cos,u=0,f=10;for(let[d,p,v]of[[c,h,l.w+.06],[x,o,l.d+.06]])if(Math.abs(p)<1e-5)Math.abs(d)>v&&(f=-1);else{let E=(-v-d)/p,m=(v-d)/p;u=Math.max(u,Math.min(E,m)),f=Math.min(f,Math.max(E,m))}if(u>=0&&f>u+.14&&u<=n&&u<a){let d=l.kind==="vault"&&f<n+1.6,p=d?f+.51:Math.min(u+.68,(f+u)*.5),v=i.x+e*p,E=i.z+t*p,m=d?gt(v,E):l.h;if(!this.zone&&outsideCity(v,E)||d&&Ge.some(g=>g!==l&&g.h>m+.2&&mt(g,v,E)<.32))continue;s={t:0,s:l,type:d?"vault":"climb",ex:v,ez:E,ey:m,ax:i.x,ay:i.y,az:i.z,duration:d?.405:.366+(l.h-i.y)*.132,dx:e,dz:t},a=u}}return s}traverse(e){let t=this.p;t.airReach=0,t.install=null,t.trick=e,t.ground=!1,t.grace=0,t.face=-Math.atan2(e.dx,-e.dz),t.vy=0,t.energy=Math.max(0,t.energy-(e.type==="vault"?7:13)),t.rest=.68,this.jumpTime=0,this.fx.sound("hop")}animateTrick(e){let t=this.p,n=t.trick;n.t=K(n.t+e/n.duration);let i=n.t,s=i*i*(3-2*i),a=n.type==="vault",l=a?i:Ve(i,s,.65)*(.6+i*.4);t.x=Ve(n.ax,n.ex,l),t.z=Ve(n.az,n.ez,l),t.y=a?Ve(n.ay,n.ey,i)+(n.s.h-n.ay+.29)*4*i*(1-i):Ve(n.ay,n.ey,1-(1-i)**2)+Math.sin(T*i)*.137,t.floor=t.y>=n.s.h&&mt(n.s,t.x,t.z)<.2?n.s.h:gt(t.x,t.z),i===1&&(t.trick=null,t.floor=t.y=n.ey,t.ground=!0,t.bend=.56,t.vx=n.dx*(a?3.9:1.2),t.vz=n.dz*(a?3.9:1.2),t.grace=.1,this.fx.sound("land"),this.jumps++)}physics(e,t){let n=this.p,i=this.look;if(this.jumpTime-=e,n.airReach=Math.max(0,(n.airReach||0)-e),n.bend=Math.max(0,n.bend-e*3.4),n.injured=Math.max(0,n.injured-e),n.injured||(n.hp=Math.min(this.maxHealth,n.hp+e*6.8)),i.heading+=t.yaw*e,i.pitch=K(i.pitch+t.pitch*e,-.31,1.04),this.act&&(this.act=!1,this.interact()),n.install){if(n.install.t<.62&&!t.yaw){let g=K(n.install.t/.62),y=K((n.install.t+e/1.02)/.62),C=A=>A*A*(3-2*A);i.heading+=n.install.turn*(C(y)-C(g))*.84}n.install.t+=e/1.02,n.install.t>=1&&(this.armed=n.install.car,n.install=null,this.armed.state=1,this.armed.pulse.visible=!0,this.fx.chime(),this.message("Импульс установлен"));return}if(n.trick){this.animateTrick(e);return}let s=Math.hypot(t.right,t.forward),a=Math.sin(i.heading),l=Math.cos(i.heading),c=s?(t.right*l+t.forward*a)/s:a,x=s?(t.right*a-t.forward*l)/s:-l;n.tired&&n.energy>24&&(n.tired=!1);let h=t.run&&s>.1&&!n.tired,o=(h?7.46+this.skills[0]*.48:4.48)*K(s);s>.08&&(n.face+=Lc(-Math.atan2(c,-x)-n.face)*(1-Math.exp(-e*13))),n.ground?n.grace=.097:n.grace-=e;let u=!n.ground&&n.airReach>0&&s>.1&&n.vy<3.25;if(n.energy>=7&&(this.jumpTime>0||h&&n.ground||u)){let g=this.ledge(c,x,this.jumpTime>0?n.y>.65?1.98:1.32:.76);if(g&&(this.jumpTime>0||g.type==="vault"||u)){this.traverse(g);return}}this.jumpTime>0&&n.grace>0&&n.energy>=8&&(n.airReach=.72,n.ground=!1,n.vy=5.07,n.grace=0,this.jumpTime=0,n.energy-=8,n.rest=.62,this.fx.sound("hop")),h&&n.ground?(n.energy=Math.max(0,n.energy-e*(11.7-this.skills[1]*1.4)),n.rest=.69):(n.rest-=e,n.rest<=0&&(n.energy=Math.min(100,n.energy+e*(17+3.1*this.skills[1])))),n.energy<1&&(n.tired=!0);let f=c*o-n.vx,d=x*o-n.vz,p=Math.min(1,e*(n.ground?s?24:29:s?6:1.2)/Math.max(.001,Math.hypot(f,d)));n.vx+=f*p,n.vz+=d*p;let v=n.y;n.x=K(n.x+e*n.vx,this.zone?-109:cityLimits().minX,this.zone?157:cityLimits().maxX),n.z=K(n.z+e*n.vz,this.zone?-149:cityLimits().minZ,this.zone?149:cityLimits().maxZ),n.vy-=12.65*e,n.y+=n.vy*e;let E=gt(n.x,n.z),m=.311;for(let g of Ge){if(Math.abs(g.x-n.x)>g.w+g.d+.36||Math.abs(g.z-n.z)>g.d+g.w+.36)continue;let[y,C]=wi(g,n.x,n.z),A=Math.abs(y)-g.w,B=Math.abs(C)-g.d;if(Math.max(A,B)>m)continue;if(v>=g.h-.028||g.h-n.y<.178&&n.ground){A<.193&&B<.193&&(E=Math.max(E,g.h));continue}let _=y-K(y,-g.w,g.w),b=C-K(C,-g.d,g.d),M=Math.hypot(_,b);if(M>m)continue;M<1e-5?(_=A>B?Math.sign(y)||1:0,b=A<=B?Math.sign(C)||1:0,M=Math.max(A,B)):(_/=M,b/=M);let S=_*g.cos+b*g.sin,w=-_*g.sin+b*g.cos;n.x+=S*(m-M),n.z+=w*(m-M);let P=Math.min(0,S*n.vx+w*n.vz);n.vx-=S*P,n.vz-=w*P}n.floor=E,n.y<=E&&n.vy<=0?(!n.ground&&n.vy<-2.7&&(n.bend=K((-n.vy-2)/6),this.fx.sound("land")),n.y=E,n.vy=0,n.ground=!0):n.ground=!1}step(e,t){if(this.time+=e,this.timeout-=e,this.down>0)this.down-=e,this.down<=0&&(this.revive?.(),this.p=Ir(),this.p.hp=this.maxHealth,this.look.heading=0,this.look.pitch=.19,this.act=!1,this.jumpTime=0,this.message("Ты снова в игре"));else{(t.forward||t.right||t.yaw||this.count)&&(this.playTime+=e);let n=Math.max(1,Math.ceil(e*100));for(let i=0;i<n&&!this.down;i++)this.physics(e/n,t)}if(!this.zone)for(let n of We)n.got||(n.root.rotation.y=this.time*2.7,n.root.position.y=n.y+.77+.095*Math.sin(this.time*3),!this.down&&kr(this.p,n)<1.07&&Math.abs(this.p.y-n.y)<.96&&(n.got=!0,this.tags++,n.root.visible=!1,this.collect?.(We.indexOf(n)),n===this.guided&&(this.guided=null),this.fx.chime(),this.reward(100,"Жетон "+this.tags+" / 6")));this.armed&&(this.armed.pulse.position.y=.173+.042*Math.sin(this.time*8));for(let n of Xe)if(n.age>0){n.age=Math.max(0,n.age-e);let i=1.28-n.age,s=i/1.28;n.wreck.position.y=-.095+Math.max(0,5.9*i-5.7*i*i)+Math.max(0,Math.sin((i-1.04)*13))*.105*(i>1.04?1:0),n.wreck.rotation.set(.24*Math.sin(T*2*s)*(1-s),n.yaw,.39*Math.sin(T*s)*(1-s),"YXZ")}this.objective()}camera(e,t,n=0){let i=this.p,s=this.look,a=s.heading,l=s.pitch,c=Math.sin(a),x=Math.cos(a),h=K(Math.hypot(i.vx,i.vz)/7.2);h=s.motion=Ve(s.motion??h,h,1-Math.exp(-t*6.8)),s.y=Ve(s.y,i.y,1-Math.exp(-t*13));let o=s.y+1.711-.087*i.bend,u=(3.62+h*.39)*Math.cos(l),f=-c*u+x*.666,d=x*u+c*.666,p=(3.62+h*.39)*Math.sin(l),v=this.zone&&p>0?K((4.59-o)/p,.05,1):1;for(let y of Ge){if(y.kind==="pole"&&!y.tree||o>y.h+.23&&o+p>y.h+.23||Math.abs(y.x-i.x)>y.w+y.d+5||Math.abs(y.z-i.z)>y.w+y.d+5)continue;let[C,A]=wi(y,i.x,i.z),B=f*y.cos-d*y.sin,_=f*y.sin+d*y.cos,b=0,M=1;for(let[S,w,P,O]of[[C,B,-y.w-.246,y.w+.246],[A,_,-y.d-.246,y.d+.246],[o,p,-1,y.h+.193]]){if(Math.abs(w)<1e-5){(S<P||S>O)&&(M=-1);continue}let R=(P-S)/w,W=(O-S)/w;b=Math.max(b,Math.min(R,W)),M=Math.min(M,Math.max(R,W))}b>0&&M>b&&(v=Math.min(v,b))}s.dist=Math.min(v*3.62,Ve(s.dist,3.62,1-Math.exp(-t*7)));let E=Math.max(.038,s.dist/3.62),m=()=>n*(Math.random()-.5);e.position.set(i.x+E*f+m()*.29,Math.max(.41,o+E*p+m()*.27),i.z+E*d+m()*.29),e.rotation.set(-l+m()*.049,-a+m()*.052,m()*.048,"YXZ");let g=55+h*5.2;return Math.abs(e.fov-g)>.05&&(e.fov=g,e.updateProjectionMatrix()),e.updateMatrixWorld(),E}};var Ur=class{constructor(e){this.game=e,this.reset()}reset(){this.links=new Map,this.peers=new Map,this.id=-1,this.host=!1,this.code="",this.clock=0,this.next=0,this.sync=0}get active(){return this.id>=0}get count(){return this.active?this.peers.size+1:0}start(e=""){this.reset(),this.id=0,this.host=!0,this.code=e,this.changed?.("Комната готова")}stop(e="Соединение закрыто"){let t=[...this.links.values()],n=this.id>0;this.reset();for(let i of t)i.close();this.game.releaseTeam?.(n),this.changed?.(e)}accept(e,t){if(!t&&this.active){e.close();return}let n=0;if(t){if(!this.host||this.links.size>=9){e.send({k:"refuse"}),setTimeout(()=>e.close(),300);return}for(n=1;n<10&&this.links.has(n);n++);}this.links.set(n,e),e.onclose=()=>{this.links.get(n)===e&&(this.links.delete(n),this.peers.delete(n),n?this.changed?.("Игрок вышел"):this.stop("Ведущий вышел из комнаты"))},e.onmessage=i=>{this.links.get(n)===e&&this.receive(n,i)},t&&(e.send({k:"hi",id:n,ver:307,w:this.game.snapshot()}),this.changed?.("Игрок подключился"))}receive(e,t){if(!(!t||typeof t!="object")){if(t.k==="refuse"&&!this.host){this.stop("В комнате уже 10 игроков");return}if(t.k==="hi"&&!this.host&&!this.active){if(t.ver!==307||!Number.isInteger(t.id)||t.id<1||t.id>9){this.stop("Версии игры различаются");return}this.id=t.id,this.game.joinTeam?.(t.w),this.changed?.("Ты в комнате"),this.next=0;return}if(this.active){if(t.k==="pose"&&this.host&&this.move(e,t.p),t.k==="sync"&&!this.host&&Array.isArray(t.players)){let n=new Set;for(let i of t.players.slice(0,10)){if(!Array.isArray(i))continue;let[s,a]=i;s===this.id||!Number.isInteger(s)||s<0||s>9||(n.add(s),this.move(s,a))}for(let i of this.peers.keys())n.has(i)||this.peers.delete(i);t.w&&this.game.applyWorld?.(t.w)}if(t.k==="event"){let n=this.host?e:t.from;if(!Number.isInteger(n)||n<0||n>9||n===this.id)return;let i=t.e;if(!Array.isArray(i)||i.length>75||!i.every(s=>Number.isFinite(s)&&Math.abs(s)<1e6))return;this.game.incoming?.(n,i)!==!1&&this.host&&this.broadcast({k:"event",from:n,e:i},n)}}}}move(e,t){if(!Array.isArray(t)||t.length!==10||!t.every(d=>Number.isFinite(d)&&Math.abs(d)<1e4))return;let[n,i,s,a,l,c,x,h,o,u]=t;if(outsideCity(n,s,4)||i<-2||i>110||!Number.isInteger(l)||l<0||l>110)return;let f=this.peers.get(e)||{x:n,y:i,z:s,face:a,id:e};(l!==f.zone||Math.hypot(f.x-n,f.z-s)>8)&&Object.assign(f,{x:n,y:i,z:s}),Object.assign(f,{tx:n,ty:i,tz:s,tf:a,zone:l,hp:c,shoot:x,vel:h,flag:o,heat:u,seen:this.clock}),this.peers.set(e,f)}broadcast(e,t=-1){for(let[n,i]of this.links)n!==t&&i.send(e)}event(...e){this.active&&this.broadcast({k:"event",from:this.id,e})}tick(e,t=!1){if(!this.active)return;this.clock+=e;let n=1-Math.exp(-e*15);for(let i of this.peers.values())i.x+=(i.tx-i.x)*n,i.z+=(i.tz-i.z)*n,i.y+=(i.ty-i.y)*n,i.face+=Math.atan2(Math.sin(i.tf-i.face),Math.cos(i.tf-i.face))*n;if(this.clock>=this.next){this.next=this.clock+([...this.links.values()].some(s=>s.relay)?.14:.08);let i=this.game.poseData(t);if(this.host){let s=[[0,i]];for(let[l,c]of this.peers)s.push([l,[c.tx,c.ty,c.tz,c.tf,c.zone,c.hp,c.shoot,c.vel,c.flag,c.heat]]);let a=this.clock>=this.sync?this.game.snapshot():null;a&&(this.sync=this.clock+.76),this.broadcast({k:"sync",players:s,w:a})}else this.broadcast({k:"pose",p:i})}}};var Tn=(r,e)=>Math.hypot(r.x-e.x,r.z-e.z),pd=[16745016,2413759,10058490,15101051,4370421,11453508,15494077,15311404,7312124,12737258],Uc=r=>Math.atan2(Math.sin(r),Math.cos(r));function Nc(police,index,street=false){
 const first=Je.length,root=ue(),hip=ue(root,0,.92,0),body=ue(hip),head=ue(body,0,.664,-.017),arms=[],legs=[];
 const skins=[0xc68a64,0x93603e,0xe2af8b,0x714832,0xb87e61,0xd1936e];
 const tops=street?[0xb35741,0x3f7776,0xcca55a,0x776a95,0xcbccc0,0x567695]:[0x468f92,0xb76655,0x7b69a0,0x6a8e55,0x49678c,0xa07048,0x717582,0xb75f70,0x8c8f59];
 const top=police?(index%2?0x2a4663:0x263953):tops[index%tops.length];
 const trim=police?0x9bd5ed:[0xe8c982,0xe6e1d7,0xb795ca,0xdca88f][index%4],dark=police?0x142333:0x252830,skin=skins[index%skins.length],hair=[0x302725,0x2b221f,0x81533a,0x211c1c,0x3f2725,0xa97648][index%6];
 let b=new j(body);
 b.loft([[-.089,.16,.111],[.016,.208,.153],[.15,.202,.139],[.31,.225,.147],[.461,.24,.155],[.53,.207,.142],[.577,.12,.099],[.595,.081,.064]],top,14,0,.024);
 b.loft([[-.059,.175,.123],[-.016,.214,.159],[.02,.216,.158]],dark,12);
 if(police){
  b.loft([[.07,.221,.162],[.128,.237,.18],[.32,.253,.181],[.438,.233,.158],[.524,.156,.136]],0x1a2837,14,0,.017);
  b.rounded(0,.325,-.177,.342,.221,.082,.036,0x2e4458);
  b.rounded(-.106,.394,-.222,.068,.063,.017,.012,0xf6c876,0,0,0,2);
  b.box(0,.229,.188,.397,.036,.018,trim,0,0,0,1);
  const label=new j(body,'boards');label.panel(0,.345,.198,.348,.114,0xffffff,0,Me(9,4,4));label.finish(29)
 }else if(index%3===0){
  b.loft([[.491,.205,.152],[.561,.172,.143],[.609,.105,.111]],dark,12,0,.051);
  b.rounded(0,.221,-.152,.281,.107,.079,.031,top);
  for(const k of [-1,1])b.link($(k*.083,.553,-.113),$(k*.049,.395,-.166),.008,trim,6);
 }else{
  b.box(0,.234,-.158,.013,.406,.018,dark);
  b.rounded(-.099,.398,-.161,.081,.085,.025,.01,trim);
  if(index%3===1)b.rounded(0,.306,.16,.299,.352,.125,.061,dark);
 }
 for(const k of [-1,1]){
  b.link($(k*.204,.094,-.067),$(k*.216,.333,-.071),.009,dark,5);
  b.rounded(k*.132,.117,-.14,.083,.061,.034,.012,dark,0,0,k*.3)
 }
 b.finish(54);
 b=new j(head);
 b.cyl(0,-.091,.002,.071,.128,skin,0,0,10);
 b.loft([[-.08,.054,.072,-.033],[-.055,.089,.092,-.027],[.002,.117,.127,-.019],[.076,.125,.136,-.005],[.145,.112,.128,.004],[.192,.079,.104,.013],[.211,.029,.049,.015]],skin,14,0,.021);
 b.ball(0,.028,-.149,.024,.039,.025,skin,0,8);
 b.rounded(0,-.024,-.137,.061,.01,.009,.004,0x713b33);
 for(const k of [-1,1]){
  b.ball(k*.12,.028,-.004,.024,.042,.032,skin,0,7);
  b.rounded(k*.049,.062,-.134,.043,.017,.013,.006,0xe6ded4);
  b.ball(k*.048,.062,-.143,.011,.01,.007,0x24262c,0,7);
  b.rounded(k*.049,.083,-.137,.055,.011,.011,.004,hair,0,0,k*.09)
 }
 if(police){
  b.loft([[.11,.132,.137],[.148,.141,.15],[.202,.117,.123],[.225,.057,.086]],top,13,0,.026);
  b.rounded(0,.123,-.129,.264,.04,.173,.016,dark);
  b.rounded(0,.155,-.139,.034,.042,.011,.004,0xf6c876,0,0,0,1)
 }else if(index%3===0){
  b.loft([[.08,.135,.148],[.132,.141,.148],[.186,.127,.126],[.226,.075,.096],[.235,.002,.004]],trim,13,0,.02);
  b.rounded(0,.096,-.151,.231,.034,.201,.015,dark);
 }else{
  b.loft([[.096,.128,.142],[.129,.136,.147],[.196,.107,.132],[.228,.048,.077],[.238,.012,.02]],hair,14,0,.026);
  if(index%3===1){
   for(const k of [-1,1])b.ball(k*.088,.103,.057,.06,.134,.091,hair,0,9);
   b.ball(0,.117,.151,.062,.093,.069,hair,0,8)
  }else{
   b.ball(-.056,.158,-.104,.068,.053,.045,hair,0,8);
   b.ball(.032,.178,-.083,.076,.057,.047,hair,0,8)
  }
 }
 b.finish(48);
 for(const k of [-1,1]){
  const arm=ue(body,k*.232,.447),fore=ue(arm,0,-.28,0),thigh=ue(hip,k*.107,-.01,0),shin=ue(thigh,0,-.404,0);
  arms.push([arm,fore,k]);legs.push([thigh,shin,k]);
  b=new j(arm);
  b.loft([[-.317,.059,.069],[-.236,.079,.081],[-.127,.088,.096],[-.024,.103,.112],[.038,.087,.088],[.074,.042,.052]],top,11,0,.023);
  b.loft([[-.21,.084,.093],[-.177,.09,.098]],trim,10);
  b.finish(51);
  b=new j(fore);
  b.loft([[-.205,.044,.052],[-.155,.063,.065],[-.079,.07,.077],[.023,.074,.081]],top,10,0,.028);
  b.cyl(0,-.198,0,.06,.045,dark,0,0,9);
  b.ball(0,-.25,-.016,.05,.077,.055,skin,0,8);
  b.ball(-k*.037,-.246,-.035,.023,.044,.026,skin,0,7);
  if(police&&k>0)b.rounded(0,-.285,-.092,.075,.121,.092,.03,dark);
  b.finish(51);
  b=new j(thigh);
  b.loft([[-.423,.067,.077],[-.335,.085,.087],[-.182,.096,.105],[-.043,.113,.124],[.043,.103,.113]],dark,11,0,.039);
  b.finish(51);
  b=new j(shin);
  b.loft([[-.386,.055,.063],[-.24,.072,.077],[-.148,.081,.088],[-.056,.073,.082],[.045,.078,.088]],dark,11,0,.041);
  b.rounded(0,-.367,-.041,.16,.127,.251,.049,police?0x121c28:top);
  b.rounded(0,-.417,-.05,.162,.04,.266,.017,police?0x243849:0xc2bdb2);
  b.finish(51);
 }
 const shade=new j(root,'shadow',7);shade.floor(0,.024,0,1.08,1.23);shade.finish(35);
 const nodes=new Set(Je.slice(first).map(m=>m.parent));
 const size=street?.94+(index%4)*.036:1;root.scale.set(size,size,size);
 let phase=index*1.617,idle=index*.77,shown=null,aim=0;
 const draw=(p,dt)=>{
  if(shown!==!!p){shown=!!p;for(const m of nodes)m.visible=shown}
  if(!p)return;
  idle+=dt;const speed=K(p.vel/5),amp=K(p.vel/1.6);
  phase+=dt*(2.5+5.1*speed)*amp;
  aim=Ve(aim,K((p.shoot||0)*6),1-Math.exp(-dt*17));
  root.position.set(p.x,p.y,p.z);root.rotation.y=p.face;
  hip.position.y=.92-.032*speed+.033*Math.cos(2*phase)*amp;
  body.rotation.x=.021-.21*speed;body.rotation.y=.108*Math.sin(phase)*amp;
  head.rotation.x=-body.rotation.x*.56+.022*Math.sin(idle*1.76);
  head.rotation.y=-body.rotation.y*.64+(street?.13*Math.sin(idle*.65):0);
  for(const [arm,fore,k] of arms){
   const f=Math.sin(phase+(k>0?0:Math.PI))*amp;
   arm.rotation.x=Ve(-.51*f-.12*speed,k>0?1.26:1.04,aim);
   arm.rotation.z=k*Ve(.117,.052,aim);fore.rotation.x=Ve(.15+.23*Math.max(0,f),.46,aim)
  }
  for(const [thigh,shin,k] of legs){
   const t=phase+(k>0?0:Math.PI);
   thigh.rotation.x=.62*Math.sin(t)*amp;
   shin.rotation.x=-Math.pow(Math.max(0,-Math.cos(t+.43)),1.6)*amp*.84
  }
 };
 draw(null,0);return draw
}
function streetCast(){
 // Visual passersby are local-only; they never affect collision or co-op.
 const cast=[],count=8;
 const walkable=(x,z)=>!Ge.some(s=>s.h>.22&&mt(s,x,z)<.54);
 const path=[
  [5.9,38,5.9,51],[8.6,25,8.6,49],[6.1,-21,6.1,-5],[-5.7,-43,-5.7,-27],
  [42.1,-8,42.1,14],[54.1,12,54.1,33],[-72.1,72,-72.1,85],[107.9,73,107.9,92]
 ];
 for(let i=0;i<count;i++){
  const [baseX,z,baseA,b]=path[i],dist=Math.hypot(baseA-baseX,b-z);
  // Static parked cars/props may occupy part of a candidate sidewalk.
  for(const offset of [0,.8,-.8,1.6,-1.6,2.4,-2.4]){
   const x=baseX+offset,a=baseA+offset;
   let free=true;
   for(let j=0,n=Math.ceil(dist*2.7);j<=n&&free;j++)free=walkable(Ve(x,a,j/n),Ve(z,b,j/n));
   if(free){cast.push({x,z,a,b,dist,i,draw:Nc(false,i,true)});break}
  }
 }
 let lastTime=null;
 return (g,dt)=>{
  dt=lastTime===null?dt:K(g.time-lastTime,0,.12);lastTime=g.time;
  let seen=0;
  for(const v of cast){
   const t=(g.time*(.91+.08*(v.i%4))+v.i*3.1)%(v.dist*2),phase=t>v.dist?2-t/v.dist:t/v.dist,dir=t>v.dist?-1:1;
   const x=Ve(v.x,v.a,phase),z=Ve(v.z,v.b,phase);
   const p=!g.zone&&!g.flight&&!g.cut&&!g.down&&Math.hypot(g.p.x-x,g.p.z-z)<38&&seen<4;
   if(p){seen++;v.draw({x,z,y:gt(x,z),face:-Math.atan2((v.a-v.x)*dir,(v.z-v.b)*dir),vel:1.2,shoot:0},dt)}
   else v.draw(null,0)
  }
  return seen
 }
}
function Pi(r,e,t=!1){let n=e.x-r.x,i=e.z-r.z,s=t?.31:0;for(let a of Ge){if(a===arguments[3]||a.h<(t?.16:1.24+Math.min(r.y||0,e.y||0))||Math.abs(a.x-r.x)>a.w+a.d+Math.abs(n)+s||Math.abs(a.z-r.z)>a.w+a.d+Math.abs(i)+s)continue;let l=(r.x-a.x)*a.cos-(r.z-a.z)*a.sin,c=(r.z-a.z)*a.cos+(r.x-a.x)*a.sin,x=n*a.cos-i*a.sin||1e-8,h=i*a.cos+n*a.sin||1e-8,o=(-a.w-s-l)/x,u=(a.w+s-l)/x,f=(-a.d-s-c)/h,d=(a.d+s-c)/h;if(Math.max(0,Math.min(o,u),Math.min(f,d))<Math.min(.997,Math.max(o,u),Math.max(f,d)))return!1}return!0}const cityLimits=()=>Upgrade?.bounds||{minX:-109,maxX:157,minZ:-149,maxZ:149};
function outsideCity(x,z,pad=0){const b=cityLimits();return x<b.minX-pad||x>b.maxX+pad||z<b.minZ-pad||z>b.maxZ+pad}
var Oc=[];function md(r,e){let b=cityLimits(),t=Oc[r],n=r?17:b.maxX-b.minX+5,i=r?43:b.maxZ-b.minZ+5,s=r?-8:b.minX-2,a=r?-21:b.minZ-2,l=(f,d)=>Math.round(d-a)*n+Math.round(f-s),c=f=>({x:s+f%n,z:a+Math.floor(f/n)});if(!t){t=Oc[r]={wall:new Uint8Array(n*i),field:new Int32Array(n*i),queue:new Int32Array(n*i)};for(let cell=0;cell<n*i;cell++)if(cell%n===0||cell%n===n-1||cell<n||cell>=n*(i-1))t.wall[cell]=1;
 for(const shape of Ge){
  if(shape.kind==='car')continue;
  const w=Math.abs(shape.cos*shape.w)+Math.abs(shape.sin*shape.d)+.58,h=Math.abs(shape.sin*shape.w)+Math.abs(shape.cos*shape.d)+.58
  for(let px=Math.max(s,Math.ceil(shape.x-w));px<=Math.min(s+n-1,shape.x+w);px++)
  for(let pz=Math.max(a,Math.ceil(shape.z-h));pz<=Math.min(a+i-1,shape.z+h);pz++)if(mt(shape,px,pz)<.51)t.wall[l(px,pz)]=1
 }}let x=l(e.x,e.z),{field:h,queue:o,wall:u}=t;if(x!==t.prev&&(!t.next||performance.now()>=t.next)){t.prev=x;t.next=performance.now()+165;h.fill(32e3);let f=0,d=0,p=0;for(;!d&&p<=5;){for(let v=-p;v<=p;v++)for(let E=-p;E<=p;E++){let m=x+E*n+v;m>=0&&m<n*i&&!u[m]&&(h[m]=0,o[d++]=m)}p++}for(;f<d;){let v=o[f++];if(h[v]>=57)continue;for(let E of[v-1,v+1,v-n,v+n])!u[E]&&h[E]>h[v]+1&&(h[E]=h[v]+1,o[d++]=E)}}return f=>{if(Pi(f,e,!0))return e;let d=l(f.x,f.z),p=1e5,v=f;for(let E=-2;E<=2;E++)for(let m=-2;m<=2;m++){let g=d+m*n+E;if(h[g]>=32e3||u[g]||g<0||g>=n*i)continue;let y=c(g),C=h[g]+Tn(y,f)*.67+Tn(y,e)*.11;C<p&&Pi(f,y,!0)&&(v=y,p=C)}return v}}var Nr=class{constructor(e){this.game=e,this.police=Array.from({length:5},(t,n)=>Nc(!0,n)),this.friends=Array.from({length:9},(t,n)=>Nc(!1,n+1)),this.reset()}reset(){this.bots=[],this.beams=[],this.delay=0,this.next=0,this.target=null,this.sync=0,this.wait=0,this.safe=0,this.focus=0,this.lastHeat=!1,this.ammo=8,this.reload=0,this.hitFx=0,this.buffer=0;for(let e of[...this.police,...this.friends])e(null,0)}alert(e=1){let t=this.game;t.heat=Math.min(3,Math.max(e,t.heat+1)),this.safe=0,this.wait=0,t.fx.note(460,790,.72,.098),t.fx.note(790,480,.59,.09,!1,.69)}participants(){let e=this.game,t=[{...e.p,id:e.net.id,heat:e.heat}];for(let[n,i]of e.net.peers)i.zone===e.cell&&!i.flag&&i.hp>0&&t.push(i);return t.sort((n,i)=>n.id-i.id)}spawn(e,t){let n=this.game;for(let i=0;i<34;i++){let s=i*2.39+t*1.53+n.time,a=(n.zone?7:13)+Math.random()*7,l=e.x+Math.sin(s)*a,c=e.z+Math.cos(s)*a;if(!(n.zone?Math.abs(l)>6||Math.abs(c)>19:outsideCity(l,c,1))&&!Ge.some(x=>mt(x,l,c)<.64)){this.bots[t]={x:l,z:c,y:gt(l,c),face:-s,hp:3,vel:0,delay:1.6+t*.34,shoot:0};return}}}line(e,t,n){let i=this.game;this.beams.push({x:e.x,y:e.y+1.31,z:e.z,tx:t.x,ty:t.y+1.18,tz:t.z,t:.155,hostile:n}),i.fx.note(n?680:1460,n?180:230,.19,.13),i.fx.note(4100,190,.18,.23,!0)}hurt(){let e=this.game,t=e.p;e.down||e.cut||e.flight||e.hidden||(t.injured=6,t.hp=Math.max(0,t.hp-7),e.fx.shake=Math.max(e.fx.shake,.16),t.hp===0&&(e.down=2.6,t.trick=t.install=null))}hit(e){let t=this.bots[e];!t||t.hp<=0||--t.hp<=0&&(this.next=5,this.game.fx.chime(),this.game.message("Патруль обезврежен",1.25),this.game.heat=Math.max(0,this.game.heat-1),this.bots.some(n=>n?.hp>0)||(this.game.heat=0))}incoming(e,[t,n,i,...s]){let a=this.game;if(n!==a.cell)return;let l=a.net.peers.get(e);if(!(!l||l.zone!==n)){if(t===5){let c=this.bots[i];c?.hp>0&&(this.line(l,c,!1),this.hit(i))}else if(t===6&&s.length===35&&e===this.participants()[0].id){for(let c=0;c<5;c++){let[x,h,o,u,f,d,p]=s.slice(c*7,c*7+7);if(f<=0){this.bots[c]=null;continue}this.bots[c]={x,y:h,z:o,face:u,hp:f,vel:d,shoot:p,delay:1.4}}a.heat=K(i,0,3)|0}else if(t===7&&e===this.participants()[0].id){let c=this.bots[i],target=s[0]===-2?s[1]:s[0],x=target===a.net.id?a.p:a.net.peers.get(target);c&&x&&(this.line(c,x,!0),s[0]===a.net.id&&this.hurt())}}}step(e,t){let n=this.game,i=n.p,s=n.net,a=this.participants();
this.hitFx=Math.max(0,this.hitFx-e);
this.buffer=t ? .19:Math.max(0,this.buffer-e);
if(n.down||i.install||i.trick||n.car)this.buffer=0;
if(this.reload>0&&(this.reload-=e)<=0){this.ammo=8;n.fx.note(520,870,.12,.075)}
if(this.delay-=e,this.next-=e,this.sync-=e,this.wait-=e,this.beams=this.beams.filter(c=>(c.t-=e)>0),i.aim=Math.max(0,(i.aim||0)-e),a[0].id===s.id&&!n.down){let c=a.filter(u=>u.hp>0&&!(u.id===s.id&&n.hidden)),x=Math.max(...c.map(u=>u.heat),0);if(x>0&&this.next<=0&&c.length){let u=Array.from({length:Math.min(5,x+1)},(f,d)=>d).find(f=>!this.bots[f]?.hp);u!==void 0&&(this.spawn(c.find(f=>f.heat===x)||c[0],u),this.next=1.41)}let h=!1,o=new Map;if(this.bots.forEach((u,f)=>{if(!u||u.hp<=0||!c.length)return;if(!x){u.hp=0;return}let d=c.reduce((y,C)=>Tn(u,C)<Tn(u,y)?C:y),p=Tn(d,u);if(p>39){u.hp=0;return}let v=p<19&&Pi(u,d);if(v&&(h=!0),u.delay-=e,u.shoot=Math.max(0,u.shoot-e),u.edge=Math.max(0,(u.edge||0)-e),u.edge===0&&u.pending!==void 0){
 const target=c.find(x=>x.id===u.pending);u.pending=void 0;
 if(target&&Tn(u,target)<14&&Pi(u,target)){
  const y=Math.random()<(Tn(u,target)<6?.83:.61);
  this.line(u,target,!0);if(y&&target.id===s.id)this.hurt();
  s.event(7,n.cell,f,y?target.id:-2,target.id)
 }
}
if(v&&p<14&&u.delay<=0){u.delay=1.55+Math.random()*.92;u.shoot=.72;u.pending=d.id;u.edge=.42}let E=d;u.vel=v&&p<5.2||u.shoot>.3?0:3.47+x*.45,u.vel&&(o.has(d.id)||o.set(d.id,md(n.zone,d)),E=o.get(d.id)(u));let m=Math.atan2(E.x-u.x,u.z-E.z),g=Math.min(u.vel*e,Tn(u,E));u.face+=Uc(-m-u.face)*K(e*10),u.x+=Math.sin(m)*g,u.z-=Math.cos(m)*g,u.y=gt(u.x,u.z)}),this.safe=h?0:this.safe+e,n.heat&&this.safe>8&&(n.heat=0,this.safe=0,this.bots=[],n.message("Погоня окончена")),s.count>1&&this.sync<=0&&(x||this.lastHeat)){this.lastHeat=!!x,this.sync=[...s.links.values()].some(f=>f.relay)?.195:.127;let u=[];for(let f=0;f<5;f++){let d=this.bots[f];u.push(...d?[d.x,d.y,d.z,d.face,d.hp,d.vel,d.shoot].map(p=>Math.round(p*100)/100):[0,0,0,0,0,0,0])}s.event(6,n.cell,n.heat,...u)}}this.target=null;let l=99;if(this.bots.forEach((c,x)=>{if(!c||c.hp<=0)return;let h=Tn(i,c),o=Math.abs(Uc(Math.atan2(c.x-i.x,i.z-c.z)-n.look.heading));h<36&&o<.81&&o*16+h<l&&Pi(i,c)&&(this.target=x,l=o*16+h)}),this.buffer>0&&this.delay<=0&&this.reload<=0&&this.ammo>0){this.buffer=0;this.delay=.165;i.aim=.34;n.hidden=!1;
if(--this.ammo===0){this.reload=.95;n.fx.note(640,350,.09,.08)}
let c=this.bots[this.target]||{x:i.x+24*Math.sin(n.look.heading),y:i.y,z:i.z-24*Math.cos(n.look.heading)};i.face=-Math.atan2(c.x-i.x,i.z-c.z),this.line(i,c,!1),this.target!==null&&(this.hitFx=.19,this.hit(this.target),n.fx.note(920,1240,.08,.105),s.event(5,n.cell,this.target))}this.show(e)}show(e,t=!1){let n=this.game;this.police.forEach((s,a)=>s(!t&&this.bots[a]?.hp>0?this.bots[a]:null,e));let i=[...n.net.peers.values()].filter(s=>s.zone===n.cell&&s.hp>0&&s.flag<10);this.friends.forEach((s,a)=>s(!t&&i[a],e))}draw(e,t,n){let i=this.game,s=i.fx.g,a=wn(e,t,n);s.save();function l(c,x,h,o){let u=a(c.x,c.y+2.17,c.z);if(u.d<.8||u.d>45||u.x<0||u.x>t||!Pi(i.p,c))return;let f=K(1200/u.d,32,63);s.fillStyle="#061522bd",s.fillRect(u.x-f/2-2,u.y-3,f+4,7),s.fillStyle=x,s.fillRect(u.x-f/2,u.y-1,f*K(c.hp/(o?3:100)),3),s.font="600 12px OS, sans-serif",s.textAlign="center",s.shadowColor="#081018",s.shadowBlur=4,s.fillText(h,u.x,u.y-7),s.shadowBlur=0}for(let c of i.net.peers.values())c.zone===i.cell&&l(c,"#65ffe3","ИГРОК "+(c.id+1)+(c.flag?" \u2161":""),!1);this.bots.forEach((c,x)=>{if(c?.hp>0){let warn=c.shoot>.32;l(c,warn?"#ffc45c":x===this.target?"#65ffe3":"#ff7167",warn?"!":i.zone?"ОХРАНА":"ПОЛИЦИЯ",!0)}}),s.globalCompositeOperation="lighter";for(let c of this.beams){let x=a(c.x,c.y,c.z),h=a(c.tx,c.ty,c.tz),o=c.hostile?"#ff5328":"#37ddff";Math.min(x.d,h.d)<.1||(s.globalAlpha=K(c.t*7),s.lineWidth=2,s.strokeStyle=o,s.beginPath(),s.moveTo(x.x,x.y),s.lineTo(h.x,h.y),s.stroke(),it(s,x.x,x.y,78,78,o,.93),it(s,h.x,h.y,90,90,o,.87))}s.restore();
if(!i.car&&!i.down&&(i.heat||this.delay>0||this.reload>0||this.target!==null)){
 const x=t*.5,y=n*.48,active=this.target!==null;
 s.save();s.strokeStyle=active?"#65ffe3":"#edfaff";s.lineWidth=1.5;s.globalAlpha=.88;
 s.beginPath();s.arc(x,y,active?11:7,0,Math.PI*2);s.stroke();
 if(this.hitFx>0){s.strokeStyle="#fff";s.lineWidth=2.3;s.beginPath();for(const a of [-1,1])for(const b of [-1,1]){s.moveTo(x+a*8,y+b*8);s.lineTo(x+a*15,y+b*15)}s.stroke()}
 const text=this.reload>0?"ПЕРЕЗАРЯДКА":this.ammo+" / 8";
 s.font="600 11px OS, sans-serif";s.textAlign="center";s.fillStyle="#07131bd9";s.fillRect(x-49,y+20,98,19);
 s.fillStyle=this.reload>0?"#ffc45c":"#edfaff";s.fillText(text,x,y+34);
 if(this.reload>0)s.fillRect(x-49,y+39,98*K(1-this.reload/.95),2);
 s.restore()
}
}};var zc=[[],[],[],[]],Ro=[],Pn=[];var ko=["Улица","Коллектор 07","Метро \u2022 Портовая","Внутри здания"],Te,jt,qe,Ri,Jt,un=6094295,Ut=16759879,Or=1581101,xt=5465719;var Nt={x:-2.1,z:7.7,y:0,type:"drain",name:"Коллектор"},fn={x:56.2,z:-12.85,y:.14,type:"subway",name:"Метро"},dn={x:47,z:-67,y:0,type:"air",name:"Аэродром"},zr={x:0,z:18.55,y:0,type:"exit",name:"На улицу"},ki={x:0,z:-18.42,y:0,type:"pipe",name:"Переход в метро"},Ii={x:0,z:18.55,y:0,type:"back",name:"В коллектор"},Li={x:0,z:-18.5,y:0,type:"exitM",name:"Выход в город"},ht={x:-4.6,z:1.75,y:0,type:"hide",name:"Укрытие"},$e={x:4.54,z:-10.46,y:0,type:"data",name:"План полёта"},Lt={x:0,z:-13.53,y:0,type:"core",name:"Ядро"},oi={x:0,z:18.55,y:0,type:"exitH",name:"Выйти"},Vr=[Ro,[zr,ki,ht],[Ii,Li,$e],[oi,Lt]],Hr=[[-2,54,49],[7,59,23],[16,52,-3],[9,48,-29],[-1,56,-55],[5,62,-81]];function Io(r){ce.userData.zone=r,Ge.splice(0,Ge.length,...zc[r])}function gd(){ct("tiles",512,512,r=>{for(let e=0;e<8;e++)for(let t=0;t<8;t++){let n=214+Math.random()*34;r.fillStyle="#414854",r.fillRect(e*64,t*64,64,64),r.fillStyle="rgb("+n+","+n+","+n+")",r.fillRect(e*64+1,t*64+1,62,62),r.fillStyle="#ffffff77",r.fillRect(e*64+2,t*64+1,61,1)}for(let e=0;e<3e4;e++)r.fillStyle="rgba(12,16,24,.076)",r.fillRect(Math.random()*512,Math.random()*512,Math.random()*5,Math.random()*9)}),ct("way",1024,512,r=>{let e=["ВЫХОД","МЕТРО","АЭРОДРОМ","КОЛЛЕКТОР","ПОРТОВАЯ","УКРЫТИЕ","ШАХТА 07","ПЕРЕХОД","КОД 07","ШТАБ","РЕАКТОР","ДОМ","ВХОД","ПОЛИЦИЯ","БАРОН","ВЗЛЁТ"];r.textAlign="center",r.textBaseline="middle",e.forEach((t,n)=>{let i=n%4*256,s=(n>>2)*128,a=[4,5,7,0,12].includes(n)?"#49efc0":n===1||n===14?"#ff5257":"#ffc45c";r.fillStyle="#101e29",r.fillRect(i,s,256,128),r.fillStyle=a,r.fillRect(i,s,256,8),r.fillRect(i,s+120,256,8),r.font="54px OS,sans-serif",r.fillStyle="#eff6ff",r.fillText(t,i+128,s+60,225)})})}function hn(r,e,t,n=1,i=!1){let s=ue(ce,r.x,r.y,r.z,e),a=new j(s),l=new j(s,"way"),c=[4,5,7,0,12].includes(t)?un:Ut;if(!i&&(a.ring(0,.028,0,r.type==="air"?2.8:1.03,.024,c,T/2,0,26,1),r===Nt)){a.cyl(0,.013,0,.91,.023,Or,0,0,32);for(let x=-4;x<=4;x++)a.box(0,.033,x*.169,Math.sqrt(.72-(x*.16)**2)*2,.024,.059,xt)}if(r.type!=="drain"&&r.type!=="air"){Ie(r.x-Math.sin(e)*.27,r.z-Math.cos(e)*.27,2.44,.69,3.28,"wall",e);for(let x of[-1,1])a.box(x*1.16,1.22,-.2,.09,2.44,.115,c,0,0,0,1);a.box(0,1.23,-.33,2.36,2.46,.092,Or);for(let x=-1;x<2;x++)a.box(x*.72,1.25,-.23,.67,2.37,.07,3492181,0,0,0,3)}l.panel(0,i?2.77:2.99,0,2.42*n,.795*n,16777215,0,Me(t,4,4)),i||l.panel(0,2.99,-.036,2.42*n,.795*n,16777215,T,Me(t,4,4)),ke(s,0,2.65,.18,c===un?"#34ffbf":"#ffb234",2.45,.4),a.finish(65),l.finish(72),r.sign=s}function Ed(r){let e=r===2,t=r===3,n=r===1,i=n?2975847:e?1194594:5519142,s=n?un:e?6150399:Ut,a=new j,l=new j(ce,"tiles"),c=new j(ce,"way"),x=new j(ce,"shadow",7);l.floor(0,0,0,14.4,42,n?3888471:e?7438484:7890269,0,[0,0,3,9]),a.box(0,5.1,0,15,.3,42,2700355);for(let o of[-1,1]){if(l.panel(o*7,2.52,0,41,5.2,n?3293510:e?9215393:6844532,-o*T/2,[0,0,9,1]),l.panel(0,2.48,20*o,14,5,5858675,o<0?0:T,[0,0,3,1]),Ie(o*7.36,0,.81,45,6),Ie(0,20.33*o,15,.76,6),a.box(o*6.86,1.38,0,.09,.43,40,i),a.box(o*6.76,1.64,0,.05,.052,40,s,0,0,0,1),a.box(o*6.77,.16,0,.21,.33,40,xt),n)for(let u=0;u<3;u++){let f=2.73+u*.56,d=o*(6.37-u*.17);a.cyl(d,f,0,.255,40,u===1?8803380:3496031,T/2,0,12,2);for(let p=-18;p<20;p+=4)a.cyl(d,f,p,.29,.135,xt,T/2,0,12)}for(let u=-16;u<=16;u+=8){let f=o*(e?3.29:6.32);if(a.box(f,2.49,u,.64,5,.68,xt),a.box(f,1.58,u,.686,.41,.725,i),a.box(f,1.8,u,.71,.041,.737,s,0,0,0,1),Ie(f,u,.67,.67,5),x.floor(f,.017,u,2.9,2.5),e&&c.panel(6.75*o,2.51,u+1,3.8,1,16777215,-o*T/2,Me(4,4,4)),t){let d=o*6.72;for(let p=0;p<6;p++)a.box(d,2.05,u+p*.27,.22,4,.09,9531734)}}}if(n){a.box(0,.017,0,2.4,.033,40,1455683,0,0,0,3);for(let u of[-1,1])a.box(u*1.29,.072,0,.13,.145,40,xt);for(let u=0;u<125;u++)a.box((X()-.5)*1.8,.041,X()*38-19,.12+X()*.45,.007,.024,3237743);for(let u of[14,2,-9,-18])for(let f=-5;f<=5;f++)a.box(f*.25,.097,u,.168,.143,1.79,xt);for(let u of[-1,1])a.box(u*4.85,4.35,0,3.85,.51,40,3226694,0,0,-.52*u);a.floor(ht.x,.024,ht.z,3.3,3.65,1992797),a.ring(ht.x,.05,ht.z,1.54,.039,un,T/2,0,36,1);let o=new j(ce,"way");o.panel(ht.x,2.7,ht.z,2.76,.86,16777215,0,Me(5,4,4)),o.finish(),ke(ce,ht.x,1.51,ht.z,"#24ffc2",3.3,.33),hn(zr,T,0,1,!0),hn(ki,0,1,1,!0)}else if(e){a.box(-5.95,1.87,0,2.02,3.59,39,10266032),a.box(-4.89,1.01,0,.18,.57,39,2385835),Ie(-5.95,0,2.28,39,4);for(let o=-16;o<=16;o+=4)a.box(-4.9,2.24,o,.135,1.18,2.89,1716804,0,0,0,3),a.box(-4.79,2.21,o,.077,1.3,.1,xt),a.box(-4.8,2,o+1.79,.215,3.16,.83,4412008),a.box(-4.66,2.29,o+1.79,.075,.82,.59,1384761),a.box(-4.77,3.3,o,.048,.045,2.97,12451838,0,0,0,1);a.floor(-4.15,.019,0,.31,39,Ut);for(let o of[13,4,-5,-15]){a.box(4.85,.51,o,2.53,.195,.82,4478567);for(let u of[3.9,5.76])a.box(u,.25,o,.15,.5,.5,xt);Ie(4.85,o,2.5,.86,.61,"vault")}hn(Ii,T,7,1,!0),hn(Li,0,0,1,!0),a.box($e.x,1.08,$e.z,1.06,2.16,.54,Or),a.box($e.x,1.4,$e.z+.3,.83,.68,.054,un,0,0,0,1),c.panel($e.x,2.36,$e.z,1.56,.54,16777215,0,Me(8,4,4)),ke(ce,$e.x,1.4,$e.z+.46,"#24ffc8",2.47,.72),Ie($e.x,$e.z,1.05,.51,2.11)}else{hn(oi,T,0,1,!0);for(let f of[-1,1])for(let d of[4,12,-9]){a.box(f*4.79,1.26,d,2.6,2.51,1.14,2370100);for(let p=.43;p<2.5;p+=.42){a.box(f*4.79,p,d+.58,2.57,.097,.18,9476247);for(let v=0;v<6;v++)a.box(f*4.79-1.11+v*.431,p-.21,d+.59,.35,.27,.12,5202280)}Ie(f*4.79,d,2.66,1.32,2.5)}let o=new j;o.cyl(0,.17,Lt.z,1.43,.34,xt,0,0,28),o.cyl(0,.61,Lt.z,.84,.83,Or,0,0,24);for(let f of[.42,.8,1.13])o.ring(0,f,Lt.z,.89,.033,Ut,T/2,0,28,1);o.finish(),Ie(0,Lt.z,1.64,1.68,1.19,"climb"),c.panel(0,3.2,Lt.z,2,.75,16777215,0,Me(10,4,4)),Ri=ue(ce,0,1.9,Lt.z);let u=new j(Ri);for(let f=0;f<3;f++)u.ring(0,0,0,.69-f*.08,.027,f===1?un:Ut,f*T/3,f*T/4,24,1);u.box(0,0,0,.56,.56,.56,16763704,0,.62,.47,1),u.finish(),ke(Ri,0,0,0,"#ffb125",3,.87)}for(let o=-18;o<=18;o+=5.92)a.box(0,4.79,o,13.89,.19,.3,xt),a.box(0,4.63,o,3.46,.11,.44,2173235),a.box(0,4.55,o,3.32,.052,.364,n?10485735:16773335,0,0,0,1),ke(ce,0,4.48,o,n?"#7dffce":"#ffde9e",4.36,.51);let h=n?[[-3.9,5.9,5.36],[-3.2,-1.7,4.96],[3,10,5.98],[2.5,-8,6]]:e?[[.9,9,3],[1.2,-3,3.45]]:[[1.8,9,4.1],[-1.88,2,4.8],[2.65,-4,4.47]];for(let[o,u,f]of h){a.box(o,1.13,u,f,2.26,1.39,i),a.box(o,2.195,u,f+.096,.127,1.45,xt);for(let d of [-1,1]){
 a.box(o,1.75,u+.705*d,f,.084,.035,Ut);
 a.box(o,.144,u+.701*d,f,.215,.05,Or);
 a.box(o,2.075,u+.713*d,f-.16,.045,.033,xt);
 const sections=Math.max(2,Math.round(f/1.26)),step=f/sections;
 for(let q=0;q<sections;q++){
  const cx=o-f*.5+step*(q+.5);
  a.box(cx,.931,u+.71*d,step-.089,1.239,.046,Or);
  a.box(cx,.931,u+.737*d,step-.147,1.17,.029,n?0x365861:e?0x324764:0x735546);
  a.box(cx+step*.23,1.319,u+.765*d,.166,.064,.043,xt);
  if(q%2===0)for(let k=0;k<4;k++)a.box(cx,.546+.089*k,u+.764*d,step*.59,.043,.027,Or);
  a.box(cx-step*.33,1.326,u+.763*d,.069,.024,.042,q%2?Ut:un,0,0,0,1)
 }
 a.box(o+f*.487*d,1.16,u,.082,2.19,1.48,xt)
}
Ie(o,u,f,1.41,2.26,"climb"),x.floor(o,.021,u,f+2.6,3.8)}a.finish(),l.finish(),c.finish(),x.finish()}function vd(){jt=ue(),jt.visible=!1;let r=new j(jt);r.cyl(0,0,0,.61,5.8,12635611,T/2,0,18,2,.47),r.cyl(0,0,-3.64,.046,1.56,15759141,T/2,0,18,2,.625),r.ball(0,.41,-1.65,.426,.478,1.14,1454414,3,14),r.box(0,.67,2.49,.145,1.75,1.31,13320227,0,.25);for(let e of[-1,1])r.rounded(e*2.35,0,.38,4.81,.173,1.45,.075,10267323,-e*.25,0,e*.055,2),r.box(e*4.39,.133,.91,.422,.192,1.45,15948833,-e*.25,0,0,1),r.box(e*1.11,.45,2.64,1.82,.12,.799,11253181,-.28*e),r.cyl(e*1.325,-.247,.273,.382,1.985,xt,T/2,0,14,2),r.cyl(e*1.325,-.247,1.27,.291,.04,7008255,T/2,0,14,1),ke(jt,e*1.325,-.247,1.31,"#4abaff",2.84,.77);r.finish();for(let[e,t,n]of Hr){let i=ue(ce,e,t,n),s=new j(i);s.ring(0,0,0,5.67,.147,16757797,0,0,44,1);for(let a=0;a<12;a++){let l=a*T/6;s.box(5.7*Math.cos(l),5.7*Math.sin(l),0,1.04,.23,.26,16773089,0,0,l,1)}s.finish(185),i.visible=!1,Pn.push(i)}}function Vc(){gd();let r=ce.userData;Te=So(["Лимузин Барона",-4.81,-49.8,T-.081,2169907,6.17,2.18,1.6,"sedan",1],20),Te.boss=!0;let e=new j(Te.root,"way"),t=new j(Te.root);e.panel(0,1.92,0,1.68,.48,16777215,T,Me(14,4,4)),e.finish(35);for(let a of[-1,1])t.box(a*1.075,.733,0,.041,.047,5.36,Ut,0,0,0,1);t.finish(),qe=Ke.reduce((a,l)=>Math.hypot(l.x-58,l.z+34)<Math.hypot(a.x-58,a.z+34)?l:a),qe.type="hq",qe.name="Башня \u2022 Штаб Барона";for(let a of Ke){let l=new j(a.root),c=new j(a.root,"way"),x=a===qe?Ut:un;for(let u of[-1,1])l.box(u*.77,1.51,.396,.063,2.75,.071,x,0,0,0,1);l.box(0,1.52,.328,1.47,2.77,.063,862512,0,0,0,3),l.box(0,2.82,.412,1.62,.077,.066,x,0,0,0,1),l.box(.53,1.28,.431,.046,.48,.097,x),c.panel(0,3.19,.44,1.7,.58,16777215,0,Me(a===qe?9:12,4,4)),l.finish(50),c.finish(47);let h=a.rubble=ue(ce,a.root.position.x,0,a.root.position.z,a.yaw),o=new j(h);o.box(0,.86,-4.65,a.w,1.71,9.3,xt);for(let u=0;u<29;u++)o.box((X()-.5)*(a.w-2),X()*2.9,-X()*5.32,1.22+X()*2.22,X()*1.8+.51,1.18,u%2?4802132:5594981,X(),X(),X());o.finish(130),h.visible=!1,Ro.push(a)}Ro.push(Nt,fn,dn),hn(Nt,0,3,.99),hn(fn,-T/2,1),hn(dn,0,2,1.5),vd(),Jt=ue(ce,24,.12,0),Jt.visible=!1;let n=new j(Jt);for(let a=0;a<5;a++)n.ring(0,1.97,0,1.29-a*.17,.037,a%2?un:Ut,a*T/4,a*1.03,34,1),n.ring(0,.026+a*.014,0,1.07+a*.39,.017,Ut,T/2,0,42,1);n.ball(0,1.97,0,.39,.39,.39,16772832,1,16),n.finish(115),ke(Jt,0,1.97,0,"#ffb02e",9,.96);let i=0,s=0;for(let a=0;a<=3;a++){for(a&&Ed(a),zc[a]=Ge.splice(0);i<Je.length;i++)Je[i].zone=a;for(;s<ri.length;s++)ri[s].zone=a}Io(0)}var Kt=(r,e)=>Math.hypot(r.x-e.x,r.z-e.z),Rn={x:24,z:0,y:.24,type:"rift",name:"Разлом 07"},Hc=["Район 07","Заказ на Барона","Исчезни из виду","Линия 07","Выше крыш","Башня Барона","Сдвиг","Свободная игра"],yd={house:"Войти",hq:"Войти в штаб",drain:"В коллектор",subway:"Спуститься в метро",air:"Взлететь",exit:"На улицу",pipe:"В метро",back:"В коллектор",exitM:"На улицу",hide:"Спрятаться",data:"Забрать план",core:"Взорвать здание",exitH:"Выйти",rift:"Запустить Сдвиг"},Lo="shift07.arc.3",Gc=r=>Math.atan2(Math.sin(r),Math.cos(r)),Gr=class extends Lr{constructor(e){super(e),this.net=new Ur(this),this.patrol=new Nr(this),this.stage=0,this.heat=0,this.zone=0,this.house=null,this.hidden=!1,this.cut=null,this.flight=null,this.rubble=new Set,this.shot=!1;try{let t=JSON.parse(localStorage.getItem(Lo));if(t){this.stage=K(t.stage|0,0,7);for(let n of t.rubble||[])this.ruin(n);this.stage>1&&this.wreck(Te)}}catch{}this.objective()}get end(){return this.stage===7&&!this.cut}reward(e,t){let n=this.beat;super.reward(e,t),this.stage===7&&(this.beat=n)}get cell(){return this.flight?90:this.zone===3?3+this.house.id:this.zone}get location(){return this.flight?"Над городом":this.zone===3?this.house.name:ko[this.zone]}get use(){return this.poi?yd[this.poi.type]:""}save(){if(this.net?.id>0)return!1;let e=super.save();try{return localStorage.setItem(Lo,JSON.stringify({stage:this.stage,rubble:[...this.rubble]})),e}catch{return!1}}reset(){if(!this.net.active){try{localStorage.removeItem(Lo),localStorage.removeItem("shift07.save.2")}catch{}location.reload()}}ruin(e){let t=Ke[e];!t||this.rubble.has(e)||(this.rubble.add(e),t.root.visible=!1,t.rubble.visible=!0,t.destroyed=!0,this.guided===t&&(this.guided=null))}poseData(e){let t=this.flight||this.p;return[t.x,t.y,t.z,Gc(t.face||0),this.cell,this.p.hp,this.p.aim||0,Math.hypot(this.p.vx,this.p.vz),e||this.cut||this.hidden?1:0,this.heat].map(n=>Math.round(n*100)/100)}snapshot(){return{cars:Xe.map(e=>+(e.state===2)),tags:We.map(e=>+!!e.got),xp:this.xp,stage:this.stage,rubble:[...this.rubble],loc:[this.zone,this.house?.id||0,this.p.x,this.p.z,this.p.y,this.look.heading]}}joinTeam(e){if(!e||!Array.isArray(e.cars)){this.net.stop("Нет данных комнаты");return}this.solo={w:this.snapshot(),skills:this.skills,jumps:this.jumps,elapsed:this.playTime},this.skills=[0,0,0],this.loadWorld(e),this.message("В команде \u2022 общее задание")}releaseTeam(e){e&&this.solo&&(this.skills=this.solo.skills,this.playTime=this.solo.elapsed,this.jumps=this.solo.jumps,this.loadWorld(this.solo.w),this.solo=null),this.patrol.show(0)}loadWorld(e){this.cut=null,this.stopFlight(),this.armed=null,this.beat=!1,this.down=0,this.p=Ir(),this.p.hp=this.maxHealth,this.stage=0,this.count=0,this.xp=0,this.tags=0,this.guided=null;for(let c of[...Xe,Te])c.state=0,c.root.visible=!0,c.wreck.visible=!1,c.pulse.visible=!1,c.age=0,c.body.h=c.h,c.wreck.position.y=-.095,c.wreck.rotation.set(0,c.yaw,0);for(let c of Ke)c.root.visible=!0,c.root.scale.y=1,c.rubble.visible=!1,c.destroyed=!1;this.rubble.clear();for(let c of We)c.got=!1,c.root.visible=!0;this.applyWorld(e,!0);let[t,n,i,s,a,l]=Array.isArray(e.loc)&&e.loc.length===6&&e.loc.every(Number.isFinite)?e.loc:[0,0,1.75,42,0,0];this.house=Ke[n|0]||Ke[0],this.travel(K(t|0,0,3),K(i,cityLimits().minX,cityLimits().maxX),K(s,cityLimits().minZ,cityLimits().maxZ),Gc(l),!0),this.p.y=this.p.floor=K(a,0,4);for(let c of[1,-1,1.6,-1.6])if(this.solo&&this.net.active&&!Ge.some(x=>mt(x,i+c,s)<.42)){this.p.x+=c;break}this.objective()}applyWorld(e,t=!1){if(!(!e||!Array.isArray(e.cars)||!Array.isArray(e.tags)||!Array.isArray(e.rubble))){for(let n of Xe)e.cars[n.id]&&n.state!==2&&this.otherWreck(n,!1);We.forEach((n,i)=>{e.tags[i]&&!n.got&&(n.got=!0,n.root.visible=!1,this.tags++)}),this.xp=Math.max(this.xp,K(e.xp|0,0,9280));for(let n of e.rubble.slice(0,Ke.length))Number.isInteger(n)&&n>=0&&n<Ke.length&&this.ruin(n);if(e.stage>this.stage){if(e.stage>=2&&Te.state!==2&&this.wreck(Te),e.stage>=7&&!t&&this.stage===6){this.ending(!1);return}this.stage=K(e.stage|0,0,7)}}}otherWreck(e,t=!0){this.armed===e&&(this.armed=null),this.p.install?.car===e&&(this.p.install=null),this.guided===e&&(this.guided=null),this.wreck(e),e.boss||this.count++,t&&!this.zone&&Kt(this.p,e)<50&&(e.age=1.28,this.fx.blast(e,Kt(this.p,e)),this.patrol.alert(e.boss?2:1))}incoming(e,t){let[n,i]=t;if(!Number.isInteger(i))return!1;if(n===1){let s=i===20?Te:Xe[i];if(!s||s.state===2||s.boss&&this.stage!==1)return!1;this.otherWreck(s),this.reward(140,s.name)}else if(n===2){let s=We[i];if(!s||s.got)return!1;s.got=!0,s.root.visible=!1,this.tags++,this.reward(100,"Жетон команды")}else if(n===3){if(i!==this.stage+1||i>7)return!1;i===7?this.ending(!1):this.advance(i,!1)}else if(n===4){let s=Ke[i];if(!s||s.destroyed||s===qe&&this.stage<5)return!1;this.house===s&&this.zone===3&&this.exitHouse(),this.ruin(i),this.reward(175,s.name),!this.zone&&Kt(s,this.p)<44&&!this.cut&&this.fx.tower(s)}else if([5,6,7].includes(n))this.patrol.incoming(e,t);else return!1;return!0}collect(e){this.net.event(2,e)}advance(e,t=!0){e<=this.stage||(this.stage=e,this.guided=null,t&&this.net.event(3,e),e===1&&!this.zone&&!this.down&&this.movie("boss",4.65,Te),e===2&&!this.zone&&!this.down&&this.movie("escape",3.3,Te),e===3&&(this.heat=0,this.patrol.reset(),this.message("Патруль потерял след. Иди в метро.")),e===4&&this.message("Маршрут получен. Самолёт уже ждёт.",3),e===5&&(this.flight&&(this.stopFlight(),this.travel(0,47,-62,T)),this.message("Цель найдена \u2022 башня Барона",3)),e>=3&&e<7?this.reward(180,Hc[e]):this.save(),this.objective())}blast(){let e=this.armed;e.boss&&this.count--,super.blast(),this.net.event(1,e.id),this.patrol.alert(e.boss?3:1),e.boss&&this.advance(2)}revive(){this.armed&&(this.armed.pulse.visible=!1,this.armed.state=0,this.armed=null),this.travel(0,1.75,42,0,!0)}travel(e,t=0,n=13.32,i=0,s=!1){this.zone=e,Io(e),this.patrol.reset(),this.fx.reset(),this.heat=0,this.hidden=!1,this.act=!1,this.jumpTime=0,this.guided=null;let a=gt(t,n);Object.assign(this.p,{x:t,y:a,z:n,face:-i,floor:a,vx:0,vy:0,vz:0,ground:!0,trick:null,install:null,bend:0}),Object.assign(this.look,{heading:i,pitch:.16,y:a,dist:3.58}),s||(this.message(this.location,1.4),this.fx.sound("arm"),(e===1&&this.stage===2||e===2&&this.stage===3||e===3&&this.house===qe&&this.stage===5)&&this.patrol.alert(e===3?2:1)),this.objective()}exitHouse(){let e=this.house;this.travel(0,e.x+Math.sin(e.yaw)*1.13,e.z+Math.cos(e.yaw)*1.13,Math.atan2(Math.sin(e.yaw),-Math.cos(e.yaw)))}objective(){if(!this.net)return super.objective();if(this.flight){let i=this.flight,s=Hr[i.index];this.mark=s?{x:s[0],y:s[1]-1.94,z:s[2]}:null,this.title="Полёт   •   "+i.points+" / 4",this.hint="Веди самолёт левым стиком",this.poi=this.near=null;return}if(this.zone?this.near=null:(super.objective(),this.near?.driver!=null&&(this.near=null),this.stage===1&&Te.state===0&&this.p.y<.56&&mt(Te.body,this.p.x,this.p.z)<1.86&&(this.near=Te)),this.poi=null,this.armed||this.p.install)return;let e=this.p,t=Vr[this.zone].filter(i=>!i.destroyed);!this.zone&&this.stage===6&&t.push(Rn);let n=t.filter(i=>Kt(i,e)<(i.type==="air"||i===Rn?3.5:2.28)).sort((i,s)=>Kt(i,e)-Kt(s,e))[0];if(n&&(!this.near||Kt(n,e)<mt(this.near.body,e.x,e.z)+.66||this.zone)&&(this.poi=n,this.near=null),this.zone)this.title=ko[this.zone],this.zone===1?(this.mark=this.stage===2?ht:ki,this.hint=this.stage===2?"Спрячься в зелёной зоне":"Найди переход в метро"):this.zone===2?(this.mark=this.stage===3?$e:this.stage===2?Ii:Li,this.hint=this.stage===3?"Найди терминал с маршрутом":this.stage===2?"Вернись в коллектор":"Выход на Литейную"):(this.title=this.house.name,this.mark=this.house===qe&&this.stage<5?oi:Lt,this.hint=this.mark===oi?"Доступ к ядру пока закрыт":"Найди ядро здания");else{let i=[null,Te,Nt,fn,dn,qe,Rn,null][this.stage],s=["","Найди лимузин Барона","Спустись в коллектор","Забери маршрут в метро","Доберись до самолёта","Войди в штаб Барона","Активируй разлом на Портовой","Исследуй район"][this.stage];(i||this.stage===7)&&(this.title=Hc[this.stage],this.hint=s,this.mark=this.guided||i||(this.stage===7?this.mark:null)),!this.stage&&this.count&&!this.near&&(this.title="До задания   "+this.xp+" / 640 XP",this.hint="Машины и жетоны дают опыт"),this.near&&(!i||i===this.near)&&(this.title=this.near.name,this.hint="Выбери действие или садись за руль",this.mark=this.near)}this.poi&&(this.title=this.poi.name,this.hint=this.use,this.poi.type==="air"&&this.stage<4&&(this.hint="Нужен маршрут из метро"))}interact(){let e=this.p,t=this.poi;if(this.armed||e.install||this.near){super.interact();return}if(!t){this.mark&&(this.look.heading=Math.atan2(this.mark.x-e.x,e.z-this.mark.z),this.look.pitch=.19,this.message(this.hint));return}if(!(e.trick||this.down))if(t===Nt)this.travel(1);else if(t===fn)this.travel(2,0,-13.3,T);else if(t===zr)this.travel(0,Nt.x,10.45,T);else if(t===Li)this.travel(0,54.1,-13.1,-T/2);else if(t===Ii)this.travel(1,0,-13.34,T);else if(t===ki)this.travel(2);else if(t===ht)this.hidden=!0,this.patrol.reset(),this.heat=0,this.stage===2?this.advance(3):this.message("Патруль потерял след");else if(t===$e)this.stage===3?(this.advance(4),this.movie("metro",3.8,$e)):this.message(this.stage>3?"Маршрут уже получен":"Сначала найди укрытие в коллекторе");else if(t===dn)this.stage>=4?this.takeoff():this.message("Нужен маршрут из метро");else if(t===oi)this.exitHouse();else if(t===Lt){let n=this.house;if(n===qe&&this.stage<5){this.message("Сначала выполни задание с самолётом");return}this.exitHouse(),this.net.event(4,n.id),this.ruin(n.id),this.reward(175,n.name),n===qe&&this.advance(6),this.movie("tower",5.38,n)}else t===Rn?this.ending(!0):(this.house=t,this.travel(3))}takeoff(){this.flight={x:0,y:54,z:74,vx:0,vy:0,index:0,points:0},this.mark=null,this.patrol.reset(),this.fx.reset(),this.heat=0,jt.visible=!0,Pn.forEach(e=>e.visible=!0),this.message("Пролети через 4 кольца из 6",2.4),this.fx.note(95,470,2.1,.19),this.fly(0,{right:0,forward:0})}stopFlight(){this.flight=null,jt.visible=!1,Pn.forEach(e=>e.visible=!1)}fly(e,t){let n=this.flight,i=Hr[n.index],s=(a,l)=>K(l*7.9+K(a*.66,-1.92,1.92)*(1-Math.abs(l)),-8,8);n.vx=Ve(n.vx,s(i[0]-n.x,t.right),1-Math.exp(-e*5.2)),n.vy=Ve(n.vy,s(i[1]-n.y,t.forward),1-Math.exp(-e*5.2)),n.x=K(n.x+n.vx*e,-25,40),n.y=K(n.y+n.vy*e,46,74),n.z-=e*9.3,jt.position.set(n.x,n.y,n.z),jt.rotation.set(n.vy*.037,-n.vx*.028,-n.vx*.083,"YXZ");for(let a=0;a<Pn.length;a++)Pn[a].rotation.z=this.time*.36;n.z<=i[2]&&(Math.hypot(n.x-i[0],n.y-i[1])<5.68?(n.points++,this.fx.chime(),this.message("Кольцо  \u2022  "+n.points+" / 4",1.22)):this.message("Промах",1),Pn[n.index++].visible=!1,n.index===6&&(this.stopFlight(),this.travel(0,47,-64,T),n.points>=4?(this.stage===4&&this.advance(5),this.movie("flight",4.2,qe)):(this.message("Нужно 4 кольца. Вернись к самолёту.",3.1),this.look.heading=0))),this.objective()}movie(e,t,n){this.heat=0,this.patrol.reset(),this.act=!1,this.jumpTime=0,this.cut={kind:e,duration:t,subject:n,t:0,seq:0},this.fx.note(79,48,t,.2),this.fx.note(168,196,t,.086),e==="tower"&&(n.root.visible=!0,n.rubble.visible=!1)}ending(e){this.stage>=7||(this.stopFlight(),this.travel(0,24,3.8,0,!0),this.stage=7,this.movie("end",13.6,Rn),e&&this.net.event(3,7),this.save())}skip(){let e=this.cut;if(e){if(e.kind==="end"){this.beat=!0;for(let t of Ke)t.root.scale.y=1,t.root.visible=!t.destroyed,t.rubble.visible=!!t.destroyed;this.fx.reset(),this.save()}e.kind==="tower"&&(e.subject.root.visible=!1,e.subject.rubble.visible=!0,e.subject.root.scale.y=1),this.cut=null,(e.kind==="tower"||e.kind==="escape")&&this.patrol.alert(e.kind==="escape"?3:2),this.objective()}}roll(e){let t=this.cut,n=t.subject,i=t.t+=e;if(t.kind==="tower"&&(i>1.17&&!t.seq&&(t.seq=1,this.fx.tower(n)),n.root.scale.y=Math.max(.041,1-K((i-1.42)/2.49)**2),n.rubble.visible=i>2.6),t.kind==="end"){i>1.8&&!t.ignition&&(this.fx.tower(Rn,2.1),t.ignition=!0);let s=Math.max(0,i-2.37)*14;for(let l of Ke){let c=(s-Kt(l,Rn))/22;l.destroyed||c<=0||(l.root.scale.y=Math.max(.042,1-K(c)**2),l.root.visible=c<1,l.rubble.visible=c>.61)}let a=[[24,0],[7,4],[46,-5],[-10,1],[0,24],[48,-32],[0,-44],[50,44],[87,3],[0,-65],[48,61],[28,-11]];if(i>2.62+t.seq*.59&&t.seq<a.length){let[l,c]=a[t.seq++];this.fx.tower({x:l,z:c},1.32,!0)}}i>=t.duration&&this.skip()}step(e,t){if(Jt.visible=this.stage===6||this.cut?.kind==="end"&&this.cut.t<2.8,Jt.visible&&(Jt.rotation.y+=e*(this.cut?4:1.04),Jt.position.y=.12+Math.sin(this.time*2)*.08),this.cut||this.flight){this.time+=e,this.timeout-=e,this.playTime+=e,this.act=!1,this.jumpTime=0,this.cut?this.roll(e):this.fly(e,t);return}super.step(e,t),this.stage===0&&this.level>=3&&!this.down&&!this.cut&&this.advance(1),!(this.flight||this.cut)&&(this.zone===3&&(Ri.rotation.y+=e),this.hidden&&Kt(this.p,ht)>2.6&&(this.hidden=!1),this.patrol.step(e,t.shoot||this.shot),this.shot=!1)}camera(e,t,n=0){if(!this.cut&&!this.flight)return super.camera(e,t,n);let i=54;if(this.flight){let s=this.flight;e.position.set(s.x-s.vx*.22,s.y+3.3,s.z+12.38),e.lookAt(s.x+s.vx*.17,s.y+.47,s.z-8),i=61}else{let s=this.cut,a=s.subject,l=s.t/s.duration,c=s.t,x=()=>n*(Math.random()-.5);if(s.kind==="boss"||s.kind==="escape"){let h=(s.kind==="boss"?1.1:2.6)-l*1.52;e.position.set(a.x+Math.cos(h)*7+x(),1.72+2.38*(1-l)+x(),a.z+Math.sin(h)*8.4),e.lookAt(a.x,1.18,a.z),i=49}else if(s.kind==="metro")e.position.set(1.7+l*1.91,2.38,a.z+4.64-2*l),e.lookAt(a.x,1.41,a.z);else if(s.kind==="end")if(c<3.12)e.position.set(24+Math.sin(c)*3,2.6+c,9.21-c*.83),e.lookAt(24,2.91,0),i=61.1;else if(c<6.56)e.position.set(0,11+(c-3.1)*5.23,39+c*2),e.lookAt(13,9,0),i=66;else{let h=.38+(c-6.56)*.127;e.position.set(24+Math.cos(h)*98+x(),58+3.8*(c-6.56)+x(),Math.sin(h)*97),e.lookAt(24,7.3,1),i=58}else{let h=s.kind==="flight"?19:14.81,o=a.yaw+(l-.46)*.84;e.position.set(a.x+Math.sin(o)*h+x(),(s.kind==="flight"?34-24*l:6.4+l*9.2)+x(),a.z+Math.cos(o)*h+x()),e.lookAt(a.x,8.52-l*4.4,a.z),i=65}}return e.fov=i,e.updateProjectionMatrix(),e.updateMatrixWorld(),0}overlay(e,t,n){let i=this.fx.g,s=this.cut;if(this.flight)return;if(!s){this.patrol.draw(e,t,n);return}let a=s.t;i.save();let l={boss:["01   /   ЗАКАЗ НА БАРОНА","В лимузине \u2014 ключ от башни."],escape:["02   /   ТРЕВОГА","Барон выбыл. Уходи через коллектор."],metro:["03   /   МАРШРУТ ПОЛУЧЕН","Лети через кольца над эвакуированным районом."],flight:["04   /   БАШНЯ БАРОНА","Вход в штаб открыт. Найди ядро."],tower:["05   /   ОБРУШЕНИЕ",this.stage===6?"Разлом появился в центре Портовой.":"Полиция уже в пути."],end:["07   /   СДВИГ",a<4?"Район эвакуирован. Разлом открыт.":a<9?"Волна достигла окраин.":"Связь с районом потеряна."]},[c,x]=l[s.kind];if(s.kind==="end"&&a>1.7){let h=a-1.7,o=wn(e,t,n)(24,2+Math.min(19,h*3.2),0);i.globalCompositeOperation="lighter";let u=o.s*(8+Math.min(54,h*13.8));it(i,o.x,o.y,u*1.86,u*1.37,"#ff791f",.78),it(i,o.x,o.y,u*1.2,u*.9,"#ffdb98",.72),it(i,o.x,o.y,u*3,u*.125,"#ffc079",.7);let f=o.s*h*13.8;for(let d=0;d<3;d++)i.globalAlpha=K(1-h/10)*.63,i.strokeStyle=d===2?"#ff8b40":"#ffce98",i.lineWidth=2+5*d,i.beginPath(),i.ellipse(o.x,o.y+u*.24,f*(1+d*.03),f*.48,0,0,T*2),i.stroke();i.globalCompositeOperation="source-over",i.globalAlpha=K(1-Math.abs(h-.55)*1.7)*.8,i.fillStyle="#ffedcd",i.fillRect(0,0,t,n),i.globalAlpha=K((a-11.14)/2.1),i.fillStyle="#04080e",i.fillRect(0,0,t,n)}i.globalAlpha=1,i.fillStyle="#030509",i.fillRect(0,0,t,n*.092),i.fillRect(0,n*.88,t,n*.12),i.textAlign="center",i.fillStyle="#fff",i.font=K(n*.035,13,22)+"px OS, sans-serif",i.fillText(x,t*.5,n*.951),i.fillStyle="#ffbe49",i.font=K(n*.029,11,18)+"px OS, sans-serif",i.fillText(c,t*.5,n*.058),i.restore()}};var Uo=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return Cd(e).buffer}};function Cd(r){let e=0;for(let i of r)e+=i.byteLength;let t=new Uint8Array(e),n=0;for(let i of r){let s=new Uint8Array(i.buffer,i.byteOffset,i.byteLength);t.set(s,n),n+=i.byteLength}return t}function zo(r){return new No(r).unpack()}function Vo(r){let e=new Oo,t=e.pack(r);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var No=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),n=0,i="",s,a;for(;n<e;)s=t[n],s<160?(a=s,n++):(s^192)<32?(a=(s&31)<<6|t[n+1]&63,n+=2):(s^224)<16?(a=(s&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(a=(s&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),i+=String.fromCodePoint(a);return this.index+=e,i}unpack_array(e){let t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){let t={};for(let n=0;n<e;n++){let i=this.unpack();t[i]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,i=e&8388607|8388608;return(t===0?1:-1)*i*2**(n-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,i=(e>>20&2047)-1023,a=(e&1048575|1048576)*2**(i-20)+t*2**(i-52);return(n===0?1:-1)*a}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Oo=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let n=i=>{if(i<t){let s=this.pack(e[i]);return s instanceof Promise?s.then(()=>n(i+1)):n(i+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let n=Math.floor(Math.log(e)/Math.LN2),i=e/2**n-1,s=Math.floor(i*2**52),a=2**32,l=t<<31|n+1023<<20|s/a&1048575,c=s%a;this._bufferBuilder.append(203),this.pack_int32(l),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");let i=s=>{if(s<t.length){let a=t[s];if(e.hasOwnProperty(a)){this.pack(a);let l=this.pack(e[a]);if(l instanceof Promise)return l.then(()=>i(s+1))}return i(s+1)}};return i(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Uo,this._textEncoder=new TextEncoder}};var Xc=!0,qc=!0;function ai(r,e,t){let n=r.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function Ot(r,e,t){if(!r.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Ui("Unable to polyfill events");return}let i=r.RTCPeerConnection.prototype,s=i.addEventListener;i.addEventListener=function(l,c){if(l!==e)return s.apply(this,arguments);let x=h=>{let o=t(h);o&&(c.handleEvent?c.handleEvent(o):c(o))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,x),s.apply(this,[l,x])};let a=i.removeEventListener;i.removeEventListener=function(l,c){if(l!==e||!this._eventMap||!this._eventMap[e])return a.apply(this,arguments);if(!this._eventMap[e].has(c))return a.apply(this,arguments);let x=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[l,x])},Object.defineProperty(i,"on"+e,{get(){return this["_on"+e]},set(l){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),l&&this.addEventListener(e,this["_on"+e]=l)},enumerable:!0,configurable:!0})}function Yc(r){return typeof r!="boolean"?new Error("Argument type: "+typeof r+". Please use a boolean."):(Xc=r,r?"adapter.js logging disabled":"adapter.js logging enabled")}function Zc(r){return typeof r!="boolean"?new Error("Argument type: "+typeof r+". Please use a boolean."):(qc=!r,"adapter.js deprecation warnings "+(r?"disabled":"enabled"))}function Ui(){if(typeof window=="object"){if(Xc)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function ci(r,e){qc&&console.warn(r+" is deprecated, please use "+e+" instead.")}function jc(r){let e={browser:null,version:null};if(typeof r>"u"||!r.navigator||!r.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=r;if(t.userAgentData&&t.userAgentData.brands){let n=t.userAgentData.brands.find(i=>i.brand==="Chromium");if(n){let i=parseInt(n.version,10);if(i>=90)return{browser:"chrome",version:i}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(ai(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||r.isSecureContext===!1&&r.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(ai(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(r.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(ai(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=r.RTCRtpTransceiver&&"currentDirection"in r.RTCRtpTransceiver.prototype,e._safariVersion=ai(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Wc(r){return Object.prototype.toString.call(r)==="[object Object]"}function Go(r){return Wc(r)?Object.keys(r).reduce(function(e,t){let n=Wc(r[t]),i=n?Go(r[t]):r[t],s=n&&!Object.keys(i).length;return i===void 0||s?e:Object.assign(e,{[t]:i})},{}):r}function Ho(r,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Ho(r,r.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(i=>{Ho(r,r.get(i),t)})}))}function Wo(r,e,t){let n=t?"outbound-rtp":"inbound-rtp",i=new Map;if(e===null)return i;let s=[];return r.forEach(a=>{a.type==="track"&&a.trackIdentifier===e.id&&s.push(a)}),s.forEach(a=>{r.forEach(l=>{l.type===n&&l.trackId===a.id&&Ho(r,l,i)})}),i}var qr={};mi(qr,{fixNegotiationNeeded:()=>Jo,shimAddTrackRemoveTrack:()=>jo,shimAddTrackRemoveTrackWithNative:()=>Kc,shimGetSendersWithDtmf:()=>Yo,shimGetUserMedia:()=>Wr,shimMediaStream:()=>Xo,shimOnTrack:()=>qo,shimPeerConnection:()=>Xr,shimSenderReceiverGetStats:()=>Zo});var Jc=Ui;function Wr(r,e){if(e.version>=64)return;let t=r&&r.navigator;if(!t.mediaDevices)return;let n=function(l){if(typeof l!="object"||l.mandatory||l.optional)return l;let c={};return Object.keys(l).forEach(x=>{if(x==="require"||x==="advanced"||x==="mediaSource")return;let h=typeof l[x]=="object"?l[x]:{ideal:l[x]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let o=function(u,f){return u?u+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let u={};typeof h.ideal=="number"?(u[o("min",x)]=h.ideal,c.optional.push(u),u={},u[o("max",x)]=h.ideal,c.optional.push(u)):(u[o("",x)]=h.ideal,c.optional.push(u))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[o("",x)]=h.exact):["min","max"].forEach(u=>{h[u]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[o(u,x)]=h[u])})}),l.advanced&&(c.optional=(c.optional||[]).concat(l.advanced)),c},i=function(l,c){if(e.version>=61)return c(l);if(l=JSON.parse(JSON.stringify(l)),l&&typeof l.audio=="object"){let x=function(h,o,u){o in h&&!(u in h)&&(h[u]=h[o],delete h[o])};l=JSON.parse(JSON.stringify(l)),x(l.audio,"autoGainControl","googAutoGainControl"),x(l.audio,"noiseSuppression","googNoiseSuppression"),l.audio=n(l.audio)}if(l&&typeof l.video=="object"){let x=l.video.facingMode;x=x&&(typeof x=="object"?x:{ideal:x});let h=e.version<66;if(x&&(x.exact==="user"||x.exact==="environment"||x.ideal==="user"||x.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete l.video.facingMode;let o;if(x.exact==="environment"||x.ideal==="environment"?o=["back","rear"]:(x.exact==="user"||x.ideal==="user")&&(o=["front"]),o)return t.mediaDevices.enumerateDevices().then(u=>{u=u.filter(d=>d.kind==="videoinput");let f=u.find(d=>o.some(p=>d.label.toLowerCase().includes(p)));return!f&&u.length&&o.includes("back")&&(f=u[u.length-1]),f&&(l.video.deviceId=x.exact?{exact:f.deviceId}:{ideal:f.deviceId}),l.video=n(l.video),Jc("chrome: "+JSON.stringify(l)),c(l)})}l.video=n(l.video)}return Jc("chrome: "+JSON.stringify(l)),c(l)},s=function(l){return e.version>=64?l:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[l.name]||l.name,message:l.message,constraint:l.constraint||l.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(l,c,x){i(l,h=>{t.webkitGetUserMedia(h,c,o=>{x&&x(s(o))})})};if(t.getUserMedia=a.bind(t),t.mediaDevices.getUserMedia){let l=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return i(c,x=>l(x).then(h=>{if(x.audio&&!h.getAudioTracks().length||x.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(o=>{o.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(s(h))))}}}function Xo(r){r.MediaStream=r.MediaStream||r.webkitMediaStream}function qo(r,e){if(!(e.version>102))if(typeof r=="object"&&r.RTCPeerConnection&&!("ontrack"in r.RTCPeerConnection.prototype)){Object.defineProperty(r.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});let t=r.RTCPeerConnection.prototype.setRemoteDescription;r.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=i=>{i.stream.addEventListener("addtrack",s=>{let a;r.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===s.track.id):a={track:s.track};let l=new Event("track");l.track=s.track,l.receiver=a,l.transceiver={receiver:a},l.streams=[i.stream],this.dispatchEvent(l)}),i.stream.getTracks().forEach(s=>{let a;r.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===s.id):a={track:s};let l=new Event("track");l.track=s,l.receiver=a,l.transceiver={receiver:a},l.streams=[i.stream],this.dispatchEvent(l)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Ot(r,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Yo(r){if(typeof r=="object"&&r.RTCPeerConnection&&!("getSenders"in r.RTCPeerConnection.prototype)&&"createDTMFSender"in r.RTCPeerConnection.prototype){let e=function(i,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=i.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:i}};if(!r.RTCPeerConnection.prototype.getSenders){r.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let i=r.RTCPeerConnection.prototype.addTrack;r.RTCPeerConnection.prototype.addTrack=function(l,c){let x=i.apply(this,arguments);return x||(x=e(this,l),this._senders.push(x)),x};let s=r.RTCPeerConnection.prototype.removeTrack;r.RTCPeerConnection.prototype.removeTrack=function(l){s.apply(this,arguments);let c=this._senders.indexOf(l);c!==-1&&this._senders.splice(c,1)}}let t=r.RTCPeerConnection.prototype.addStream;r.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(a=>{this._senders.push(e(this,a))})};let n=r.RTCPeerConnection.prototype.removeStream;r.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],n.apply(this,[s]),s.getTracks().forEach(a=>{let l=this._senders.find(c=>c.track===a);l&&this._senders.splice(this._senders.indexOf(l),1)})}}else if(typeof r=="object"&&r.RTCPeerConnection&&"getSenders"in r.RTCPeerConnection.prototype&&"createDTMFSender"in r.RTCPeerConnection.prototype&&r.RTCRtpSender&&!("dtmf"in r.RTCRtpSender.prototype)){let e=r.RTCPeerConnection.prototype.getSenders;r.RTCPeerConnection.prototype.getSenders=function(){let n=e.apply(this,[]);return n.forEach(i=>i._pc=this),n},Object.defineProperty(r.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Zo(r,e){if(e.version>=67||!(typeof r=="object"&&r.RTCPeerConnection&&r.RTCRtpSender&&r.RTCRtpReceiver))return;if(!("getStats"in r.RTCRtpSender.prototype)){let n=r.RTCPeerConnection.prototype.getSenders;n&&(r.RTCPeerConnection.prototype.getSenders=function(){let a=n.apply(this,[]);return a.forEach(l=>l._pc=this),a});let i=r.RTCPeerConnection.prototype.addTrack;i&&(r.RTCPeerConnection.prototype.addTrack=function(){let a=i.apply(this,arguments);return a._pc=this,a}),r.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(l=>Wo(l,a.track,!0))}}if(!("getStats"in r.RTCRtpReceiver.prototype)){let n=r.RTCPeerConnection.prototype.getReceivers;n&&(r.RTCPeerConnection.prototype.getReceivers=function(){let s=n.apply(this,[]);return s.forEach(a=>a._pc=this),s}),Ot(r,"track",i=>(i.receiver._pc=i.srcElement,i)),r.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(a=>Wo(a,s.track,!1))}}if(!("getStats"in r.RTCRtpSender.prototype&&"getStats"in r.RTCRtpReceiver.prototype))return;let t=r.RTCPeerConnection.prototype.getStats;r.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof r.MediaStreamTrack){let i=arguments[0],s,a,l;return this.getSenders().forEach(c=>{c.track===i&&(s?l=!0:s=c)}),this.getReceivers().forEach(c=>(c.track===i&&(a?l=!0:a=c),c.track===i)),l||s&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Kc(r){r.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let e=r.RTCPeerConnection.prototype.addTrack;r.RTCPeerConnection.prototype.addTrack=function(a,l){if(!l)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[l.id]?this._shimmedLocalStreams[l.id].indexOf(c)===-1&&this._shimmedLocalStreams[l.id].push(c):this._shimmedLocalStreams[l.id]=[l,c],c};let t=r.RTCPeerConnection.prototype.addStream;r.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(x=>{if(this.getSenders().find(o=>o.track===x))throw new DOMException("Track already exists.","InvalidAccessError")});let l=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(x=>l.indexOf(x)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};let n=r.RTCPeerConnection.prototype.removeStream;r.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],n.apply(this,arguments)};let i=r.RTCPeerConnection.prototype.removeTrack;r.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(l=>{let c=this._shimmedLocalStreams[l].indexOf(a);c!==-1&&this._shimmedLocalStreams[l].splice(c,1),this._shimmedLocalStreams[l].length===1&&delete this._shimmedLocalStreams[l]}),i.apply(this,arguments)}}function jo(r,e){if(!r.RTCPeerConnection)return;if(r.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Kc(r);let t=r.RTCPeerConnection.prototype.getLocalStreams;r.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(o=>this._reverseStreams[o.id])};let n=r.RTCPeerConnection.prototype.addStream;r.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(o=>{if(this.getSenders().find(f=>f.track===o))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let o=new r.MediaStream(h.getTracks());this._streams[h.id]=o,this._reverseStreams[o.id]=h,h=o}n.apply(this,[h])};let i=r.RTCPeerConnection.prototype.removeStream;r.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},i.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},r.RTCPeerConnection.prototype.addTrack=function(h,o){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let u=[].slice.call(arguments,1);if(u.length!==1||!u[0].getTracks().find(p=>p===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(p=>p.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let d=this._streams[o.id];if(d)d.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let p=new r.MediaStream([h]);this._streams[o.id]=p,this._reverseStreams[p.id]=o,this.addStream(p)}return this.getSenders().find(p=>p.track===h)};function s(x,h){let o=h.sdp;return Object.keys(x._reverseStreams||[]).forEach(u=>{let f=x._reverseStreams[u],d=x._streams[f.id];o=o.replace(new RegExp(d.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:o})}function a(x,h){let o=h.sdp;return Object.keys(x._reverseStreams||[]).forEach(u=>{let f=x._reverseStreams[u],d=x._streams[f.id];o=o.replace(new RegExp(f.id,"g"),d.id)}),new RTCSessionDescription({type:h.type,sdp:o})}["createOffer","createAnswer"].forEach(function(x){let h=r.RTCPeerConnection.prototype[x],o={[x](){let u=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[d=>{let p=s(this,d);u[0].apply(null,[p])},d=>{u[1]&&u[1].apply(null,d)},arguments[2]]):h.apply(this,arguments).then(d=>s(this,d))}};r.RTCPeerConnection.prototype[x]=o[x]});let l=r.RTCPeerConnection.prototype.setLocalDescription;r.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?l.apply(this,arguments):(arguments[0]=a(this,arguments[0]),l.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(r.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(r.RTCPeerConnection.prototype,"localDescription",{get(){let x=c.get.apply(this);return x.type===""?x:s(this,x)}}),r.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let u;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(p=>h.track===p)&&(u=this._streams[f])}),u&&(u.getTracks().length===1?this.removeStream(this._reverseStreams[u.id]):u.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Xr(r,e){!r.RTCPeerConnection&&r.webkitRTCPeerConnection&&(r.RTCPeerConnection=r.webkitRTCPeerConnection),r.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=r.RTCPeerConnection.prototype[t],i={[t](){return arguments[0]=new(t==="addIceCandidate"?r.RTCIceCandidate:r.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};r.RTCPeerConnection.prototype[t]=i[t]})}function Jo(r,e){e.version>102||Ot(r,"negotiationneeded",t=>{let n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}var jr={};mi(jr,{shimAddTransceiver:()=>ia,shimCreateAnswer:()=>oa,shimCreateOffer:()=>sa,shimGetDisplayMedia:()=>$c,shimGetParameters:()=>ra,shimGetStats:()=>$o,shimGetUserMedia:()=>Yr,shimOnTrack:()=>Ko,shimPeerConnection:()=>Zr,shimRTCDataChannel:()=>na,shimReceiverGetStats:()=>ea,shimRemoveStream:()=>ta,shimSenderGetStats:()=>Qo});function Yr(r,e){let t=r&&r.navigator;if(!t.mediaDevices)return;let n=r&&r.MediaStreamTrack;if(t.getUserMedia=function(i,s,a){ci("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(i).then(s,a)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let i=function(a,l,c){l in a&&!(c in a)&&(a[c]=a[l],delete a[l])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),i(a.audio,"autoGainControl","mozAutoGainControl"),i(a.audio,"noiseSuppression","mozNoiseSuppression")),s(a)},n&&n.prototype.getSettings){let a=n.prototype.getSettings;n.prototype.getSettings=function(){let l=a.apply(this,arguments);return i(l,"mozAutoGainControl","autoGainControl"),i(l,"mozNoiseSuppression","noiseSuppression"),l}}if(n&&n.prototype.applyConstraints){let a=n.prototype.applyConstraints;n.prototype.applyConstraints=function(l){return this.kind==="audio"&&typeof l=="object"&&(l=JSON.parse(JSON.stringify(l)),i(l,"autoGainControl","mozAutoGainControl"),i(l,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[l])}}}}function $c(r,e){r.navigator.mediaDevices&&(r.navigator.mediaDevices&&"getDisplayMedia"in r.navigator.mediaDevices||(r.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){let i=new DOMException("getDisplayMedia without video constraints is undefined");return i.name="NotFoundError",i.code=8,Promise.reject(i)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,r.navigator.mediaDevices.getUserMedia(n)}))}function Ko(r){typeof r=="object"&&r.RTCTrackEvent&&"receiver"in r.RTCTrackEvent.prototype&&!("transceiver"in r.RTCTrackEvent.prototype)&&Object.defineProperty(r.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Zr(r,e){typeof r!="object"||!(r.RTCPeerConnection||r.mozRTCPeerConnection)||(!r.RTCPeerConnection&&r.mozRTCPeerConnection&&(r.RTCPeerConnection=r.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let n=r.RTCPeerConnection.prototype[t],i={[t](){return arguments[0]=new(t==="addIceCandidate"?r.RTCIceCandidate:r.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};r.RTCPeerConnection.prototype[t]=i[t]}))}function $o(r,e){if(typeof r!="object"||!(r.RTCPeerConnection||r.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=r.RTCPeerConnection.prototype.getStats;r.RTCPeerConnection.prototype.getStats=function(){let[s,a,l]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[s||null]).then(c=>{if(e.version<53&&!a)try{c.forEach(x=>{x.type=t[x.type]||x.type})}catch(x){if(x.name!=="TypeError")throw x;c.forEach((h,o)=>{c.set(o,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(a,l)}}function Qo(r){if(!(typeof r=="object"&&r.RTCPeerConnection&&r.RTCRtpSender)||r.RTCRtpSender&&"getStats"in r.RTCRtpSender.prototype)return;let e=r.RTCPeerConnection.prototype.getSenders;e&&(r.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i});let t=r.RTCPeerConnection.prototype.addTrack;t&&(r.RTCPeerConnection.prototype.addTrack=function(){let i=t.apply(this,arguments);return i._pc=this,i}),r.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function ea(r){if(!(typeof r=="object"&&r.RTCPeerConnection&&r.RTCRtpSender)||r.RTCRtpSender&&"getStats"in r.RTCRtpReceiver.prototype)return;let e=r.RTCPeerConnection.prototype.getReceivers;e&&(r.RTCPeerConnection.prototype.getReceivers=function(){let n=e.apply(this,[]);return n.forEach(i=>i._pc=this),n}),Ot(r,"track",t=>(t.receiver._pc=t.srcElement,t)),r.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function ta(r){!r.RTCPeerConnection||"removeStream"in r.RTCPeerConnection.prototype||(r.RTCPeerConnection.prototype.removeStream=function(t){ci("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function na(r){r.DataChannel&&!r.RTCDataChannel&&(r.RTCDataChannel=r.DataChannel)}function ia(r,e){if(!(typeof r=="object"&&r.RTCPeerConnection)||e.version>=110)return;let t=r.RTCPeerConnection.prototype.addTransceiver;t&&(r.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let i=arguments[1]&&arguments[1].sendEncodings;i===void 0&&(i=[]),i=[...i];let s=i.length>0;s&&i.forEach(l=>{if("rid"in l&&!/^[a-z0-9]{0,16}$/i.test(l.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in l&&!(parseFloat(l.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in l&&!(parseFloat(l.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=t.apply(this,arguments);if(s){let{sender:l}=a,c=l.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=i,l.sendEncodings=i,this.setParametersPromises.push(l.setParameters(c).then(()=>{delete l.sendEncodings}).catch(()=>{delete l.sendEncodings})))}return a})}function ra(r,e){if(!(typeof r=="object"&&r.RTCRtpSender)||e.version>=110)return;let t=r.RTCRtpSender.prototype.getParameters;t&&(r.RTCRtpSender.prototype.getParameters=function(){let i=t.apply(this,arguments);return"encodings"in i||(i.encodings=[].concat(this.sendEncodings||[{}])),i})}function sa(r,e){if(!(typeof r=="object"&&r.RTCPeerConnection)||e.version>=110)return;let t=r.RTCPeerConnection.prototype.createOffer;r.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function oa(r,e){if(!(typeof r=="object"&&r.RTCPeerConnection)||e.version>=110)return;let t=r.RTCPeerConnection.prototype.createAnswer;r.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Jr={};mi(Jr,{shimAudioContext:()=>da,shimCallbacksAPI:()=>la,shimConstraints:()=>Qc,shimCreateOfferLegacy:()=>fa,shimGetUserMedia:()=>xa,shimLocalStreamsAPI:()=>aa,shimRTCIceServerUrls:()=>ha,shimRemoteStreamsAPI:()=>ca,shimTrackEventTransceiver:()=>ua});function aa(r){if(!(typeof r!="object"||!r.RTCPeerConnection)){if("getLocalStreams"in r.RTCPeerConnection.prototype||(r.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in r.RTCPeerConnection.prototype)){let e=r.RTCPeerConnection.prototype.addTrack;r.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(i=>e.call(this,i,n)),n.getVideoTracks().forEach(i=>e.call(this,i,n))},r.RTCPeerConnection.prototype.addTrack=function(n,...i){return i&&i.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in r.RTCPeerConnection.prototype||(r.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);let i=t.getTracks();this.getSenders().forEach(s=>{i.includes(s.track)&&this.removeTrack(s)})})}}function ca(r){if(!(typeof r!="object"||!r.RTCPeerConnection)&&("getRemoteStreams"in r.RTCPeerConnection.prototype||(r.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in r.RTCPeerConnection.prototype))){Object.defineProperty(r.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(i=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(i))return;this._remoteStreams.push(i);let s=new Event("addstream");s.stream=i,this.dispatchEvent(s)})})}});let e=r.RTCPeerConnection.prototype.setRemoteDescription;r.RTCPeerConnection.prototype.setRemoteDescription=function(){let n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(i){i.streams.forEach(s=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(s)>=0)return;n._remoteStreams.push(s);let a=new Event("addstream");a.stream=s,n.dispatchEvent(a)})}),e.apply(n,arguments)}}}function la(r){if(typeof r!="object"||!r.RTCPeerConnection)return;let e=r.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,i=e.setLocalDescription,s=e.setRemoteDescription,a=e.addIceCandidate;e.createOffer=function(x,h){let o=arguments.length>=2?arguments[2]:arguments[0],u=t.apply(this,[o]);return h?(u.then(x,h),Promise.resolve()):u},e.createAnswer=function(x,h){let o=arguments.length>=2?arguments[2]:arguments[0],u=n.apply(this,[o]);return h?(u.then(x,h),Promise.resolve()):u};let l=function(c,x,h){let o=i.apply(this,[c]);return h?(o.then(x,h),Promise.resolve()):o};e.setLocalDescription=l,l=function(c,x,h){let o=s.apply(this,[c]);return h?(o.then(x,h),Promise.resolve()):o},e.setRemoteDescription=l,l=function(c,x,h){let o=a.apply(this,[c]);return h?(o.then(x,h),Promise.resolve()):o},e.addIceCandidate=l}function xa(r){let e=r&&r.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=i=>n(Qc(i))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(n,i,s){e.mediaDevices.getUserMedia(n).then(i,s)}.bind(e))}function Qc(r){return r&&r.video!==void 0?Object.assign({},r,{video:Go(r.video)}):r}function ha(r){if(!r.RTCPeerConnection)return;let e=r.RTCPeerConnection;r.RTCPeerConnection=function(n,i){if(n&&n.iceServers){let s=[];for(let a=0;a<n.iceServers.length;a++){let l=n.iceServers[a];l.urls===void 0&&l.url?(ci("RTCIceServer.url","RTCIceServer.urls"),l=JSON.parse(JSON.stringify(l)),l.urls=l.url,delete l.url,s.push(l)):s.push(n.iceServers[a])}n.iceServers=s}return new e(n,i)},r.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(r.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function ua(r){typeof r=="object"&&r.RTCTrackEvent&&"receiver"in r.RTCTrackEvent.prototype&&!("transceiver"in r.RTCTrackEvent.prototype)&&Object.defineProperty(r.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function fa(r){let e=r.RTCPeerConnection.prototype.createOffer;r.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);let i=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&i?i.direction==="sendrecv"?i.setDirection?i.setDirection("sendonly"):i.direction="sendonly":i.direction==="recvonly"&&(i.setDirection?i.setDirection("inactive"):i.direction="inactive"):n.offerToReceiveAudio===!0&&!i&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function da(r){typeof r!="object"||r.AudioContext||(r.AudioContext=r.webkitAudioContext)}var ga={};mi(ga,{removeExtmapAllowMixed:()=>Qr,shimAddIceCandidateNullOrEmpty:()=>Vi,shimConnectionState:()=>$r,shimMaxMessageSize:()=>Oi,shimParameterlessSetLocalDescription:()=>Hi,shimRTCIceCandidate:()=>Ni,shimRTCIceCandidateRelayProtocol:()=>Kr,shimSendThrowTypeError:()=>zi});var li=xr(ma());function Ni(r){if(!r.RTCIceCandidate||r.RTCIceCandidate&&"foundation"in r.RTCIceCandidate.prototype)return;let e=r.RTCIceCandidate;r.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){let i=new e(n),s=li.default.parseCandidate(n.candidate);for(let a in s)a in i||Object.defineProperty(i,a,{value:s[a]});return i.toJSON=function(){return{candidate:i.candidate,sdpMid:i.sdpMid,sdpMLineIndex:i.sdpMLineIndex,usernameFragment:i.usernameFragment}},i}return new e(n)},r.RTCIceCandidate.prototype=e.prototype,Ot(r,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new r.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Kr(r){!r.RTCIceCandidate||r.RTCIceCandidate&&"relayProtocol"in r.RTCIceCandidate.prototype||Ot(r,"icecandidate",e=>{if(e.candidate){let t=li.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Oi(r,e){if(!r.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in r.RTCPeerConnection.prototype||Object.defineProperty(r.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(l){if(!l||!l.sdp)return!1;let c=li.default.splitSections(l.sdp);return c.shift(),c.some(x=>{let h=li.default.parseMLine(x);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(l){let c=l.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let x=parseInt(c[1],10);return x!==x?-1:x},i=function(l){let c=65536;return e.browser==="firefox"&&(e.version<57?l===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},s=function(l,c){let x=65536;e.browser==="firefox"&&e.version===57&&(x=65535);let h=li.default.matchPrefix(l.sdp,"a=max-message-size:");return h.length>0?x=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(x=2147483637),x},a=r.RTCPeerConnection.prototype.setRemoteDescription;r.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=n(arguments[0]),x=i(c),h=s(arguments[0],c),o;x===0&&h===0?o=Number.POSITIVE_INFINITY:x===0||h===0?o=Math.max(x,h):o=Math.min(x,h);let u={};Object.defineProperty(u,"maxMessageSize",{get(){return o}}),this._sctp=u}return a.apply(this,arguments)}}function zi(r,e){if(!(r.RTCPeerConnection&&"createDataChannel"in r.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(i,s){let a=i.send;i.send=function(){let c=arguments[0],x=c.length||c.size||c.byteLength;if(i.readyState==="open"&&s.sctp&&x>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return a.apply(i,arguments)}}let n=r.RTCPeerConnection.prototype.createDataChannel;r.RTCPeerConnection.prototype.createDataChannel=function(){let s=n.apply(this,arguments);return t(s,this),s},Ot(r,"datachannel",i=>(t(i.channel,i.target),i))}function $r(r){if(!r.RTCPeerConnection||"connectionState"in r.RTCPeerConnection.prototype)return;let e=r.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=i=>{let s=i.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let a=new Event("connectionstatechange",i);s.dispatchEvent(a)}return i},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Qr(r,e){if(!r.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=r.RTCPeerConnection.prototype.setRemoteDescription;r.RTCPeerConnection.prototype.setRemoteDescription=function(i){if(i&&i.sdp&&i.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=i.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);r.RTCSessionDescription&&i instanceof r.RTCSessionDescription?arguments[0]=new r.RTCSessionDescription({type:i.type,sdp:s}):i.sdp=s}return t.apply(this,arguments)}}function Vi(r,e){if(!(r.RTCPeerConnection&&r.RTCPeerConnection.prototype))return;let t=r.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(r.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Hi(r,e){if(!(r.RTCPeerConnection&&r.RTCPeerConnection.prototype))return;let t=r.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(r.RTCPeerConnection.prototype.setLocalDescription=function(){let i=arguments[0]||{};if(typeof i!="object"||i.type&&i.sdp)return t.apply(this,arguments);if(i={type:i.type,sdp:i.sdp},!i.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":i.type="offer";break;default:i.type="answer";break}return i.sdp||i.type!=="offer"&&i.type!=="answer"?t.apply(this,[i]):(i.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>t.apply(this,[a]))})}var Ad=xr(ma());function el({window:r}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Ui,n=jc(r),i={browserDetails:n,commonShim:ga,extractVersion:ai,disableLog:Yc,disableWarnings:Zc,sdp:Ad};switch(n.browser){case"chrome":if(!qr||!Xr||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),i;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),i;t("adapter.js shimming chrome."),i.browserShim=qr,Vi(r,n),Hi(r,n),Wr(r,n),Xo(r,n),Xr(r,n),qo(r,n),jo(r,n),Yo(r,n),Zo(r,n),Jo(r,n),Ni(r,n),Kr(r,n),$r(r,n),Oi(r,n),zi(r,n),Qr(r,n);break;case"firefox":if(!jr||!Zr||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),i;t("adapter.js shimming firefox."),i.browserShim=jr,Vi(r,n),Hi(r,n),Yr(r,n),Zr(r,n),$o(r,n),Ko(r,n),ta(r,n),Qo(r,n),ea(r,n),na(r,n),ia(r,n),ra(r,n),sa(r,n),oa(r,n),Ni(r,n),$r(r,n),Oi(r,n),zi(r,n);break;case"safari":if(!Jr||!e.shimSafari)return t("Safari shim is not included in this adapter release."),i;t("adapter.js shimming safari."),i.browserShim=Jr,Vi(r,n),Hi(r,n),ha(r,n),fa(r,n),la(r,n),aa(r,n),ca(r,n),ua(r,n),xa(r,n),da(r,n),Ni(r,n),Kr(r,n),Oi(r,n),zi(r,n),Qr(r,n);break;default:t("Unsupported browser!");break}return i}var _d=el({window:typeof window>"u"?void 0:window}),Ea=_d;function Ln(r,e,t,n){Object.defineProperty(r,e,{get:t,set:n,enumerable:!0,configurable:!0})}var ts=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],n=e.byteLength,i=Math.ceil(n/this.chunkedMTU),s=0,a=0;for(;a<n;){let l=Math.min(n,a+this.chunkedMTU),c=e.slice(a,l),x={__peerData:this._dataCount,n:s,data:c,total:i};t.push(x),a=l,s++}return this._dataCount++,t}}};function Bd(r){let e=0;for(let i of r)e+=i.byteLength;let t=new Uint8Array(e),n=0;for(let i of r)t.set(i,n),n+=i.byteLength;return t}var va=Ea.default||Ea,Gi=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let r=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(r)?r==="chrome"?e>=this.minChromeVersion:r==="firefox"?e>=this.minFirefoxVersion:r==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return va.browserDetails.browser}getVersion(){return va.browserDetails.version||0}isUnifiedPlanSupported(){let r=this.getBrowser(),e=va.browserDetails.version||0;if(r==="chrome"&&e<this.minChromeVersion)return!1;if(r==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},bd=r=>!r||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(r),nl=()=>Math.random().toString(36).slice(2),tl={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},ya=class extends ts{noop(){}blobToArrayBuffer(e,t){let n=new FileReader;return n.onload=function(i){i.target&&t(i.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=tl,this.browser=Gi.getBrowser(),this.browserVersion=Gi.getVersion(),this.pack=Vo,this.unpack=zo,this.supports=function(){let t={browser:Gi.isBrowserSupported(),webRTC:Gi.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(tl),t.audioVideo=!0;let i;try{i=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!i.ordered;try{i.binaryType="blob",t.binaryBlob=!Gi.isIOS}catch{}}catch{}finally{i&&i.close()}}catch{}finally{n&&n.close()}return t}(),this.validateId=bd,this.randomToken=nl}},rt=new ya,Md="PeerJS: ";var Ca=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let n=[Md,...t];for(let i in n)n[i]instanceof Error&&(n[i]="("+n[i].name+") "+n[i].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}},ee=new Ca,Pa={},Sd=Object.prototype.hasOwnProperty,Qe="~";function Yi(){}Object.create&&(Yi.prototype=Object.create(null),new Yi().__proto__||(Qe=!1));function Dd(r,e,t){this.fn=r,this.context=e,this.once=t||!1}function il(r,e,t,n,i){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new Dd(t,n||r,i),a=Qe?Qe+e:e;return r._events[a]?r._events[a].fn?r._events[a]=[r._events[a],s]:r._events[a].push(s):(r._events[a]=s,r._eventsCount++),r}function es(r,e){--r._eventsCount===0?r._events=new Yi:delete r._events[e]}function Ze(){this._events=new Yi,this._eventsCount=0}Ze.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)Sd.call(t,n)&&e.push(Qe?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Ze.prototype.listeners=function(e){var t=Qe?Qe+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var i=0,s=n.length,a=new Array(s);i<s;i++)a[i]=n[i].fn;return a};Ze.prototype.listenerCount=function(e){var t=Qe?Qe+e:e,n=this._events[t];return n?n.fn?1:n.length:0};Ze.prototype.emit=function(e,t,n,i,s,a){var l=Qe?Qe+e:e;if(!this._events[l])return!1;var c=this._events[l],x=arguments.length,h,o;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),x){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,i),!0;case 5:return c.fn.call(c.context,t,n,i,s),!0;case 6:return c.fn.call(c.context,t,n,i,s,a),!0}for(o=1,h=new Array(x-1);o<x;o++)h[o-1]=arguments[o];c.fn.apply(c.context,h)}else{var u=c.length,f;for(o=0;o<u;o++)switch(c[o].once&&this.removeListener(e,c[o].fn,void 0,!0),x){case 1:c[o].fn.call(c[o].context);break;case 2:c[o].fn.call(c[o].context,t);break;case 3:c[o].fn.call(c[o].context,t,n);break;case 4:c[o].fn.call(c[o].context,t,n,i);break;default:if(!h)for(f=1,h=new Array(x-1);f<x;f++)h[f-1]=arguments[f];c[o].fn.apply(c[o].context,h)}}return!0};Ze.prototype.on=function(e,t,n){return il(this,e,t,n,!1)};Ze.prototype.once=function(e,t,n){return il(this,e,t,n,!0)};Ze.prototype.removeListener=function(e,t,n,i){var s=Qe?Qe+e:e;if(!this._events[s])return this;if(!t)return es(this,s),this;var a=this._events[s];if(a.fn)a.fn===t&&(!i||a.once)&&(!n||a.context===n)&&es(this,s);else{for(var l=0,c=[],x=a.length;l<x;l++)(a[l].fn!==t||i&&!a[l].once||n&&a[l].context!==n)&&c.push(a[l]);c.length?this._events[s]=c.length===1?c[0]:c:es(this,s)}return this};Ze.prototype.removeAllListeners=function(e){var t;return e?(t=Qe?Qe+e:e,this._events[t]&&es(this,t)):(this._events=new Yi,this._eventsCount=0),this};Ze.prototype.off=Ze.prototype.removeListener;Ze.prototype.addListener=Ze.prototype.on;Ze.prefixed=Qe;Ze.EventEmitter=Ze;Pa=Ze;var Un={};Ln(Un,"ConnectionType",()=>mn);Ln(Un,"PeerErrorType",()=>De);Ln(Un,"BaseConnectionErrorType",()=>Aa);Ln(Un,"DataConnectionErrorType",()=>Ra);Ln(Un,"SerializationType",()=>cs);Ln(Un,"SocketEventType",()=>pn);Ln(Un,"ServerMessageType",()=>Ye);var mn=function(r){return r.Data="data",r.Media="media",r}({}),De=function(r){return r.BrowserIncompatible="browser-incompatible",r.Disconnected="disconnected",r.InvalidID="invalid-id",r.InvalidKey="invalid-key",r.Network="network",r.PeerUnavailable="peer-unavailable",r.SslUnavailable="ssl-unavailable",r.ServerError="server-error",r.SocketError="socket-error",r.SocketClosed="socket-closed",r.UnavailableID="unavailable-id",r.WebRTC="webrtc",r}({}),Aa=function(r){return r.NegotiationFailed="negotiation-failed",r.ConnectionClosed="connection-closed",r}({}),Ra=function(r){return r.NotOpenYet="not-open-yet",r.MessageToBig="message-too-big",r}({}),cs=function(r){return r.Binary="binary",r.BinaryUTF8="binary-utf8",r.JSON="json",r.None="raw",r}({}),pn=function(r){return r.Message="message",r.Disconnected="disconnected",r.Error="error",r.Close="close",r}({}),Ye=function(r){return r.Heartbeat="HEARTBEAT",r.Candidate="CANDIDATE",r.Offer="OFFER",r.Answer="ANSWER",r.Open="OPEN",r.Error="ERROR",r.IdTaken="ID-TAKEN",r.InvalidKey="INVALID-KEY",r.Leave="LEAVE",r.Expire="EXPIRE",r}({}),rl="1.5.5",_a=class extends Pa.EventEmitter{constructor(e,t,n,i,s,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let l=e?"wss://":"ws://";this._baseUrl=l+t+":"+n+i+"peerjs?key="+s}start(e,t){this._id=e;let n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+rl),this._disconnected=!1,this._socket.onmessage=i=>{let s;try{s=JSON.parse(i.data),ee.log("Server message received:",s)}catch{ee.log("Invalid server message",i.data);return}this.emit(pn.Message,s)},this._socket.onclose=i=>{this._disconnected||(ee.log("Socket closed.",i),this._cleanup(),this._disconnected=!0,this.emit(pn.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),ee.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){ee.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:Ye.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(pn.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},ns=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===mn.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let n=this.connection,i={ordered:!!e.reliable},s=t.createDataChannel(n.label,i);n._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){ee.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,n=this.connection.connectionId,i=this.connection.type,s=this.connection.provider;ee.log("Listening for ICE candidates."),e.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(ee.log(`Received ICE candidates for ${t}:`,a.candidate),s.socket.send({type:Ye.Candidate,payload:{candidate:a.candidate,type:i,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":ee.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Aa.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":ee.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Aa.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":ee.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},ee.log("Listening for data channel"),e.ondatachannel=a=>{ee.log("Received data channel");let l=a.channel;s.getConnection(t,n)._initializeDataChannel(l)},ee.log("Listening for remote stream"),e.ontrack=a=>{ee.log("Received remote stream");let l=a.streams[0],c=s.getConnection(t,n);if(c.type===mn.Media){let x=c;this._addStreamToMediaConnection(l,x)}}}cleanup(){ee.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",n=!1,i=this.connection.dataChannel;i&&(n=!!i.readyState&&i.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createOffer(this.connection.options.constraints);ee.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),ee.log("Set localDescription:",n,`for:${this.connection.peer}`);let i={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===mn.Data){let s=this.connection;i={...i,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:Ye.Offer,payload:i,dst:this.connection.peer})}catch(i){i!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(De.WebRTC,i),ee.log("Failed to setLocalDescription, ",i))}}catch(n){t.emitError(De.WebRTC,n),ee.log("Failed to createOffer, ",n)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let n=await e.createAnswer();ee.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),ee.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:Ye.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(i){t.emitError(De.WebRTC,i),ee.log("Failed to setLocalDescription, ",i)}}catch(n){t.emitError(De.WebRTC,n),ee.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let n=this.connection.peerConnection,i=this.connection.provider;ee.log("Setting remote description",t);let s=this;try{await n.setRemoteDescription(t),ee.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(a){i.emitError(De.WebRTC,a),ee.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(e){ee.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),ee.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(De.WebRTC,t),ee.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(ee.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return ee.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){ee.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},is=class extends Pa.EventEmitter{emitError(e,t){ee.error("Error:",t),this.emit("error",new Ba(`${e}`,t))}},Ba=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},rs=class extends is{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}},Da,Xi=class Xi extends rs{get type(){return mn.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Xi.ID_PREFIX+rt.randomToken(),this._negotiator=new ns(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{ee.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{ee.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){ee.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,n=e.payload;switch(e.type){case Ye.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case Ye.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:ee.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){ee.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let n=this.provider._getMessages(this.connectionId);for(let i of n)this.handleMessage(i);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Da=new WeakMap,gi(Xi,Da,Xi.ID_PREFIX="mc_");var ss=Xi,ba=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:n,port:i,path:s,key:a}=this._options,l=new URL(`${t}://${n}:${i}${s}${a}/${e}`);return l.searchParams.set("ts",`${Date.now()}${Math.random()}`),l.searchParams.set("version",rl),fetch(l.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){ee.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==rt.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===rt.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw ee.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Fa,wa,In=class In extends rs{get type(){return mn.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||In.ID_PREFIX+nl(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new ns(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{ee.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{ee.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{ee.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Ra.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case Ye.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Ye.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:ee.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};Fa=new WeakMap,wa=new WeakMap,gi(In,Fa,In.ID_PREFIX="dc_"),gi(In,wa,In.MAX_BUFFERED_AMOUNT=8388608);var os=In,Zi=class extends os{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>os.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return ee.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Wi=class extends Zi{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new ts,this.serialization=cs.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=zo(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];let i=Bd(n.data);this._handleDataMessage({data:i})}}_send(e,t){let n=Vo(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);ee.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let n of t)this.send(n,!0)}},Ma=class extends Zi{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=cs.None}},Sa=class extends Zi{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let n=this.encoder.encode(this.stringify(e));if(n.byteLength>=rt.chunkedMTU){this.emitError(Ra.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=cs.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Ta,qi=class qi extends is{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Ma,json:Sa,binary:Wi,"binary-utf8":Wi,default:Wi},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:rt.CLOUD_HOST,port:rt.CLOUD_PORT,path:"/",key:qi.DEFAULT_KEY,token:rt.randomToken(),config:rt.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==rt.CLOUD_HOST?this._options.secure=rt.isSecure():this._options.host==rt.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&ee.setLogFunction(this._options.logFunction),ee.logLevel=this._options.debug||0,this._api=new ba(t),this._socket=this._createServerConnection(),!rt.supports.audioVideo&&!rt.supports.data){this._delayedAbort(De.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!rt.validateId(n)){this._delayedAbort(De.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(i=>this._initialize(i)).catch(i=>this._abort(De.ServerError,i))}_createServerConnection(){let e=new _a(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(pn.Message,t=>{this._handleMessage(t)}),e.on(pn.Error,t=>{this._abort(De.SocketError,t)}),e.on(pn.Disconnected,()=>{this.disconnected||(this.emitError(De.Network,"Lost connection to server."),this.disconnect())}),e.on(pn.Close,()=>{this.disconnected||this._abort(De.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,n=e.payload,i=e.src;switch(t){case Ye.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Ye.Error:this._abort(De.ServerError,n.msg);break;case Ye.IdTaken:this._abort(De.UnavailableID,`ID "${this.id}" is taken`);break;case Ye.InvalidKey:this._abort(De.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Ye.Leave:ee.log(`Received leave message from ${i}`),this._cleanupPeer(i),this._connections.delete(i);break;case Ye.Expire:this.emitError(De.PeerUnavailable,`Could not connect to peer ${i}`);break;case Ye.Offer:{let s=n.connectionId,a=this.getConnection(i,s);if(a&&(a.close(),ee.warn(`Offer received for existing Connection ID:${s}`)),n.type===mn.Media){let c=new ss(i,this,{connectionId:s,_payload:n,metadata:n.metadata});a=c,this._addConnection(i,a),this.emit("call",c)}else if(n.type===mn.Data){let c=new this._serializers[n.serialization](i,this,{connectionId:s,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});a=c,this._addConnection(i,a),this.emit("connection",c)}else{ee.warn(`Received malformed connection type:${n.type}`);return}let l=this._getMessages(s);for(let c of l)a.handleMessage(c);break}default:{if(!n){ee.warn(`You received a malformed message from ${i} of type ${t}`);return}let s=n.connectionId,a=this.getConnection(i,s);a&&a.peerConnection?a.handleMessage(e):s?this._storeMessage(s,e):ee.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){ee.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(De.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){ee.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(De.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){ee.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let i=new ss(e,this,{...n,_stream:t});return this._addConnection(e,i),i}_addConnection(e,t){ee.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let n=this._connections.get(e);if(!n)return null;for(let i of n)if(i.connectionId===t)return i;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){ee.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(ee.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let n of t)n.close()}disconnect(){if(this.disconnected)return;let e=this.id;ee.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)ee.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)ee.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(De.ServerError,t))}};Ta=new WeakMap,gi(qi,Ta,qi.DEFAULT_KEY="peerjs");var as=qi;var xs=new TextEncoder,sl=new TextDecoder;function ol(...r){let e=new Uint8Array(r.reduce((n,i)=>n+i.length,0)),t=0;for(let n of r)e.set(n,t),t+=n.length;return e}function ls(r){let e=xs.encode(r);return ol([e.length>>8,e.length&255],e)}function ka(r,...e){let t=[r],n=e.reduce((i,s)=>i+s.length,0);do{let i=n%128;n=Math.floor(n/128),t.push(i|(n?128:0))}while(n>0);return ol(t,...e)}function Ia(r){return[...r].map(e=>e.toString(16).padStart(2,"0")).join("")}var hs=class{constructor(e,t,n,i,s){this.host=t,this.id=t?"h":Ia(crypto.getRandomValues(new Uint8Array(8))),this.connections=new Map,this.onlink=n,this.onready=i,this.onfail=s,this.last=0,this.closed=!1,this.chain=Promise.resolve(),this.output=Promise.resolve(),this.open(e).catch(()=>this.fail())}async open(e){let t=crypto.subtle,n=await t.importKey("raw",xs.encode(e),"PBKDF2",!1,["deriveBits"]),i=new Uint8Array(await t.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:xs.encode("sdvig-07-net-v3"),iterations:1e5},n,384));if(this.key=await t.importKey("raw",i.slice(0,32),{name:"AES-GCM"},!1,["encrypt","decrypt"]),this.channel="sdvig07/v3/"+Ia(i.subarray(32)),this.closed)return;let s=this.ws=new WebSocket("wss://broker.emqx.io:8084/mqtt","mqtt");s.binaryType="arraybuffer",s.onopen=()=>s.send(ka(16,ls("MQTT"),[4,2,0,45],ls("s7"+Ia(crypto.getRandomValues(new Uint8Array(9)))))),s.onerror=s.onclose=()=>this.fail(),s.onmessage=a=>{let l=new Uint8Array(a.data);if(!(l.length>3e4))for(let c=0;c<l.length;){let x=l[c++]>>4,h=0,o=1;do{if(o>2097152||c>=l.length)return;h+=(l[c]&127)*o,o*=128}while(l[c++]&128);if(h+c>l.length)return;let u=l.subarray(c,c+h);if(c+=h,x===2){if(u[1]!==0)return this.fail();s.send(ka(130,[0,1],ls(this.channel+"/"+this.id),[0]))}if(x===9){if(u[2]!==0)return this.fail();this.ready=!0,this.onready(),this.clock=setInterval(()=>this.tick(),1e3),this.tick()}if(x===3){let f=2+u[0]*256+u[1];if(f>=h-28||sl.decode(u.subarray(2,f))!==this.channel+"/"+this.id)continue;this.chain=this.chain.then(()=>this.receive(u.subarray(f))).catch(()=>{})}}}}tick(){!this.host&&!this.connections.size&&this.send("h",{k:"knock"}),++this.last>=20&&(this.last=0,this.ws?.readyState===1&&this.ws.send(new Uint8Array([192,0])));for(let e of this.connections.values())Date.now()-e.last>18e3&&(e.close(),e.onclose?.())}async receive(e){let t=await crypto.subtle.decrypt({name:"AES-GCM",iv:e.slice(0,12)},this.key,e.slice(12)),[n,i,s]=JSON.parse(sl.decode(t));if(!this.ready||i!==this.id||!s||typeof s!="object"||typeof n!="string"||(this.host?!/^[a-f0-9]{16}$/.test(n):n!=="h"))return;let a=this.connections.get(n);if(!a){if((this.host?s.k!=="knock":!["hi","refuse"].includes(s.k))||this.connections.size>=10)return;a={relay:!0,last:Date.now(),send:l=>this.send(n,l),close:()=>{this.connections.delete(n)&&this.send(n,{k:"bye"})}},this.connections.set(n,a),this.onlink(a)}a.last=Date.now(),s.k==="bye"?(this.connections.delete(n),a.onclose?.()):s.k!=="knock"&&a.onmessage?.(s)}send(e,t){!this.ready||this.ws.readyState!==1||this.ws.bufferedAmount>25e3||(this.output=this.output.then(async()=>{let n=crypto.getRandomValues(new Uint8Array(12)),i=await crypto.subtle.encrypt({name:"AES-GCM",iv:n},this.key,xs.encode(JSON.stringify([this.id,e,t])));this.ws.readyState===1&&this.ws.send(ka(48,ls(this.channel+"/"+e),n,new Uint8Array(i)))}).catch(()=>{}))}fail(){this.closed||(this.destroy(),this.onfail())}destroy(){if(!this.closed){this.closed=!0,this.ready=!1,clearInterval(this.clock);for(let e of this.connections.values())e.onclose?.();this.connections.clear(),this.output.finally(()=>this.ws?.close())}}};var Bx=xr(ox(),1),bx=xr(ax(),1);var Pe=Uint8Array,ut=Uint16Array,d0=Int32Array,_s=new Pe([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Bs=new Pe([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),l0=new Pe([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ux=function(r,e){for(var t=new ut(31),n=0;n<31;++n)t[n]=e+=1<<r[n-1];for(var i=new d0(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)i[s]=s-t[n]<<5|n;return{b:t,r:i}},fx=ux(_s,2),dx=fx.b,x0=fx.r;dx[28]=258,x0[258]=28;var px=ux(Bs,0),Ap=px.b,cx=px.r,h0=new ut(32768);for(me=0;me<32768;++me)Qt=(me&43690)>>1|(me&21845)<<1,Qt=(Qt&52428)>>2|(Qt&13107)<<2,Qt=(Qt&61680)>>4|(Qt&3855)<<4,h0[me]=((Qt&65280)>>8|(Qt&255)<<8)>>1;var Qt,me,Vt=function(r,e,t){for(var n=r.length,i=0,s=new ut(e);i<n;++i)r[i]&&++s[r[i]-1];var a=new ut(e);for(i=1;i<e;++i)a[i]=a[i-1]+s[i-1]<<1;var l;if(t){l=new ut(1<<e);var c=15-e;for(i=0;i<n;++i)if(r[i])for(var x=i<<4|r[i],h=e-r[i],o=a[r[i]-1]++<<h,u=o|(1<<h)-1;o<=u;++o)l[h0[o]>>c]=x}else for(l=new ut(n),i=0;i<n;++i)r[i]&&(l[i]=h0[a[r[i]-1]++]>>15-r[i]);return l},Cn=new Pe(288);for(me=0;me<144;++me)Cn[me]=8;var me;for(me=144;me<256;++me)Cn[me]=9;var me;for(me=256;me<280;++me)Cn[me]=7;var me;for(me=280;me<288;++me)Cn[me]=8;var me,or=new Pe(32);for(me=0;me<32;++me)or[me]=5;var me,_p=Vt(Cn,9,0),Bp=Vt(Cn,9,1),bp=Vt(or,5,0),Mp=Vt(or,5,1),o0=function(r){for(var e=r[0],t=1;t<r.length;++t)r[t]>e&&(e=r[t]);return e},Tt=function(r,e,t){var n=e/8|0;return(r[n]|r[n+1]<<8)>>(e&7)&t},a0=function(r,e){var t=e/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(e&7)},p0=function(r){return(r+7)/8|0},bs=function(r,e,t){return(e==null||e<0)&&(e=0),(t==null||t>r.length)&&(t=r.length),new Pe(r.subarray(e,t))};var Sp=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],zt=function(r,e,t){var n=new Error(e||Sp[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,zt),!t)throw n;return n},Dp=function(r,e,t,n){var i=r.length,s=n?n.length:0;if(!i||e.f&&!e.l)return t||new Pe(0);var a=!t,l=a||e.i!=2,c=e.i;a&&(t=new Pe(i*3));var x=function(F){var U=t.length;if(F>U){var z=new Pe(Math.max(U*2,F));z.set(t),t=z}},h=e.f||0,o=e.p||0,u=e.b||0,f=e.l,d=e.d,p=e.m,v=e.n,E=i*8;do{if(!f){h=Tt(r,o,1);var m=Tt(r,o+1,3);if(o+=3,m)if(m==1)f=Bp,d=Mp,p=9,v=5;else if(m==2){var A=Tt(r,o,31)+257,B=Tt(r,o+10,15)+4,_=A+Tt(r,o+5,31)+1;o+=14;for(var b=new Pe(_),M=new Pe(19),S=0;S<B;++S)M[l0[S]]=Tt(r,o+S*3,7);o+=B*3;for(var w=o0(M),P=(1<<w)-1,O=Vt(M,w,1),S=0;S<_;){var R=O[Tt(r,o,P)];o+=R&15;var g=R>>4;if(g<16)b[S++]=g;else{var W=0,Q=0;for(g==16?(Q=3+Tt(r,o,3),o+=2,W=b[S-1]):g==17?(Q=3+Tt(r,o,7),o+=3):g==18&&(Q=11+Tt(r,o,127),o+=7);Q--;)b[S++]=W}}var ne=b.subarray(0,A),L=b.subarray(A);p=o0(ne),v=o0(L),f=Vt(ne,p,1),d=Vt(L,v,1)}else zt(1);else{var g=p0(o)+4,y=r[g-4]|r[g-3]<<8,C=g+y;if(C>i){c&&zt(0);break}l&&x(u+y),t.set(r.subarray(g,C),u),e.b=u+=y,e.p=o=C*8,e.f=h;continue}if(o>E){c&&zt(0);break}}l&&x(u+131072);for(var re=(1<<p)-1,te=(1<<v)-1,Y=o;;Y=o){var W=f[a0(r,o)&re],pe=W>>4;if(o+=W&15,o>E){c&&zt(0);break}if(W||zt(2),pe<256)t[u++]=pe;else if(pe==256){Y=o,f=null;break}else{var xe=pe-254;if(pe>264){var S=pe-257,V=_s[S];xe=Tt(r,o,(1<<V)-1)+dx[S],o+=V}var q=d[a0(r,o)&te],Ae=q>>4;q||zt(3),o+=q&15;var L=Ap[Ae];if(Ae>3){var V=Bs[Ae];L+=a0(r,o)&(1<<V)-1,o+=V}if(o>E){c&&zt(0);break}l&&x(u+131072);var J=u+xe;if(u<L){var G=s-L,D=Math.min(L,J);for(G+u<0&&zt(3);u<D;++u)t[u]=n[G+u]}for(;u<J;++u)t[u]=t[u-L]}}e.l=f,e.p=Y,e.b=u,e.f=h,f&&(h=1,e.m=p,e.d=d,e.n=v)}while(!h);return u!=t.length&&a?bs(t,0,u):t.subarray(0,u)},en=function(r,e,t){t<<=e&7;var n=e/8|0;r[n]|=t,r[n+1]|=t>>8},rr=function(r,e,t){t<<=e&7;var n=e/8|0;r[n]|=t,r[n+1]|=t>>8,r[n+2]|=t>>16},c0=function(r,e){for(var t=[],n=0;n<r.length;++n)r[n]&&t.push({s:n,f:r[n]});var i=t.length,s=t.slice();if(!i)return{t:gx,l:0};if(i==1){var a=new Pe(t[0].s+1);return a[t[0].s]=1,{t:a,l:1}}t.sort(function(C,A){return C.f-A.f}),t.push({s:-1,f:25001});var l=t[0],c=t[1],x=0,h=1,o=2;for(t[0]={s:-1,f:l.f+c.f,l,r:c};h!=i-1;)l=t[t[x].f<t[o].f?x++:o++],c=t[x!=h&&t[x].f<t[o].f?x++:o++],t[h++]={s:-1,f:l.f+c.f,l,r:c};for(var u=s[0].s,n=1;n<i;++n)s[n].s>u&&(u=s[n].s);var f=new ut(u+1),d=u0(t[h-1],f,0);if(d>e){var n=0,p=0,v=d-e,E=1<<v;for(s.sort(function(A,B){return f[B.s]-f[A.s]||A.f-B.f});n<i;++n){var m=s[n].s;if(f[m]>e)p+=E-(1<<d-f[m]),f[m]=e;else break}for(p>>=v;p>0;){var g=s[n].s;f[g]<e?p-=1<<e-f[g]++-1:++n}for(;n>=0&&p;--n){var y=s[n].s;f[y]==e&&(--f[y],++p)}d=e}return{t:new Pe(f),l:d}},u0=function(r,e,t){return r.s==-1?Math.max(u0(r.l,e,t+1),u0(r.r,e,t+1)):e[r.s]=t},lx=function(r){for(var e=r.length;e&&!r[--e];);for(var t=new ut(++e),n=0,i=r[0],s=1,a=function(c){t[n++]=c},l=1;l<=e;++l)if(r[l]==i&&l!=e)++s;else{if(!i&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(i),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(i);s=1,i=r[l]}return{c:t.subarray(0,n),n:e}},sr=function(r,e){for(var t=0,n=0;n<e.length;++n)t+=r[n]*e[n];return t},mx=function(r,e,t){var n=t.length,i=p0(e+2);r[i]=n&255,r[i+1]=n>>8,r[i+2]=r[i]^255,r[i+3]=r[i+1]^255;for(var s=0;s<n;++s)r[i+s+4]=t[s];return(i+4+n)*8},xx=function(r,e,t,n,i,s,a,l,c,x,h){en(e,h++,t),++i[256];for(var o=c0(i,15),u=o.t,f=o.l,d=c0(s,15),p=d.t,v=d.l,E=lx(u),m=E.c,g=E.n,y=lx(p),C=y.c,A=y.n,B=new ut(19),_=0;_<m.length;++_)++B[m[_]&31];for(var _=0;_<C.length;++_)++B[C[_]&31];for(var b=c0(B,7),M=b.t,S=b.l,w=19;w>4&&!M[l0[w-1]];--w);var P=x+5<<3,O=sr(i,Cn)+sr(s,or)+a,R=sr(i,u)+sr(s,p)+a+14+3*w+sr(B,M)+2*B[16]+3*B[17]+7*B[18];if(c>=0&&P<=O&&P<=R)return mx(e,h,r.subarray(c,c+x));var W,Q,ne,L;if(en(e,h,1+(R<O)),h+=2,R<O){W=Vt(u,f,0),Q=u,ne=Vt(p,v,0),L=p;var re=Vt(M,S,0);en(e,h,g-257),en(e,h+5,A-1),en(e,h+10,w-4),h+=14;for(var _=0;_<w;++_)en(e,h+3*_,M[l0[_]]);h+=3*w;for(var te=[m,C],Y=0;Y<2;++Y)for(var pe=te[Y],_=0;_<pe.length;++_){var xe=pe[_]&31;en(e,h,re[xe]),h+=M[xe],xe>15&&(en(e,h,pe[_]>>5&127),h+=pe[_]>>12)}}else W=_p,Q=Cn,ne=bp,L=or;for(var _=0;_<l;++_){var V=n[_];if(V>255){var xe=V>>18&31;rr(e,h,W[xe+257]),h+=Q[xe+257],xe>7&&(en(e,h,V>>23&31),h+=_s[xe]);var q=V&31;rr(e,h,ne[q]),h+=L[q],q>3&&(rr(e,h,V>>5&8191),h+=Bs[q])}else rr(e,h,W[V]),h+=Q[V]}return rr(e,h,W[256]),h+Q[256]},Fp=new d0([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),gx=new Pe(0),wp=function(r,e,t,n,i,s){var a=s.z||r.length,l=new Pe(n+a+5*(1+Math.ceil(a/7e3))+i),c=l.subarray(n,l.length-i),x=s.l,h=(s.r||0)&7;if(e){h&&(c[0]=s.r>>3);for(var o=Fp[e-1],u=o>>13,f=o&8191,d=(1<<t)-1,p=s.p||new ut(32768),v=s.h||new ut(d+1),E=Math.ceil(t/3),m=2*E,g=function(H){return(r[H]^r[H+1]<<E^r[H+2]<<m)&d},y=new d0(25e3),C=new ut(288),A=new ut(32),B=0,_=0,b=s.i||0,M=0,S=s.w||0,w=0;b+2<a;++b){var P=g(b),O=b&32767,R=v[P];if(p[O]=R,v[P]=O,S<=b){var W=a-b;if((B>7e3||M>24576)&&(W>423||!x)){h=xx(r,c,0,y,C,A,_,M,w,b-w,h),M=B=_=0,w=b;for(var Q=0;Q<286;++Q)C[Q]=0;for(var Q=0;Q<30;++Q)A[Q]=0}var ne=2,L=0,re=f,te=O-R&32767;if(W>2&&P==g(b-te))for(var Y=Math.min(u,W)-1,pe=Math.min(32767,b),xe=Math.min(258,W);te<=pe&&--re&&O!=R;){if(r[b+ne]==r[b+ne-te]){for(var V=0;V<xe&&r[b+V]==r[b+V-te];++V);if(V>ne){if(ne=V,L=te,V>Y)break;for(var q=Math.min(te,V-2),Ae=0,Q=0;Q<q;++Q){var J=b-te+Q&32767,G=p[J],D=J-G&32767;D>Ae&&(Ae=D,R=J)}}}O=R,R=p[O],te+=O-R&32767}if(L){y[M++]=268435456|x0[ne]<<18|cx[L];var F=x0[ne]&31,U=cx[L]&31;_+=_s[F]+Bs[U],++C[257+F],++A[U],S=b+ne,++B}else y[M++]=r[b],++C[r[b]]}}for(b=Math.max(b,S);b<a;++b)y[M++]=r[b],++C[r[b]];h=xx(r,c,x,y,C,A,_,M,w,b-w,h),x||(s.r=h&7|c[h/8|0]<<3,h-=7,s.h=v,s.p=p,s.i=b,s.w=S)}else{for(var b=s.w||0;b<a+x;b+=65535){var z=b+65535;z>=a&&(c[h/8|0]=x,z=a),h=mx(c,h+1,r.subarray(b,z))}s.i=a}return bs(l,0,n+p0(h)+i)};var Tp=function(r,e,t,n,i){if(!i&&(i={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),a=new Pe(s.length+r.length);a.set(s),a.set(r,s.length),r=a,i.w=s.length}return wp(r,e.level==null?6:e.level,e.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(r.length)))*1.5):20:12+e.mem,t,n,i)};function Ex(r,e){return Tp(r,e||{},0,0)}function vx(r,e){return Dp(r,{i:2},e&&e.out,e&&e.dictionary)}var hx=typeof TextEncoder<"u"&&new TextEncoder,f0=typeof TextDecoder<"u"&&new TextDecoder,Pp=0;try{f0.decode(gx,{stream:!0}),Pp=1}catch{}var Rp=function(r){for(var e="",t=0;;){var n=r[t++],i=(n>127)+(n>223)+(n>239);if(t+i>r.length)return{s:e,r:bs(r,t-1)};i?i==3?(n=((n&15)<<18|(r[t++]&63)<<12|(r[t++]&63)<<6|r[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?e+=String.fromCharCode((n&31)<<6|r[t++]&63):e+=String.fromCharCode((n&15)<<12|(r[t++]&63)<<6|r[t++]&63):e+=String.fromCharCode(n)}};function yx(r,e){if(e){for(var t=new Pe(r.length),n=0;n<r.length;++n)t[n]=r.charCodeAt(n);return t}if(hx)return hx.encode(r);for(var i=r.length,s=new Pe(r.length+(r.length>>1)),a=0,l=function(h){s[a++]=h},n=0;n<i;++n){if(a+5>s.length){var c=new Pe(a+8+(i-n<<1));c.set(s),s=c}var x=r.charCodeAt(n);x<128||e?l(x):x<2048?(l(192|x>>6),l(128|x&63)):x>55295&&x<57344?(x=65536+(x&1047552)|r.charCodeAt(++n)&1023,l(240|x>>18),l(128|x>>12&63),l(128|x>>6&63),l(128|x&63)):(l(224|x>>12),l(128|x>>6&63),l(128|x&63))}return bs(s,0,a)}function Cx(r,e){if(e){for(var t="",n=0;n<r.length;n+=16384)t+=String.fromCharCode.apply(null,r.subarray(n,n+16384));return t}else{if(f0)return f0.decode(r);var i=Rp(r),s=i.s,t=i.r;return t.length&&zt(8),s}}var ie=r=>document.getElementById(r),kp="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function Ip(){return Array.from(crypto.getRandomValues(new Uint8Array(7)),r=>kp[r%32]).join("")}function Lp(r){return"S7"+(r.type==="offer"?"A":"B")+btoa(String.fromCharCode(...Ex(yx(r.sdp))))}function Up(r,e){if(r=r.replace(/\s/g,""),r.length>8e3||!r.startsWith(e?"S7B":"S7A"))throw Error(e?"Ожидается ответ второго игрока":"Нужно приглашение от ведущего");let t=Uint8Array.from(atob(r.slice(3)),i=>i.charCodeAt(0)),n=Cx(vx(t,{out:new Uint8Array(32e3)}));if(n.length>=32e3||!n.startsWith("v=0"))throw Error("Код не распознан");return{type:e?"answer":"offer",sdp:n}}function Ax(r){return r.iceGatheringState==="complete"?Promise.resolve():new Promise(e=>{let t=()=>{clearTimeout(n),r.onicegatheringstatechange=null,e()},n=setTimeout(t,3200);r.onicegatheringstatechange=()=>{r.iceGatheringState==="complete"&&t()}})}function _x(r,e,t){let n={send(s){try{t?r.open&&(r.dataChannel?.bufferedAmount||0)<98304&&r.send(s):r.readyState==="open"&&r.bufferedAmount<98304&&r.send(JSON.stringify(s))}catch{}},close(){r.close(),e?.close()}},i=()=>{n.onclose?.(),e?.close()};return t?(r.on("data",s=>n.onmessage?.(s)),r.on("close",i),r.on("error",i)):(r.onmessage=s=>{if(typeof s.data=="string"&&s.data.length<2e4)try{n.onmessage?.(JSON.parse(s.data))}catch{}},r.onclose=i,r.onerror=i,e.onconnectionstatechange=()=>{["closed","failed"].includes(e.connectionState)&&i()}),n}var Ms=class{constructor(e,t){this.ui=t,this.game=e,this.room=e.net,this.room.changed=n=>{this.room.active||(this.dispose(),this.mode=""),this.room.active&&this.room.links.size&&(this.stopScan(),ie("exchange").hidden=!0,this.pending=null,(!this.room.host||!ie("network").hidden)&&this.ui.resume()),this.refresh(),this.say(n),e.message(n,2.4)},ie("create").onclick=()=>this.connect(!0),ie("joinBtn").onclick=()=>this.connect(!1),ie("pin").oninput=n=>n.target.value=n.target.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,7),ie("leave").onclick=()=>{this.room.stop("Ты вышел из комнаты"),this.ui.resume()},ie("manualHost").onclick=()=>this.manual(!0),ie("manualJoin").onclick=()=>this.manual(!1),ie("addPhone").onclick=()=>this.manual(!0),ie("scanQR").onclick=()=>this.scan(),ie("exitScan").onclick=()=>this.stopScan(),ie("requestCam").onclick=async()=>{let n;try{n=await navigator.mediaDevices.getUserMedia({video:!0,audio:!1}),this.manualOwner?await this.manual(!0):await this.acceptCode(this.invitation)}catch{this.say("Камера недоступна. Попробуй войти по коду через интернет.")}finally{n?.getTracks().forEach(i=>i.stop())}},ie("sendSDP").onclick=()=>this.acceptCode(ie("incoming").value),ie("cancelExchange").onclick=()=>{this.stopScan(),this.pending?.close(),this.pending=null,ie("exchange").hidden=!0,this.busy=!1,this.room.host&&!this.room.code&&!this.room.links.size&&this.room.stop(),this.refresh(),this.say("Можно начать заново")},ie("copyRoom").onclick=()=>this.copy(this.room.code),ie("copySDP").onclick=()=>this.copy(ie("outgoing").value),this.refresh()}say(e){ie("netInfo").textContent=e}refresh(){let e=this.room;ie("netHome").hidden=e.active||!!this.busy,ie("netLive").hidden=!e.active,ie("copyRoom").hidden=!e.code,ie("roomKey").textContent=e.code||"Локальная сеть",ie("addPhone").hidden=!e.host||e.links.size>=9||!!this.pending,ie("netNames").textContent=e.active?(e.host?"Ведущий":"Игрок "+(e.id+1))+"   \u2022   "+(e.host?e.links.size+1:e.count)+" из 10"+([...e.links.values()].some(t=>t.relay)?"   \u2022   Ретранслятор":e.links.size?"   \u2022   Напрямую":""):"",ie("restart").disabled=e.active,ie("stopConnect").hidden=!this.busy||!ie("exchange").hidden,ie("stopConnect").onclick=()=>{this.dispose(),this.refresh(),this.say("Подключение отменено")}}async copy(e){try{await navigator.clipboard.writeText(e),this.say("Код скопирован")}catch{let t=ie("outgoing");t.value===e&&t.getClientRects().length&&(t.focus(),t.select(),document.execCommand("copy")),this.say("Код можно выделить и скопировать")}}dispose(){this.busy=!1,this.stopScan(),clearTimeout(this.deadline),clearTimeout(this.alternate),this.relay?.destroy(),this.relay=null,this.attempt=null,this.pending?.close(),this.pending=null;let e=this.peer;this.peer=null,e?.destroy(),ie("exchange").hidden=!0}connect(e){let t=e?Ip():ie("pin").value.trim().toUpperCase();if(!/^[A-Z2-9]{7}$/.test(t)){this.say("Введи семь знаков из комнаты друга");return}this.dispose(),this.busy=!0,this.refresh(),this.say("Подключение к сети\u2026");let n=c=>{this.room.active||(this.dispose(),this.refresh(),this.say(c))},i=this.attempt={},s=!1,a=!1,l=()=>{this.attempt!==i||this.relay||!e&&this.room.active||(e||this.say("Проверяю резервное соединение\u2026"),this.relay=new hs(t,e,c=>{if(i!==this.attempt||!e&&this.room.active){c.close();return}if(!e){clearTimeout(this.deadline),this.busy=!1,this.room.code=t;let x=this.peer;this.peer=null,x?.destroy()}this.room.accept(c,e)},()=>{e&&i===this.attempt&&!this.room.active&&(this.busy=!1,clearTimeout(this.deadline),this.room.start(t))},()=>{this.attempt===i&&(a=!0,!s&&!this.peer&&n("Нет соединения. Попробуй QR в одной сети."))}))};this.alternate=setTimeout(l,e?0:4500),this.deadline=setTimeout(()=>n("Нет соединения. Проверь код или выбери QR в одной сети."),19e3);try{let c=this.peer=new as(e?"shift07b-"+t:void 0,{debug:0}),x=(h,o)=>{h.on("error",()=>{!o&&!this.room.active&&this.peer===c&&l()}),h.on("open",()=>{if(this.peer!==c){h.close();return}if(!o){if(this.room.active){h.close();return}clearTimeout(this.alternate),this.relay?.destroy(),this.relay=null}this.busy=!1,clearTimeout(this.deadline),this.room.accept(_x(h,null,!0),o),o||(this.room.code=t)})};c.on("connection",h=>{if(!e||!this.room.host||this.peer!==c){h.close();return}x(h,!0)}),c.on("open",()=>{this.peer===c&&(s=!0,e?(this.busy=!1,clearTimeout(this.deadline),this.room.active||this.room.start(t)):(this.say("Ищу комнату\u2026"),x(c.connect("shift07b-"+t,{reliable:!0,serialization:"json"}),!1)))}),c.on("error",h=>{this.peer===c&&(this.room.active?this.relay?.ready||this.say("Сервис кода недоступен. Для нового игрока можно использовать QR."):a?n("Комната не найдена. Проверь код и связь ведущего."):l())})}catch{l()}}async manual(e){if(this.stopScan(),this.room.active||this.dispose(),!window.RTCPeerConnection){this.say("В этом браузере нет WebRTC");return}if(this.manualOwner=e,this.busy=!0,ie("requestCam").hidden=!0,ie("incoming").value="",ie("exchange").hidden=!1,ie("outbox").hidden=!0,ie("inbox").hidden=e,this.refresh(),this.say(e?"Создаю приглашение\u2026":"Отсканируй приглашение с телефона ведущего"),e)try{let t=this.makePC(!0);if(t.createDataChannel("shift07",{ordered:!0}).onopen=function(){t.attach(this)},await t.setLocalDescription(await t.createOffer()),await Ax(t),this.pending!==t)return;this.room.active||this.room.start(),await this.showQR(t.localDescription,!0)}catch{this.say("Не удалось создать приглашение. Проверь доступ к локальной сети.")}}makePC(e){this.pending?.close();let t=this.pending=new RTCPeerConnection({iceServers:[]});return t.attach=n=>{if(t!==this.pending){n.close();return}this.pending=null,this.busy=!1,this.stopScan(),ie("exchange").hidden=!0,this.room.accept(_x(n,t,!1),e),this.refresh()},e||(t.ondatachannel=n=>{let i=n.channel;i.readyState==="open"?t.attach(i):i.onopen=()=>t.attach(i)}),t.oniceconnectionstatechange=()=>{t===this.pending&&t.iceConnectionState==="failed"&&this.say("Нет прямой связи. Проверь, что оба телефона в одной сети и изоляция клиентов отключена.")},t}async showQR(e,t){let n=Lp(e),i=(e.sdp.match(/a=candidate:/g)||[]).length;ie("outgoing").value=n,ie("outbox").hidden=!1,ie("inbox").hidden=!t,ie("qr").hidden=!1,ie("directions").textContent=t?"1. Друг сканирует этот код.  2. Сканируй его ответ.":"Покажи ответ ведущему. После сканирования игра откроется.";try{await Bx.default.toCanvas(ie("qr"),n,{width:660,margin:4,errorCorrectionLevel:"L"}),ie("qr").removeAttribute("style")}catch{ie("qr").hidden=!0}ie("requestCam").hidden=!!i,this.say(i?t?"Приглашение для одного телефона":"Ответ готов":"Браузер не видит локальную сеть. Разреши доступ к ней или войди по коду."),this.refresh()}async acceptCode(e){try{let t=this.manualOwner,n=Up(e,t);t||(this.invitation=e);let i=t?this.pending:this.makePC(!1);if(!i)return;await i.setRemoteDescription(n),t?(this.say("Соединяю телефоны\u2026"),ie("inbox").hidden=!0,setTimeout(()=>{this.pending===i&&this.say("Нет прямой связи. Попробуйте войти по коду комнаты.")},10500)):(await i.setLocalDescription(await i.createAnswer()),await Ax(i),i===this.pending&&await this.showQR(i.localDescription,!1))}catch{this.say(this.manualOwner?"Нужен QR с ответом друга. Попробуй снова.":"Нужен QR с приглашением. Попробуй снова.")}}stopScan(){cancelAnimationFrame(this.raf),this.scanning=!1,this.stream?.getTracks().forEach(e=>e.stop()),this.stream=null,ie("video").srcObject=null,ie("reader").hidden=!0}async scan(){this.stopScan(),this.scanning=!0;try{let e=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280}},audio:!1});if(!this.scanning){e.getTracks().forEach(l=>l.stop());return}this.stream=e,ie("reader").hidden=!1;let t=ie("video");t.srcObject=e,await t.play();let n=document.createElement("canvas"),i=n.getContext("2d",{willReadFrequently:!0}),s=0,a=l=>{if(this.scanning){if(l-s>140&&t.readyState>=2){s=l;let c=Math.min(t.videoWidth,t.videoHeight);n.width=n.height=Math.min(860,c),i.drawImage(t,(t.videoWidth-c)/2,(t.videoHeight-c)/2,c,c,0,0,n.width,n.height);let x=(0,bx.default)(i.getImageData(0,0,n.width,n.height).data,n.width,n.height,{inversionAttempts:"dontInvert"});if(x?.data?.startsWith("S7")){this.stopScan(),this.acceptCode(x.data);return}}this.raf=requestAnimationFrame(a)}};this.raf=requestAnimationFrame(a)}catch{this.stopScan(),this.say("Нет доступа к камере. Вставь текст кода с другого телефона.")}}};var N=r=>document.getElementById(r);function Be(r,e){let t=N(r);t.textContent!==String(e)&&(t.textContent=e)}var m0="#ffc044",Np="#eaf3ff";function Ss(r){return innerWidth<innerHeight?[r.clientY,innerWidth-r.clientX]:[r.clientX,r.clientY]}function Mx(r){let e=r.getBoundingClientRect();return Ss({clientX:e.left+e.width/2,clientY:e.top+e.height/2})}function Sx(r,e){if(Upgrade&&!r.zone)return Upgrade.map(r,e);let t=N(e?"district":"map"),n=t.getContext("2d"),i=t.width,s=i/(r.zone?e?47:35:e?166:58),a=r.p,l=e?r.zone?0:24:a.x,c=e?0:a.z,x=d=>(d-l)*s+i*.5,h=d=>(d-c)*s+i*.5;n.clearRect(0,0,i,i),n.fillStyle=e?"#162535":"#101d2a",n.fillRect(0,0,i,i);function o(d,p,v,E,m,g=0){n.save(),n.translate(x(d),h(p)),n.rotate(-g),n.fillStyle=m,n.fillRect(-v*s/2,-E*s/2,v*s,E*s),n.restore()}if(r.zone){o(0,0,14.4,40.5,"#465b6a");for(let d of Vr[r.zone])o(d.x,d.z,1.22,1.22,"#60efcd",T/4)}else{for(let[d,p]of[[-32.5,43],[24,26],[80.5,43]])for(let v of[-1,1]){o(d,v*43,p,64,"#243445");for(let E=0;E<4;E++)for(let m of[-1,1])o(d+m*p*.25,v*(19.05+16*E),p*.5-.9,15.2,(E+m)%2?"#314458":"#2a3b4e")}for(let[d,p]of[[19.9,"#516376"],[18.84,"#263949"],[14.9,"#73818c"],[14.15,"#475967"]])o(0,0,d,146,p),o(48,0,d,146,p),o(24,0,152,d,p);n.strokeStyle="#c1d5df69",n.lineWidth=1.6,n.setLineDash([6,7]),n.beginPath();for(let d of[0,48])n.moveTo(x(d),h(-72)),n.lineTo(x(d),h(72));n.moveTo(x(-52),h(0)),n.lineTo(x(100),h(0)),n.stroke(),n.setLineDash([]);for(let d of bo)o(d.x,d.z,d.w*2,d.d*2,"#192938",d.yaw);for(let d of We)d.got||o(d.x,d.z,e?3.65:2.6,e?3.65:2.6,m0,T/4);for(let d of[Nt,fn,dn,qe])d.destroyed||o(d.x,d.z,e?4:2.68,e?4:2.68,"#60efcd",T/4)}let u=r.mark;if(u){let d=x(u.x),p=h(u.z),v=x(a.x),E=h(a.z);n.beginPath(),n.moveTo(v,E),Math.abs(a.x-u.x)>19&&(Math.abs(a.z)>10&&n.lineTo(x(a.x>24?48:0),h(0)),Math.abs(u.z)>10&&n.lineTo(x(u.x>24?48:0),h(0))),n.lineTo(d,p),n.strokeStyle="#ffbe49b5",n.lineWidth=3.4,n.setLineDash([10,6]),n.stroke(),n.setLineDash([])}if(!r.zone)for(let d of[...Xe,Te]){if(d.state===2||Math.abs(d.x-l)>90||Math.abs(d.z-c)>90)continue;let p=e?3.65:2.24,v=e?5.82:3.8;o(d.x,d.z,p+.54,v+.43,"#112334",d.yaw),o(d.x,d.z,p,v,d===u?m0:Np,d.yaw),o(d.x,d.z,p*.75,v*.42,"#263746",d.yaw)}if(u){let d=Math.atan2(u.z-a.z,u.x-a.x),p=Math.min(i*.448,Math.hypot(u.x-a.x,u.z-a.z)*s),v=e?x(u.x):i/2+Math.cos(d)*p,E=e?h(u.z):i/2+Math.sin(d)*p;n.save(),n.translate(v,E),n.rotate(T/4),n.shadowColor="#ffad25",n.shadowBlur=16,n.strokeStyle=m0,n.lineWidth=4,n.strokeRect(-12,-12,24,24),n.restore()}for(let d of r.net.peers.values())d.zone===r.cell&&o(d.x,d.z,r.zone?1.12:3.74,r.zone?1.12:3.74,"#419bff",T/4);for(let d of r.patrol.bots)d?.hp>0&&o(d.x,d.z,r.zone?.91:2.61,r.zone?.91:2.61,"#ff6151");if(e&&!r.zone){n.font="24px OS",n.textAlign="center",n.fillStyle="#9dafc3";for(let[d,p,v,E]of[[-17,-43,-T/2,"ПРОСПЕКТ МИРА"],[65,-43,-T/2,"ЛИТЕЙНАЯ"],[24,17,0,"ПОРТОВАЯ"]])n.save(),n.translate(x(d),h(p)),n.rotate(v),n.fillText(E,0,0),n.restore()}n.save(),n.translate(x(a.x),h(a.z)),n.rotate(r.look.heading);let f=n.createLinearGradient(0,-95,0,0);f.addColorStop(0,"#52ddeb00"),f.addColorStop(1,"#52ddebac"),n.fillStyle=f,n.beginPath(),n.moveTo(0,0),n.lineTo(-72,-98),n.lineTo(72,-98),n.fill(),n.beginPath(),n.moveTo(0,-18),n.lineTo(13,13),n.lineTo(0,7),n.lineTo(-13,13),n.closePath(),n.fillStyle="#39ead9",n.strokeStyle="#081720",n.lineWidth=5,n.stroke(),n.fill(),n.restore()}var Ds=class{constructor(e,t,n){this.game=e,this.paused=!1,this.keys={},this.view=t,this.touch=!1,this.resize=n,this.drag=new Map,this.lastMap=0;let i=1;try{i=Number(localStorage.getItem("shift07.quality")??(navigator.deviceMemory<=2?0:t.hardware&&navigator.deviceMemory>=8&&innerWidth*innerHeight<12e5?2:1)),localStorage.getItem("shift07.sound")==="off"&&(e.fx.soundOn=!1)}catch{}this.quality=K(i,0,2),N("quality").value=this.quality,N("renderMode").textContent=t.hardware?"Аппаратное ускорение WebGL 2":"Программная отрисовка 3D",this.follow=!0;try{this.follow=localStorage.getItem("shift07.follow")!=="off"}catch{}this.listen()}clear(){this.drag.clear(),this.keys={},this.shooting=!1,this.game.shot=!1;for(let e of["move","look"])N(e).querySelector(".knob").style.transform=""}page(e){this.pair?.stopScan(),this.pair?.refresh(),this.paused=!0,this.clear(),N("skip").hidden=!0,N("replay").hidden=this.game.net.active,Be("follow",this.follow?"Камера следует за героем":"Камера свободная"),N("overlay").hidden=!1,N("hud").hidden=!0,document.querySelectorAll(".page").forEach(n=>{n.hidden=n.id!==e,n.scrollTop=0}),document.querySelectorAll("[data-tab]").forEach(n=>n.classList.toggle("selected",n.dataset.tab===e));let t=this.game;Be("saved",t.net.id>0?"Мир сохраняется у ведущего":t.save()?"Прогресс сохранён":"Прогресс только в этой вкладке"),Be("stats","Уровень "+t.level),Be("statLine",t.xp+" XP   /   "+t.count+" из 20 машин"),Be("unspent","Очки навыков \xB7 "+t.points),Be("carCount",t.count+" / 20"),Be("tagCount",t.tags+" / 6"),Be("audio",t.fx.soundOn?"Звук включён":"Звук выключен"),Be("results","Опыт "+t.xp+" XP. Трюков выполнено "+t.jumps+"."),document.querySelectorAll("[data-skill]").forEach((n,i)=>{let s=t.skills[i];n.disabled=!t.points||s===3,n.previousElementSibling.innerHTML=[1,2,3].map(a=>a<=s?'<b class="on"></b>':"<b></b>").join("")}),e==="world"&&Sx(t,!0)}resume(){this.pair?.stopScan(),this.paused=!1,N("overlay").hidden=!0,N("hud").hidden=!1,this.clear(),this.game.fx.enable()}listen(){let e=this.game,t=a=>{a==="KeyF"&&(e.shot=!0),a==="Space"&&!e.car&&e.jump(),a==="KeyE"&&!e.car&&e.action()};window.addEventListener("keydown",a=>{let l=a.code;if(!(a.altKey||a.ctrlKey||a.metaKey||["INPUT","TEXTAREA"].includes(a.target?.tagName))){if(e.cut&&!this.paused){["Escape","Space","Enter"].includes(l)&&e.skip();return}if(["Escape","KeyP","KeyM","Tab"].includes(l)){if(a.preventDefault(),a.repeat)return;this.paused?this.resume():this.page(l==="KeyM"?"world":l==="Tab"?"skills":"config");return}this.paused||["KeyW","KeyS","KeyA","KeyD","ShiftLeft","ShiftRight","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyE","KeyF","Space"].includes(l)&&(a.preventDefault(),e.fx.enable(),this.keys[l]=1,a.repeat||t(l))}}),window.addEventListener("keyup",a=>{this.keys[a.code]=0}),window.addEventListener("blur",()=>this.clear()),window.addEventListener("pagehide",()=>e.save()),document.addEventListener("visibilitychange",()=>{document.hidden&&!this.paused&&(this.clear(),e.save())}),window.addEventListener("contextmenu",a=>{["TEXTAREA","INPUT"].includes(a.target?.tagName)||a.preventDefault()});N("netBtn").onclick=()=>this.page("network"),N("skip").onclick=()=>{e.skip(),this.clear()},N("follow").onclick=()=>{this.follow=!this.follow;try{localStorage.setItem("shift07.follow",this.follow?"on":"off")}catch{}Be("follow",this.follow?"Камера следует за героем":"Камера свободная")},N("pause").onclick=()=>this.page("config"),N("rank").onclick=()=>this.page("skills"),N("radar").onclick=()=>this.page("world"),N("resume").onclick=N("close").onclick=()=>this.resume(),N("full").onclick=async()=>{try{if(document.fullscreenElement){await document.exitFullscreen();return}if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen({navigationUI:"hide"});else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen();else throw Error("unsupported");try{await screen.orientation.lock("landscape")}catch{}}catch{e.message("Открой игру в браузере для полного экрана")}},N("overlay").onclick=a=>{a.target===N("overlay")&&this.resume()};for(let a of document.querySelectorAll("[data-tab]"))a.onclick=()=>this.page(a.dataset.tab);for(let a of document.querySelectorAll("[data-skill]"))a.onclick=()=>{e.upgrade(+a.dataset.skill),this.page("skills")};N("quality").onchange=a=>{this.quality=Number(a.target.value);try{localStorage.setItem("shift07.quality",this.quality)}catch{}this.resize()},N("audio").onclick=()=>{e.fx.mute(),Be("audio",e.fx.soundOn?"Звук включён":"Звук выключен");try{localStorage.setItem("shift07.sound",e.fx.soundOn?"on":"off")}catch{}},N("restart").onclick=N("replay").onclick=()=>this.page("confirm"),N("cancel").onclick=()=>this.page("config"),N("yes").onclick=()=>{e.reset(),this.resume()},N("district").onpointerdown=a=>{if(e.zone||e.flight)return;let[l,c]=Ss(a),[x,h]=Mx(N("district")),o=N("district").clientWidth/166,u=[...Xe.filter(d=>d.state===0),...We.filter(d=>!d.got),...[dn,fn,Nt,qe].filter(d=>!d.destroyed),...e.stage===1?[Te]:[]],f=d=>Math.hypot((l-x)/o-(d.x-24),(c-h)/o-d.z);u.sort((d,p)=>f(d)-f(p)),u.length&&f(u[0])<9&&(e.guided=u[0],e.message(u[0].name||"Жетон паркура"),e.objective(),this.resume())},N("auto").onclick=()=>{e.guided=null,e.objective(),this.resume()}}input(){let e=l=>this.keys[l]||0,t=e("KeyW")-e("KeyS"),n=e("KeyD")-e("KeyA"),i=(e("ArrowRight")-e("ArrowLeft"))*2.35,s=(e("ArrowDown")-e("ArrowUp"))*1.52,a=e("ShiftLeft")||e("ShiftRight");for(let l of this.drag.values())if(l.type==="move"){let c=Math.hypot(l.xv,l.yv);c>.1?(n=l.xv,t=-l.yv,a=c>.88):l.basis=this.game.look.heading}else l.type==="look"&&l.moved&&(i=2.8*l.xv*Math.abs(l.xv),s=1.64*l.yv*Math.abs(l.yv));if(this.follow&&!this.game.flight&&(t||n)&&!i){let l=Math.min(1,Math.hypot(n,t)),c=[...this.drag.values()].find(x=>x.type==="move");if(c){let x=c.basis+Math.atan2(n,t),h=x-this.game.look.heading,o=Math.atan2(Math.sin(h),Math.cos(h));i=K(o*6.28,-4.72,4.72),t=Math.cos(o)*l,n=Math.sin(o)*l}else i=n*2.52,t=(t<-.35?-1:1)*l,n*=.27}return{forward:t,right:n,run:a,yaw:i,pitch:s,shoot:e("KeyF")||this.shooting}}update(e,t,n){let i=this.game,s=i.p;if(N("skip").hidden=!i.cut,N("hud").hidden=!!i.cut,i.cut){this.clear();return}if(N("hud").classList.toggle("fly",!!i.flight),Be("netLabel",i.net.active?i.net.count+" / 10":"Сеть"),N("netBtn").classList.toggle("online",i.net.active),Be("wanted",i.heat?"\u2605".repeat(i.heat):""),N("fire").classList.toggle("lock",i.patrol.target!==null),i.beat){i.beat=!1,this.page("win");return}if((i.time-this.lastMap>.052||i.time<this.lastMap||!this.lastMap)&&(Sx(i,!1),this.lastMap=i.time),Be("taskTitle",i.title),Be("taskHint",i.hint),Be("road",i.zone?i.location:_c(s.x,s.z)),Be("level","УР. "+i.level),Be("xp",i.points?"+"+i.points+" ОЧК.":i.level===30?"МАКС.":i.xp%320+" / 320 XP"),N("experience").style.width=(i.level===30?100:i.xp%320/3.2)+"%",N("rank").classList.toggle("available",i.points>0),N("health").style.width=100*s.hp/i.maxHealth+"%",N("stamina").style.width=s.energy+"%",Be("hp",Math.ceil(s.hp)),Be("sp",Math.round(s.energy)),N("move").classList.toggle("fast",Math.hypot(s.vx,s.vz)>5.6),N("goal").hidden=!i.mark||!!i.near&&!!s.install,i.mark){let l=i.mark;let c=l.body?l.h+.99:l.y+1.94,x=wn(e,t,n)(l.x,c,l.z),h=x.x,o=x.y;x.d<0&&(h=x.x>t*.5?t:0,o=n*.49);let u=K(t*.037,31,55);o<n*.35&&h<u*3.1&&(o=.44*n);let f=N("goal");f.style.left=K(h,u,t-u)+"px",f.style.top=K(o,n*.24,n*.638)-Math.sin(i.time*2.6)*2.5+"px",f.classList.toggle("charged",!!i.armed),Be("meters",Math.round(Math.hypot(s.x-l.x,s.z-l.z))+" м")}N("lost").hidden=i.down<=0,N("toast").style.opacity=i.timeout>0?1:0,Be("toast",i.notice),N("look").classList.toggle("ready",!!i.near||!!i.armed||!!i.poi),N("look").classList.toggle("firing",!!i.armed),N("actIcon").setAttribute("href",i.armed?"#burstI":i.near?"#boltI":"#touchI"),N("callout").hidden=!i.near&&!i.armed&&!s.install&&!i.poi;let a=i.armed?"Подорвать":s.install?"Установка\u2026":i.use||"Установить импульс";Be("callText",s.install?a:(this.touch||matchMedia("(pointer:coarse)").matches?"Касание  \xB7  ":"E  \xB7  ")+a),N("progress").style.width=(s.install?s.install.t*100:0)+"%"}};const Upgrade=window.SDV?.({
  node:ue,Batch:j,scene:ce,meshList:Je,lights:ri,V:$,glow:ke,atlas:Me,texture:ct,
  solid:Ie,solids:Ge,local:wi,gap:mt,curb:gt,cars:Xe,blocks:Mo,zones:zc,facades:Ke,buildCar:So,
  cargo:Bo,lamp:Ac,tree:Cc,facade:yc,project:wn,clear:Pi,occlusion:To,grid:Oc,tokens:We,points:Vr,boss:Te
});
async function Op(){let r=N("frame"),e=N("fx"),t=(y,C)=>{N("status").textContent=y,N("load").style.width=C+"%"};t("ЗАГРУЗКА ТЕКСТУР",18),await Promise.all([document.fonts.load("24px OS").catch(()=>{}),dc()]),t("ПОДГОТОВКА РАЙОНА",49),await new Promise(requestAnimationFrame),bc(),Dc(),Upgrade.city(),Vc();let n=Je.length,i=Tc(),s=Je.slice(n),people=streetCast(),a=new Ar(56,1,.09,310),l=new Rr(e),c=new Gr(l);Upgrade.start(c);t("ЗАПУСК",82),await new Promise(requestAnimationFrame);let x=await vc(N("view"),a),h,o,u=!0,f=0,d=0;function p(){h=r.clientWidth,o=r.clientHeight;let y=Math.min(1.45,devicePixelRatio);e.width=h*y,e.height=o*y,l.g.setTransform(y,0,0,y,0,0),x.resize(h,o,v.quality),u=!0}let v=new Ds(c,x,p);v.pair=new Ms(c,v),Upgrade.bind(c,v),p(),new ResizeObserver(p).observe(r),window.addEventListener("resize",p);let E=N("view");E.addEventListener("webglcontextlost",y=>{y.preventDefault(),c.save(),v.paused=!0,N("intro").style.display="block",N("hud").hidden=!0,E.style.display="none",t("ГРАФИКА ПРИОСТАНОВЛЕНА",100),N("retry").hidden=!1}),E.addEventListener("webglcontextrestored",()=>location.reload()),N("retry").onclick=()=>location.reload();function m(y,C){let A=c.camera(a,y,l.shake);for(let B of s)B.parent.visible=A>.225;i(c.p,y,()=>l.sound("step")),people(c,y),x.render(l.flash,C),l.draw(a,h,o,c),c.overlay(a,h,o),v.paused||v.update(a,h,o)}function g(y){window.shiftAmbience?.(c,v.paused);if(document.hidden){d=y,requestAnimationFrame(g);return}let C=K((y-d)/1e3,.001,.1);if(d=y,c.net.tick(C,v.paused),v.paused)u&&(m(0,!0),u=!1);else{let A=v.input(C);l.update(C),c.step(C,A);let B=c.p,_=!!(c.net.count>1||c.car||c.cut||c.flight||c.heat||(c.patrol.beams.length||c.patrol.hitFx||c.patrol.reload)||B.install||B.trick||!B.ground||Math.hypot(B.vx,B.vz)>.01||A.yaw||A.pitch||v.drag.size||l.particles.length||c.down>0||B.bend>.01||Math.abs(B.y-c.look.y)>.01);(u||_||y-f>(x.hardware?33:81))&&(m(C,!0),f=y,u=!1)}requestAnimationFrame(g)}E.style.display="block",N("hud").hidden=!1,d=performance.now(),g(d),N("intro").style.display="none"}window.shiftAssets?N("offline").textContent="Автономная версия. Для связи без интернета используй QR.":window.isSecureContext&&/^https?:$/.test(location.protocol)&&"serviceWorker"in navigator&&(N("offline").textContent="Сохраняю файлы для игры без интернета\u2026",navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(()=>navigator.serviceWorker.ready).then(()=>N("offline").textContent="Готово к игре без интернета. Открывай этот адрес в том же браузере.").catch(()=>N("offline").textContent="Без интернета оставь игру открытой на обоих телефонах."));Op().catch(r=>{console.error(r),N("intro").style.display="block",N("view").style.display="none",N("hud").hidden=!0,N("status").textContent="Не удалось запустить игру. "+r.message,N("retry").hidden=!1,N("retry").onclick=()=>location.reload()});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
