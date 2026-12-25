(()=>{var Uh=(()=>{for(var i=new Uint8Array(128),e=0;e<64;e++)i[e<26?e+65:e<52?e+71:e<62?e-4:e*4-205]=e;return t=>{for(var n=t.length,s=new Uint8Array((n-(t[n-1]=="=")-(t[n-2]=="="))*3/4|0),r=0,o=0;r<n;){var a=i[t.charCodeAt(r++)],c=i[t.charCodeAt(r++)],l=i[t.charCodeAt(r++)],h=i[t.charCodeAt(r++)];s[o++]=a<<2|c>>4,s[o++]=c<<4|l>>2,s[o++]=l<<6|h}return s}})();var Mc={"5":{tall:["#d1e7ef","#b9cc85","#a1cb66","#acd26d","#b4d676","#acce70","#bbca7b","#a0b85f"],wide:["#c1e1f0","#d2dfd3","#c1c090","#a6bf76","#a3c868","#b4d171","#b7c473","#95bf5d"]},"6":{tall:["#e2dceb","#c9c7a2","#b6d286","#b3d183","#bdd68e","#b8d08a","#cbc193","#a5b46d"],wide:["#d5cee1","#e5c6d1","#caa8a9","#bbc590","#b4c47c","#bdb57d","#b7bd7c","#a6c278"]},"7":{tall:["#acdbef","#cde4e8","#b4e2ef","#a9e9f0","#aaf2ee","#bef5ec","#eee2ca","#edd9af"],wide:["#99d1e5","#add4d0","#d2e2e0","#b8d8d2","#c5ded7","#d2eade","#f0d8b0","#f0d8b0"]},"8":{tall:["#bace9b","#c6d69e","#a5ce7d","#9dc96f","#99cb6b","#97c467","#a9c16f","#8da853"],wide:["#8ca86c","#c9c79e","#d4c29e","#c0c694","#a8be79","#a7b56c","#9faf62","#93b65e"]},"9":{tall:["#f2d4ae","#d3ae6d","#c9b65d","#d4bd62","#d9c16a","#cfb861","#d0b564","#caa24d"],wide:["#f0c79c","#e7ba95","#ce9467","#c7ac64","#c8af55","#d4ba5f","#d3ac58","#c4ac4f"]},"10":{tall:["#c8d7f0","#c9d0d3","#e5ebf5","#e7edf6","#e6ebf5","#e3e9f4","#dbdee5","#e2dcde"],wide:["#b7ccee","#d2dbe8","#bac4c5","#b9bebc","#c7cfd3","#d6dae1","#d0d2d3","#dedbdf"]},"11":{tall:["#6854a4","#7e76a1","#365578","#425f81","#435c7d","#405779","#4a5a7b","#52648b"],wide:["#3c3088","#8c72b9","#a182b5","#5e6390","#455b86","#456183","#54678a","#41597e"]}};var Nh={"sails-wide":[0,0,410,410],"cloud-0":[412,0,512,256],"cloud-1":[926,0,512,256],"cloud-2":[0,412,512,256],"sails-tall":[514,412,157,157],"air-10-0":[673,412,128,128],"air-10-1":[803,412,128,128],"air-11-0":[933,412,128,128],"air-11-1":[1063,412,128,128],"air-11-2":[1193,412,128,128],"air-5-0":[1323,412,128,128],"air-5-1":[0,670,128,128],"air-5-2":[130,670,128,128],"air-6-0":[260,670,128,128],"air-6-1":[390,670,128,128],"air-6-2":[520,670,128,128],"air-7-0":[650,670,128,128],"air-8-0":[780,670,128,128],"air-8-1":[910,670,128,128],"air-8-2":[1040,670,128,128],"air-9-0":[1170,670,128,128],"air-9-1":[1300,670,128,128],"air-9-2":[0,800,128,128],"fly-0":[130,800,128,128],"fly-1":[260,800,128,128],"fly-2":[390,800,128,128],gull:[520,800,128,128],"heart-0":[650,800,128,128],"heart-1":[780,800,128,128],"heart-2":[910,800,128,128],puff:[1040,800,128,128]};var Bs=new URL(document.currentScript?.src||location).search,bc=new Image,Fh=!1;bc.src="art/bits.webp"+Bs;var Oh=bc.decode().then(()=>{Fh=!0},()=>{});function Sc(i,e,t,n,s,r){let o=Nh[e];Fh&&o&&i.drawImage(bc,o[0],o[1],o[2],o[3],t,n,s,r)}var $d=[["\u96CF\u83CA\u8349\u7538","Daisy Meadow","#ffc962","#ef8143"],["\u6A31\u82B1\u5C0F\u5F84","Cherry Lane","#ffadbc","#c74573"],["\u6D45\u6D77\u706F\u5854","Blue Lagoon","#83e4e2","#1681a4"],["\u8611\u83C7\u68EE\u6797","Mushroom Grove","#b7e393","#438568"],["\u67AB\u7CD6\u5C71\u8C37","Maple Valley","#ffa865","#c85528"],["\u521D\u96EA\u5C0F\u5C4B","Snow Cottage","#badfff","#506fb4"],["\u661F\u6708\u6E7E","Moonlit Bay","#ffd571","#ffd571"]],Jr=i=>document.querySelector(i),Jd=matchMedia("(max-aspect-ratio:1/1)"),wc;function Bh(i,e){let[t,n,s,r]=$d[i-5],o=document.documentElement;if(Jr("#theme").textContent=e(t,n)+" \xB7 "+i+"\xD7"+i,wc===i)return;wc=i,o.dataset.size=i,o.style.setProperty("--accent",s),o.style.setProperty("--logo",r),Jr("meta[name=theme-color]").content=Mc[i].tall[0];let a=document.createElement("div"),c=f=>"art/"+i+"-"+f+".webp"+Bs;a.className="land";for(let f of["tall","wide"])a.style.setProperty("--"+f,"url("+c(f)+")"),a.style.setProperty("--"+f+"-wash",Mc[i][f].join());let l=[...document.querySelectorAll(".land")];Jr(".meadow").insertBefore(a,Jr("#garden"));let h=new Image;h.src=c(Jd.matches?"tall":"wide");let u=()=>{wc===i&&(a.classList.add("here"),setTimeout(()=>l.forEach(f=>f.remove()),1400))};h.decode().then(u,u)}var Kd=["meadow","sakura","coast","forest","maple","snow","moon"];function kh(i,e,t,n,s,r){let o=new WeakMap;function a(S,A){let L=A*e.bgm/100,b=o.get(S);b?b.value=L:S.volume=L}function c(){let S=new Audio;return S.preload="none",S.loop=!0,S.volume=.5,S.volume!==.5&&o.set(S,s(S)),S.volume=1,S.addEventListener("play",d),S.addEventListener("pause",d),S}let l=c(),h,u,f;e.music??=!e.muted;function d(){r("bgm",e.music);let S=e.music&&!l.paused;i.setAttribute("aria-pressed",String(S)),i.ariaLabel=n("\u80CC\u666F\u97F3\u4E50","Background music"),i.title=S?n("\u5173\u95ED\u97F3\u4E50","Mute music"):n("\u5F00\u542F\u97F3\u4E50","Play music")}function g(){cancelAnimationFrame(f),h?.pause(),p(1)}function _(){l.pause(),g()}let m=1;function p(S){m=S,a(l,S),h&&a(h,1-S)}function w(){let S=performance.now();function A(){let L=Math.min(1,(performance.now()-S)/700);p(L),L<1?f=requestAnimationFrame(A):g()}A()}function M(){if(document.hidden||!e.music)_();else if(!l.paused)p(m);else{let S=l,A=h&&!h.paused;p(A?0:1),S.play().then(()=>{S!==l||S.paused||(A&&m===0?w():g())}).catch(()=>{S===l&&(g(),d())})}d()}function v(S){!e.music||!l.paused||i.contains(S.target)||M()}for(let S of["pointerdown","pointerup","touchend","click","keydown"])document.addEventListener(S,v,{capture:!0,passive:!0});i.onclick=()=>{e.music=l.paused,t(),M()},document.addEventListener("visibilitychange",M),window.addEventListener("pagehide",_),window.addEventListener("pageshow",S=>{S.persisted&&M()});function R(S){if(S===u)return d();g(),u&&([h,l]=[l,h??c()]),u=S,l.src=Kd[S-5]+".mp3?v=10",M()}return{musicTheme:R,sync:M,position:()=>l.paused?0:l.currentTime}}var Tt={pencil:6898487,green:33596,red:14686265,gold:16762140};function zh(i,e){return i.r===e.r||i.c===e.c||i.k===e.k||Math.abs(i.r-e.r)===1&&Math.abs(i.c-e.c)===1}function Qd(i,e,t,n){let s=i.length,r=i.map(c=>c.reduce((l,h)=>l|1<<h[e],0)),o=new Uint8Array(1<<s),a=new Uint16Array(1<<s);for(let c=1;c<a.length;c++){let l=c&c-1;o[c]=o[l]+1;let h=a[c]=a[l]|r[31-Math.clz32(c^l)];if(o[c]!==o[h]||o[c]<2||o[c]>s-2)continue;let u;for(let f of t)c&1<<f.k||!(h&1<<f[e])||(u??={kind:"joint",rank:o[c]===2?4:5,axis:e,groups:i.flatMap((d,g)=>c&1<<g?[g]:[]),source:i.filter((d,g)=>c&1<<g).flat().map(d=>d.i)},n(f.i,u))}}function jd(i,e,t,n){let s=i.length,r=i.flat().map((u,f)=>({i:f,k:u,r:Math.floor(f/s),c:f%s})),o=Array.from({length:s*3},()=>[]),a=[],c=[],l=[],h=(u,f)=>{(!l[u]||l[u].rank>f.rank)&&(l[u]=f)};for(let u of r){let f=e.find(d=>zh(u,r[d]));f!==void 0&&!e.includes(u.i)&&(t[u.i]!==1&&c.push({kind:"direct",rank:0,i:u.i,source:[f]}),h(u.i,{kind:"direct",rank:0,source:[f]})),!(t[u.i]===1&&!e.includes(u.i)&&(f!==void 0||n[u.i]))&&(f===void 0&&a.push(u),o[u.k].push(u),o[s+u.r].push(u),o[2*s+u.c].push(u))}for(let[u,f]of o.entries())if(f.length===1&&!e.includes(f[0].i)&&!l[f[0].i]&&c.push({kind:"single",rank:1,i:f[0].i,groups:[u],source:[f[0].i],place:!0}),!(!f.length||f.some(d=>e.includes(d.i))))for(let d of a){if(!f.every(_=>d!==_&&zh(d,_)))continue;let g=["r","c","k"].find(_=>f.every(m=>d[_]===m[_]));h(d.i,{kind:g?"lock":"common",rank:g?2:3,axis:g,groups:[u],source:f.map(_=>_.i)})}for(let u of["r","c"])Qd(o.slice(0,s),u,a,h);return l.forEach((u,f)=>{u.rank>0&&c.push({...u,i:f})}),{proofs:l,steps:c,groups:o.map(u=>u.map(f=>f.i))}}var Kr;function ks(i,e,t={},n={}){let s=[];e.forEach((o,a)=>{(o===2||t[a])&&s.push(a)});let r=s.join(",")+"|"+e.join("")+"|"+Object.keys(n).join(",");return(Kr?.grid!==i||Kr.key!==r)&&(Kr={grid:i,key:r,result:jd(i,s,e,n)}),Kr.result}function Qr(i,e,t,n={}){let{proofs:s}=ks(i,e,t,n);return e.map((r,o)=>t[o]?Tt.red:r!==1?0:n[o]?Tt.gold:s[o]?s[o].rank===0?Tt.green:Tt.gold:Tt.pencil)}function Vh(i,e){return e(...{direct:["\u76F4\u63A5\u6392\u9664","Direct exclusion"],single:["\u552F\u4E00\u5019\u9009","Only candidate"],lock:["\u533A\u57DF\u9501\u5B9A","Locked line"],common:["\u516C\u5171\u6392\u9664","Shared exclusion"],joint:["\u8054\u5408\u63A8\u7406","Linked regions"],red:["\u8BEF\u6807\u56DE\u987E","Red mark"]}[i])}function Hh(i,e,t={},n={},s=-1){let r=i.length,o=e.findIndex((f,d)=>f===1&&t[d]);if(o>=0)return{kind:"red",source:[o],place:!0,i:o};let{steps:a}=ks(i,e,t,n),c=i.flat(),l=(f,d)=>f%r===d%r||Math.floor(f/r)===Math.floor(d/r)||c[f]===c[d],h=1/0,u;for(let f of a){let d=[2,0,3,5,10,15][f.rank],g=s>=0&&(f.source.some(w=>l(w,s))||l(f.i,s)),_=s<0?[]:[c[s],r+Math.floor(s/r),2*r+s%r],m=f.groups?.some(w=>_.includes(w)),p=d+f.source.length*.025-(g?.45:0)-(m&&e[s]===1?2.6:0)+(e[f.i]===1?1:0);p<h&&(h=p,u=f)}return u}function Gh(i,e,t,n){let s=i.length,r=i.flat(),o=t.i,a=S=>Math.floor(S/s),c=S=>S%s,l=S=>"("+(a(S)+1)+", "+(c(S)+1)+")",h=(S,A)=>S==="r"?n("\u7B2C "+(A+1)+" \u884C","row "+(A+1)):S==="c"?n("\u7B2C "+(A+1)+" \u5217","column "+(A+1)):n("\u540C\u8272\u533A\u57DF","the same color"),u=t.groups?.[0],f=u<s?n("\u9AD8\u4EAE\u8272\u5757","the highlighted color"):h(u<2*s?"r":"c",u%s),d=t.source,g=r.flatMap((S,A)=>t.groups?.some(L=>[S,s+a(A),2*s+c(A)].includes(L))?[A]:[]),_=n("\u5728 "+l(o)+" \u6253\u53C9\u3002","Mark "+l(o)+" with an \xD7."),m=n("\u53CC\u51FB "+l(o)+" \u627E\u732B\u3002","Double-tap "+l(o)+" to find the cat."),p=n("\u5148\u64E6\u6389 "+l(o)+" \u7684\u68D5\u53C9\uFF0C\u518D\u91CD\u65B0\u6253\u53C9\u3002","Erase the pencil \xD7 at "+l(o)+", then mark it again."),w=t.place?m:e[o]===1?p:_,M=(S,A,L=-1)=>({text:S,glow:A,point:L});if(t.kind==="red")return[M(n("\u770B\u770B\u5E26\u7EA2\u53C9\u7684\u683C\u5B50\u3002","Look for the red \xD7."),d),M(n("\u7EA2\u53C9\u8BB0\u5F55\u4E86\u4E00\u6B21\u8BEF\u6807\u3002","A red \xD7 records a mistaken exclusion."),d),M(n("\u8FD9\u4E2A\u683C\u5B50\u91CC\u85CF\u7740\u4EC0\u4E48\uFF1F","What is hiding under that \xD7?"),d),M(m,d,o)];if(t.kind==="direct"){let S=d[0],A=a(o)===a(S)?"r":c(o)===c(S)?"c":r[o]===r[S]?"k":"d",L=A==="r"?a(o):c(o),b=A==="d"?r.flatMap((C,U)=>Math.max(Math.abs(a(U)-a(S)),Math.abs(c(U)-c(S)))<=1?[U]:[]):r.flatMap((C,U)=>(A==="k"?C===r[S]:A==="r"?a(U)===L:c(U)===L)?[U]:[]),y=A==="d"?n("\u659C\u89D2\u76F8\u90BB\u7684\u683C\u5B50\u4E5F\u8981\u7559\u7A7A\u3002","Diagonally touching squares must stay empty."):n(h(A,L)+"\u5DF2\u7ECF\u6709\u732B\u4E86\u3002","There is already a cat in "+h(A,L)+".");return[M(n("\u4ECE "+l(S)+" \u7684\u732B\u5F00\u59CB\u89C2\u5BDF\u3002","Start with the cat at "+l(S)+"."),d),M(n("\u770B\u770B\u5B83\u9644\u8FD1\u8FD8\u6709\u54EA\u4E9B\u683C\u5B50\u80FD\u6392\u9664\u3002","Which highlighted squares can you rule out?"),b),M(y,b),M(y+" "+w,d,o)]}let v=M(n("\u770B\u770B"+f+"\u3002","Look at "+f+"."),g),R=M(n("\u8FD9\u91CC\u5FC5\u987B\u6709\u4E00\u53EA\u732B\u3002\u8FD8\u5269\u51E0\u4E2A\u5019\u9009\u683C\uFF1F","There must be one cat here. How many options remain?"),d);if(t.kind==="single")return[v,R,M(n("\u5176\u4ED6\u4F4D\u7F6E\u90FD\u5DF2\u6392\u9664\uFF0C\u8FD8\u5269\u4E00\u683C\u3002","All but one square have been ruled out."),d),M(n(f+"\u53EA\u5269\u4E00\u4E2A\u4F4D\u7F6E\u3002","Only one option remains in "+f+".")+" "+m,d,o)];if(t.kind==="joint"){let S=[...new Set(d.map(t.axis==="r"?a:c))].map(b=>b+1).sort((b,y)=>b-y).join(", "),A=t.axis==="r"?n("\u884C","rows"):n("\u5217","columns"),L=n(t.groups.length+" \u79CD\u989C\u8272\u521A\u597D\u5360\u6EE1\u7B2C "+S+" "+A+"\u3002",t.groups.length+" colors fill "+A+" "+S+".");return[M(n("\u4E00\u8D77\u89C2\u5BDF\u9AD8\u4EAE\u7684\u51E0\u4E2A\u8272\u5757\u3002","Consider these colors together."),g),M(n("\u6570\u6570\u8FD9\u4E9B\u989C\u8272\u7684\u5019\u9009\u683C\u8DE8\u4E86\u51E0"+A+"\u3002","How many "+A+" contain these candidates?"),d),M(L,d),M(L+" "+w,d,o)]}if(t.kind==="lock"){let S=h(t.axis,t.axis==="r"?a(o):c(o)),A=n("\u6240\u6709\u5019\u9009\u683C\u90FD\u5728"+S+"\u3002","All candidates lie in "+S+".");return[v,R,M(A,d),M(n("\u8FD9\u53EA\u732B\u4F1A\u5360\u7528"+S+"\u3002","That cat claims "+S+".")+" "+w,d,o)]}return[v,R,M(n("\u6709\u6CA1\u6709\u4E00\u4E2A\u683C\u5B50\uFF0C\u4E0E\u6BCF\u4E2A\u5019\u9009\u4F4D\u7F6E\u90FD\u51B2\u7A81\uFF1F","Which square conflicts with every candidate?"),d),M(n("\u82E5\u8FD9\u91CC\u6709\u732B\uFF0C"+f+"\u5C31\u65E0\u5904\u653E\u732B\u4E86\u3002","A cat here would leave no space in "+f+".")+" "+w,d,o)]}var Wh=[{id:0,score:33,peak:1,longest:0,trace:"0101"},{id:1,score:33,peak:1,longest:0,trace:"0101"},{id:2,score:34,peak:1,longest:0,trace:"010101"},{id:3,score:34,peak:1,longest:0,trace:"10101"},{id:5,score:34,peak:1,longest:0,trace:"10101"},{id:4,score:35,peak:1,longest:0,trace:"1010101"},{id:8,score:37,peak:1,longest:0,trace:"0101"},{id:15,score:38,peak:1,longest:0,trace:"0101"},{id:18,score:38,peak:1,longest:0,trace:"10101"},{id:17,score:39,peak:1,longest:0,trace:"010101"},{id:9,score:40,peak:1,longest:0,trace:"01010101"},{id:16,score:40,peak:1,longest:0,trace:"01010101"},{id:20,score:43,peak:1,longest:0,trace:"0101"},{id:24,score:43,peak:1,longest:0,trace:"010101"},{id:21,score:44,peak:1,longest:0,trace:"010101"},{id:31,score:44,peak:1,longest:0,trace:"010101"},{id:26,score:45,peak:1,longest:0,trace:"01010101"},{id:28,score:45,peak:1,longest:0,trace:"1010101"},{id:29,score:45,peak:1,longest:0,trace:"1010101"},{id:34,score:47,peak:1,longest:0,trace:"10101010101"},{id:40,score:49,peak:1,longest:0,trace:"010101"},{id:42,score:49,peak:1,longest:0,trace:"010101"},{id:36,score:50,peak:1,longest:0,trace:"010101"},{id:46,score:50,peak:1,longest:0,trace:"01010101"},{id:44,score:53,peak:1,longest:0,trace:"010101010101"},{id:52,score:55,peak:1,longest:0,trace:"01010101"},{id:53,score:56,peak:1,longest:0,trace:"01010101"},{id:54,score:56,peak:1,longest:0,trace:"01010101"},{id:56,score:56,peak:1,longest:0,trace:"010101"},{id:58,score:56,peak:1,longest:0,trace:"010101"},{id:61,score:56,peak:1,longest:0,trace:"01010101"},{id:63,score:57,peak:1,longest:0,trace:"101010101"},{id:51,score:58,peak:1,longest:0,trace:"0101010101"},{id:59,score:58,peak:1,longest:0,trace:"010101010101"},{id:66,score:58,peak:1,longest:0,trace:"10101010101"},{id:75,score:59,peak:1,longest:0,trace:"010101"},{id:71,score:60,peak:1,longest:0,trace:"010101"},{id:70,score:61,peak:1,longest:0,trace:"01010101"},{id:72,score:62,peak:1,longest:0,trace:"0101010101"},{id:12,score:64,peak:2,longest:1,trace:"02101"},{id:76,score:64,peak:1,longest:0,trace:"01010101"},{id:79,score:64,peak:1,longest:0,trace:"0101010101"},{id:6,score:65,peak:2,longest:1,trace:"10102101"},{id:10,score:65,peak:2,longest:1,trace:"0102101"},{id:13,score:65,peak:2,longest:1,trace:"0102101"},{id:95,score:67,peak:1,longest:0,trace:"01010101"},{id:87,score:68,peak:1,longest:0,trace:"010101"},{id:85,score:69,peak:1,longest:0,trace:"01010101"},{id:86,score:69,peak:1,longest:0,trace:"01010101"},{id:88,score:69,peak:1,longest:0,trace:"01010101"},{id:89,score:69,peak:1,longest:0,trace:"0101010101"},{id:91,score:69,peak:1,longest:0,trace:"0101010101"},{id:7,score:70,peak:2,longest:1,trace:"2102101"},{id:84,score:70,peak:1,longest:0,trace:"010101010101"},{id:93,score:70,peak:1,longest:0,trace:"010101010101"},{id:97,score:70,peak:1,longest:0,trace:"010101010101"},{id:30,score:71,peak:2,longest:1,trace:"010210101"},{id:39,score:76,peak:2,longest:1,trace:"010102101"},{id:45,score:76,peak:2,longest:1,trace:"010102101"},{id:37,score:79,peak:2,longest:1,trace:"01010210101"},{id:62,score:79,peak:2,longest:1,trace:"02101"},{id:11,score:81,peak:2,longest:2,trace:"02210101"},{id:55,score:82,peak:2,longest:1,trace:"010210101"},{id:74,score:87,peak:2,longest:1,trace:"0102101"},{id:78,score:87,peak:2,longest:1,trace:"0102101"},{id:73,score:88,peak:2,longest:1,trace:"01010210101"},{id:80,score:90,peak:2,longest:1,trace:"01021010101"},{id:68,score:92,peak:2,longest:1,trace:"01010102101"},{id:90,score:92,peak:2,longest:1,trace:"0102101"},{id:98,score:92,peak:2,longest:1,trace:"0101021"},{id:25,score:93,peak:3,longest:1,trace:"0102131"},{id:48,score:95,peak:2,longest:2,trace:"10102210101"},{id:99,score:95,peak:2,longest:1,trace:"01010102101"},{id:94,score:96,peak:2,longest:1,trace:"010102101"},{id:14,score:97,peak:3,longest:2,trace:"01023101"},{id:83,score:97,peak:2,longest:1,trace:"0102102101010101"},{id:47,score:98,peak:3,longest:1,trace:"0102131"},{id:43,score:99,peak:3,longest:1,trace:"0102101031"},{id:38,score:100,peak:3,longest:1,trace:"010102101031"},{id:35,score:105,peak:3,longest:2,trace:"01023101"},{id:27,score:106,peak:3,longest:2,trace:"1010102310101"},{id:22,score:107,peak:3,longest:2,trace:"0101010231"},{id:23,score:108,peak:3,longest:2,trace:"010210231"},{id:41,score:111,peak:3,longest:2,trace:"01010231"},{id:49,score:112,peak:3,longest:2,trace:"101010231"},{id:50,score:112,peak:3,longest:2,trace:"0101010231"},{id:19,score:113,peak:3,longest:3,trace:"10223101"},{id:77,score:114,peak:3,longest:1,trace:"01010101021031"},{id:64,score:116,peak:3,longest:2,trace:"01010231"},{id:33,score:119,peak:3,longest:3,trace:"10223101"},{id:96,score:119,peak:3,longest:1,trace:"01010102131"},{id:82,score:120,peak:3,longest:2,trace:"010231010101"},{id:81,score:122,peak:2,longest:2,trace:"0210101022102101"},{id:69,score:123,peak:3,longest:2,trace:"01022103101"},{id:60,score:126,peak:3,longest:2,trace:"010102101010231"},{id:57,score:127,peak:3,longest:3,trace:"0102231010101"},{id:92,score:128,peak:3,longest:2,trace:"0101010231"},{id:32,score:131,peak:3,longest:4,trace:"2223101010101"},{id:67,score:140,peak:3,longest:4,trace:"10222310101"},{id:65,score:185,peak:4,longest:5,trace:"010223341010101"}];function jr(i,e){let t=i.length,n=Math.floor(e/t),s=e%t,r={row:[],column:[],ring:[],patch:[]};return i.flat().forEach((o,a)=>{if(a===e)return;let c=Math.floor(a/t),l=a%t;c===n&&r.row.push(a),l===s&&r.column.push(a),Math.abs(c-n)<2&&Math.abs(l-s)<2&&r.ring.push(a),o===i[n][s]&&r.patch.push(a)}),r}function Yi(i,e,t){let n=[];return i.forEach((s,r)=>{if(s===2)for(let[o,a]of Object.entries(jr(e,r))){let c=r+":"+o;t[c]||!a.length||!a.every(l=>i[l]===1)||(t[c]=!0,n.push({name:o,cat:r,cells:a}))}}),n}function Xh(i,e,t){let n=new Set;for(let s in t){let[r,o]=s.split(":");if(i[r]===2)for(let a of jr(e,+r)[o])i[a]===1&&n.add(a)}return n}var qh=Uh("UklGRiazAABXQVZFZm10IBAAAAABAAEAwF0AAIC7AAACABAATElTVBoAAABJTkZPSVNGVA0AAABMYXZmNjEuMS4xMDAAAGRhdGHgsgAA/QAWAc8ALgCb/0b/S/9f/2X/bP9X/2//gf95/1H/AP/W/tz+PP+s/+j//v/z//r/mADpAGoA4/9w/0X/Ev89/zj/L/8Y/7X+ef5p/rD+DP9J/47/5/8vAHUAsADOAAIBXwG/AcMBhwEfAcoA0wD+ABIByQB1AF4AZQCUALIAmABSAA8AEgBtANcAHQEaAbgApgB4ADwAXgCIAJgAUQDO/0v/Cv8I/zv/VP8h/6T+E/76/Tj+rv5r//L//v9p/57+TP5F/wQCRQOFAoYAM/4X/Sj9uf4XAKsA9v8n/qP8P/yF/S//eAAMAdYAQgDr/18ARgFBAvIC7wJVAqUBMAEjAWEBuAHRAUEBewDx/+T/dAASAUYB7AB+AD4AQgCHAKkApACdAMAA2gCfADoA0P9j/xv/E/8v/2L/ff86/9n+QP7S/Qr+qf5y/wcABwCH/+v+mf4t/zkBLwSOA5UAsv3x+9/83P71AA0Bjv+L/X/7A/tp/Lv+RgCSAEwAff/1/pP/0wAnAt0C7gJfApsBUAFjAcsBRgJiAuUB5QBiAFMAlQDwAJ0ANwAKADEAcwCDAEQAJQAUAEwAYwHoAX8BswDV/0H/6/77/k3/lv+o/1T/mf7X/a/9K/7T/lT/Xv8u/1X/yf8ZAJwAZAEVA9wCrP/C/Yj8C/3v/qAAAwGn/0H+HvzY+tr7Df5ZAFIBFwH7/33+Zf6z/5AB8QJ2AzsDXwLyAcEBvgH/AR4C3AE8AUIAQv8n/4z/MADDAK4ACwA2//j+fP+UAJEB8wGyAQYBUgDg/+T/3v94/zX/T/8h/9f+of4K/qX9o/3J/Y/+fP8GAGUAbgBUADoAWwAoAQgDqgTfAU7+R/yQ+8L9iQDYAe3/U/0o+675M/tp/vIAfQG/AJb/b/6j/kcANAI9A1ADjgKbAVABzgF+AtUCjQLCAZsAof+w/xMAYgC5AOEAtQAbAG7/Kf+n/6EAYgGiAQMBDwBD/57+AP8SAHUAFQBP/5f+eP7S/hD/t/4t/gD+ZP4z/xUAmgCOAHQAbQBuAP0AdAJKBOMB9/1f/Nv73v2AAEgCRQB1/QP8bfpi+2X+BgGrAQMBzP9V/gP+rP8BApID6QMWA7AB4AA/ARECiQKsAjUC6QDi/9n/UgDQACkByQAGAJb/g//Z/4sAMAFwAdAAw/8m/xX/kP8kAJAAPACS/x//0P5P/rD90f1E/v/+2/+z/5H+8f3s/c7+NwHyAt0CCQKfATwDiQFf/dz82vwK/lwA4AFbAM39e/zn+g771v2fAEcBHgDf/t/95f28//MB5QIOA9ECggJdAswCGgMeAwUDfgJJAfv/l/85AHgAEgDD/0r/bf+3/2P/2f7+/jsANAHdAYsBfABj/5f+Bv/3/xIAUf+V/rr9Wf3r/ZT+4f6j/kb+i/6R/wsBMwJUAucB+wBbAMoAwQIMBAEAtvyV+zn7fP0PAEYB9f6T/BD7Afrb+0f/oQHFAf4A8v/F/uv+9QBKA04E4gO/AqUBjAFKAugCxgIUAjYBMQCG/9v/MgBnAGgA1f+8/9D/jf9p/9H/ogAkATkBggCZ/2H/c/+K/7D/pv/p/kv+TP56/hD/Z/8B/yb+1P2J/gcAvQFxAiACNAHp//D+Sv/oAHEDjgXvAKj6cvkE+jX9ZgE1Aw0A1vsz+qf5yvvC/7YCawK9APD/9/7h/jgBEQTTBEEEyQLLAEQAAgH6Aa4CqwLmARYAqv4u/1EAqQB2AHb/WP6S/p//bADdAAoB3gD1/03/iv9pAOAAYQDQ/wn/tv4e/8//9P8+/7f+av6d/mX/DgC0APYA2QDcALUAhQBAAEsAnQDhAh0ELv6B+fb4Qvkg/TwCBwRyAA38PvmC91z6CwHRBPQDAwJCAI7+xP6kAQkEcwQOBHkDfAJUAp8CvwESARAB2QCGAF8A+P/s/m/+Yf6f/p7/QAArAMr/KQA3Af0BSwKYAdMAjwBfAB8A+//O/0X/sv42/kz+EP+e/8P/bf8f/6X/kgCNASICEwIWAWv/Lv9TAIgBnQPgApj7Gfe0+MH6+f7NAucBCf78+g/6jfoS/uMCmAQlA0sBmv+//VX+6AHjBLoF8wSlAqwAOgCrAI0BQQKrAlkCGwFJAC4A5/9W/8L+Xv5A/6EAGwEuAdwALAC+/7D/NwC9AEwBewGfALz/4f5Q/j/+1P4pABYBtwBi/zr+7P20/lAAxwE7AsUBgABV/kr9lP9+A7YDTgFd/pH4KvdK/B8AVAGSAc3/5PsX+s77ef4NAf0CdAPIAdL/g//j/8YAuwJXBP0DvwIVAi8BqAATAawBsQFwAc0BPwHn/xn/Tf7N/Qb/YwCxAJYAnv8r/qL9G/4y/xoB4AJGAwoCf/+b/Wj9n/5KAFwBiwGtADX/4f02/a39ov9wAS8CxAGcAIz/Pf6Z/dL+YAKEBCkD+f9/+WH2Ovok/gcBtAJsAZ79gfp9+mT82P+QA1QFKQS4AYr/2f1R/t0AxAPoBEcE9gKIAID+SP4K/+sARgPlA7ACrACB/0f/n/98AMAA/f91/8n/tf+g/5T/pf4A/mD+J//f/1UA0v/w/tr+QP/m/7gAGAHHABAAfP+E/0YASgG4AVMB5v8O/nT8tPtY/aUAeQMoBRQDe/vf9hn5Bv2NAj4H7QU+ABX7gvg5+bn9rQOTBmAFkwIe/w/8o/uz/t8CwwUxBi4EGgEj/mX9Bf9fAaIDQgQeA0sBgf8D/pj9zv7GAPMBqwFMAI/+q/0h/mL/jQBxAdsBbwFjAGn/iP76/TT+N/+3ALUBqQGdAB7/KP48/j3/fgDwAFsADP9x/Tf8NvuQ+4b96v9JAuECxv7K+DP4jPu//wMFigf8BC0AgPwU+738IwHhBF8FagPMADT+ivxm/SEAZAKVA+gDVQPfAaYAXAB2AGABbgLAAl4CkAFjAAD/Zv61/jD/Y/9g/xT/vf74/m3/6/99AOcATwELATUAvv+i/0wAoQGuAmcCqgBf/qL8VPyN/an/JgEKAYv/cf3Q+377mPwy/rr/AgFLAf4AXf9Z+2z5wftP/3EDhgZXBe8A9fwI+0v7hv7zAl4FEgUvAwgApfxY+179DAFBBLEFoQTwAV7/Y/6S/zICugO6A58CoQAZ/x7+UP5p/1MAdgAw/0f9X/ze/OP+2AGOAzQDcgFk/43+bf/sAMkBHQIXApMBigCJ/73+4/15/bT9E/5+/hv/Pf+z/l7+V/5h/pr+SP+DAD8B3wBz/6L8IfvJ/aYBVgRVBV4D//5a+676h/yv//ICpQT0A/cBCwCd/kv+8/8nAggDtQIkAoMB8QAHAboB+AGSAQgBXwDE/xr/pf6G/pv+uv6Z/pT+3P5G/5//of+t/zQAFgGpAf0BcwKjAicCTgFBAFH/tv5A/jr+nv4u/3v/OP+c/uv9X/0k/Y/9cf6I/7EAagFPAXwAcP8d/mb9O/8/Al8DhAJEAAv9uPo6+3v9bACCA/EEBASjAQH/H/3o/ML+AQLYBOIF4QTQAqEA2P5a/l3/tQDcAZECJQKuAK/+2vw2/MT8h/0k/r7+gv9yAGIBzwGVAT4BHAHoAJEAYABQAF0AGAHqAccB7gB9/4X94/tt+wP8eP1y/0MBSwIfAkABFQAt//f+b/8DAFcAvgBMAboBAwLUAXj/N/tG+CT4Xfqr/nUDPwY5BigE1QCA/ff76vxr/2gCGgUpBuMEmQLKAFf/U/5s/hD/o/+4AKwBngENAer/WP49/QT98Pzx/Lb9W/93AVwDLQSzA1oC0gBo/03+6f15/tL/5ADtAFUAPf9S/Vv8Mv0h/rD+Sf+M/3v/6v+2AHYBVQIrA7EDZwNyAh8Be//U/ZH8LvyZ+zv6K/pc/Gv/dAInBZEFmAMEAZH+qPwU/E79pP+eAtEFEwjfB1QFIQIL/1X8Qvsw/GP+5ADbAmMDOAILAJ79yfsG+4L78vwT/5sBnQN7BP0DHwLU/0L+vP0p/kX/0AAtAn4C8QGYAE/+3vs/+vj5sfpu/O/+TwEcAzAEeAQHBBAD7AHBAOz/t/+j/2z/6P5Q/n396fsi+hD5JPmf+9wAlwXaB7YHCwWmAJH8rvry+lX9zwF/BpgJOwofCPkDDv8D+8D4pfjD+qb+wwIcBQ4FFgP8/6X8ivpQ+ob7lv1NAPwCygSEBSkF4ANCAqUAKP/H/fn8Hv29/UD+zf7m/iT+fP2u/aX+y/+aAO0AfADD/1z/w/8cAdICiwScBVYFgwNkAIX85/io9nr1l/Xd9877UwGyB/4LtQsoCKcClPzF+ET4XvqS/iAENgmpC9EKlAffAhv+gvp3+P33PPkX/JL/PgJ5A5cDzwItAYr/UP4r/ZH8Mf31/mcB0wNcBWcFOQR5AkgA+P1k/MH7sPtD/Cz9wv3A/RL+M/90AKsBYQKLAoUCbwIwAoQBUwGEAZgBdQGxAHP/+P2e/ND7c/v++i36tvlI+yb/ywNqB/4InwjfBegBb/7Z+6f6Rfvr/WYBKATQBUIGPgUGAz0A9PwL+tX4h/nI+8n+fgFPA9kDPgPYAcf/9v1j/er9Iv/jAH8CTQNyA98CmgGv/479C/xU+4/7k/ze/WT/DQFEAqACNgJZATgA0v5B/g//rACqAm4EdAVwBdQDygDs/F35Fve49Tr1JPYc+fv9rwTNC/gP6g8yDAQG4/7R+Hv1A/Us99f7zQFgB0wLbAxyCtIF6v8T+rz1EvSB9UP5v/1LAi0G/Af6BusDQgDh/MX6ifoZ/Pb+JgK5BLkFtASCAgYAgP2S+9H6+Pr0+9L99v/kASQDLwMGAlEAHP+8/kX/AQFgA6QF2gYyBnADZP94+zL4l/Uh9FH06vYK/NYCuwkQDnUOpwvGBusAbfu19yz26vZX+l3/iQSCCFUKyQlkB8kDX/8M+xL4M/dF+I36fv2vAI0DXgW+BX4EzQHJ/nf8S/tu+8H81f5EAWoDnwS2BLsDwAGb/6L9q/tG+t75n/qL/Jf/6QJnBZMGEAZkBCMCzP/f/aP8Y/xd/Rb/0ADwAYEBKv8e/Mn5pPiG+Vz88/8lA7gFhQcJCD4HfAXVApD/8vxO+5j6HfvB/FD/ZQI6BR4HfwfcBccCUP/d+xn5JPhF+dn7CP8YAjwE+QQ5BEUC8/8Z/v/8/PwO/of/8ADyAWwCDQK7APL+Nf0S/NT7i/zJ/Tv/AAHKAhAEoQRVBC8DZwF4/8j9VPzA+2T8kv1A/qH9Hvwp+3X7Uv17AHwDSgU4Bn8GvQUrBAQCS//2/NH7vftp/MT9zP8TAikEkwXHBbQE4gKrAFz+dfyD+5P7Zvz3/bj/EQEOAo8CeALzAScBPAAt/3r+Y/68/jD/gP+h/0j/9/7x/g7/Ov91/5//2P9mAD4BJgLfAm0DegPNAqcBcwBU/1j+ff1u/B77M/o3+hX7/PzS/2sCNAR6BQUGogWCBMwCcwD1/Tj8ufsq/Ev92P5WAK0B8gLZA+4DPQMmAt0Amf+g/uH9Of3Q/Ab95v1m/1YBGQMWBBwETAPEAc//5/2Y/AP8Fvzi/Dj+0/9XAUwCigISAgsBoP8U/t/8Qvxy/J/9jP/WAfwDUgWkBfIEOgO+AAX+Qvsf+SD4NviU+Tb8ev+BAtcETAamBioGDQVLAzcBTf/N/dD8Uvxo/PH80f3r/hQAEgHaAaECOgN1Ax8DNQLgAFz/6f3L/CT8L/z2/DT+pf8fAWsCTQOuA2ADaQIMAXf/9P23/A38IvzQ/AH+c/+lAGQBoQFzARQBnAAwAAwAGgBRAKIABAF7AXYBuwB2//b9Av3e/FD9Hf4R/wEA0gCRARACOQIhAsEBRAHHACUAe/8C/7/+1f40/67/CQBVAJ0AtQCuAJoAfgBRABoA0v+M/2r/Xv+C/8L/8v8YADgAPAAyABwA9P/a/8z/sP+C/0z/Kv83/3v/0f8CAPf/uP9t/zv/H/8t/2r/0v9IAKgA6gAMAfkAywCVAE4A+P+l/1n/Hf8O/yb/Zv/C/xoAbQCtAM4A0gC+AJAAVQAWAOL/yf/I/9r/4//Z/8P/nv+K/4//ov/G//H/IgBVAG8AdABgADgAEgDs/8j/rP+i/7P/zv/x/xUANwBUAF8AXgBAAA8A8P/g/9L/z//D/7H/tv/L/9P/1v/a/+P/AwA8AH8AswDGALMAgwA7AOj/lf9c/zn/M/9M/2//nf/c/ykAcQClALQAnQBjABwA2P+l/5D/m//C//j/LABDAE4ATQA9AB0A8v/F/5f/e/9//6D/zf8FAD0AbgCAAHsAYAA4ABkABgD5/+n/0P+w/43/gf+K/5//w//3/ysAUQBjAF0ARAAjAAEA1/+v/5b/l/+3/+r/IQBKAHQAfgBuAEgAFwDp/8H/sf+k/6j/xP/j/w4APwBfAG8AcwBlAEUADADS/6j/mv+1/+j/FwA6AEgAPQAmABEAAQD2//D/8f/9/w8AIwA0ADUAIgAJAPP/7P/6/wkAEgASAAYA9//u//H/8//4/wQADQALAAQA/P/+/wMABgAKABAACgAAAPn/9P/0//b/AAAOABQAGAAaABQADgAGAPP/4//Y/9f/4v/x/woAIgA3ADwAMwAiAA4AAQD+/wMAAgD3/+n/7v/5/wsAJgA5ADsALgAgABYADAAJAAcACwAVABsAEQADAPb/5v/e/9j/3//u//n/BAALABAAEgAWABwAGAAKAPf/6f/t//z/CgAbACMAIAAQAP7/6//f/97/4f/o//X/AwAMABEADgAFAP3/9//x//L/9f/x//P//v8NABsAHwAeABgACwD+//T/8P/v//b/BgAbACsALgAoACYAKAAsACoAJAAaAAsA9v/o/+L/6f/3/wYAAQDu/9r/y//I/97/AAAaADIANAAlAA4A+f/5/wAABAAOABEACwABAP3/AwANABUAFgAMAP7/+v/3//v/CwANAP//7P/i/+P/6/8BACIAOwBLAEYANAAlABkAEAAHAPz/7f/e/9b/1v/f//D/BQAYACQAKwAwAC4AKwAoAB0AHAAZABMACAD2/+P/2//k/+7/+P8BAAIACAARAB8AKgApACUAHQAUAA4ABgD4//D/9P/8/w4AHgAkABsABAD0//L/AAAUACcALAAoABoAAwDy/+b/4v/l//D///8NABYAIQAsADQANgA0AC4AIwAZABAACQACAPv/9f/t/+L/0//O/9f/8P8PACIAKwApAB8AGgAaAB8AIwAbAAkA6//T/8b/x//Y/+3/BgAeACoALQAmABMAAgDx/+v/7v/2/wQAEwAjAC4AOAA/AEgATQBDADMAHAAIAPb/7f/s/+r/6//q/+f/5//r//f/CQAeADIAOwBCADwALQAcAA0AAwACAAMABAAIAAgAAgD+/wAAAwAHAAcAAwAFABMALABBAE4AUABDACoAHAAaABwAHAAeABcABAD0/+z/5v/u//7/EAAlADEAMQAkABQAAADx/+//9v8IABgAJQA0ADQAMgAqACIAGgAPAAoADwAWAB4AGAAHAPr/7v/o/+v/+v8TAC0AQQBJAEMAMQAgABsAHgAoADMAOQAvABwABwDz/+r/6//z//7/DgAgACoALAApACsAMwA7AEAANwAsACEAFAALAAMAAQD9/wAACgAMABEAFgAZABgAFgAaAAkABQD5/+X/5//h/+r/AQAOABgAKwA8ADwAOwAvACcAIgAaABAA/v/q/9z/3//o//L//v/6////BAABAAYADgAUABoAIQAwADIAOgA+ADgAMQAgABEA+f/o/+j/5//v/wUAEgAUAB8AHQAmAD0ARABMAEwANQAZAAIA8v/2//b/CgAaABwAHwAOAAQA+/8GAAQA+f/7//n/+v8AAAMA/v/6//X//P8GABUAHgAdACEAHAAeACEAIwAgAAcA9f/s/+X/6v8MABwAJwAqABwAFwAVABkAIAAlACYAIgAhACUAHQAaABMACgACAPX/8f/g/93/3v/s/wsAKwBPAF0AXQBMADgAKQAXABQA/P/x/+3/6f/1/wIAEQAWABoAFgABAPf/9f/s/+3/8//w/+j/7//j/9//4//i//T//f8JABEAEwAYABAAFgAUABoADgDr/8j/Yv/d/xoADACTAIEAbwBPADsALQAlADgAPwA6ADIALAAbAP7/7P/j/8//zf/J/8j/0P/r/wcAFgAhACwALgA6AEAAOgA4ACMAGAAKAAYAAwDw/+v/6P/b/+z/AQAfAJAABQAoAAkA0P/5/+H/8P/w/wwA8v/O/8T/u//G/9n/CwAiADwAVABjAGgAPgA9AC4AGwD8/9//1//L/7//xf/o//r/IwAtAD4AWABVAG8AVgA7ACkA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DwArACIAAwAaABsA/f/y/wIA6f/T/+T////Z//L/EwDu//j/HAADAOn/HwAEAAIAAwAJAA4A7/8QAAwABgAnAAMAHgAZAAYAEwAeAB4A+P8eACEABAAeAP7//P/p//r/5f/Y/wkA8v/8//v////y/xEAAgAQAOf/0/8vABYAtP8sAHUAxv/f/0oAAADV/xoARQDn/ycATQANAAwAHgAVAAgAEwACAPX/+v/n//T/5P/c/+T/8P/5//T/BAAAAO//AgAKAP7/8v/+/woA9/8IAA0A8/8KABIA8/8GAAUABAAQABMAIAAVACUAJQAOAAsACgD3/+f//P/1/+b/8v/w/+7/7f/w//j/+P/3/wQACwAGAAIAAQD6//r/AwD///f//P8AAAAACwASAA8ADgAQACMAEQARAA0ACAADAAYA/f8CAAIA7f/4//H/6P/p//f/5v/0/wAA7f8KAAgABgANAAcA///4//b/AQD9//r/BgAEAAwADAANABAAAgAPAAcACwAKAPn/CQAIAPb/BwAQAP3/AAABAP3/8f/x//z/6//5//n/+P8EAAIABAAOAAIAAQAJAP//BwD9/wAA+v/9//3/+/8CAAoABQAIAA0ADAALAAMACwAEAAUABgAKAP3//v8DAPb/7//r/+r/7P/v/+n/+v/8//f/BAAGAAMAAgACAPL/AgDy/+7/8f/1//L/8P8BAP//AwAOABEABQAHAAEACQD8/wYAAAD5/wMA/f/1//b/7v/t/+P/6P/v/+z/8v/4/wcABwAKAAkABAAAAAIA+v/x//T/9v/1//7/BgD+/xEACwAKAAUABwAAAAEACQD7//7/CgD+/wIAAAD8//r/8//u//r/6f/r//j/7P/4/wIAAgD//wcACQD5/////f/7//n/9f/9////+v8AAAIA//8BAAkA8/8MAAUA/f8GAAYAAAD+/wQA/f/2//P/+//w/+//7//t//H/9//0////BgD8/wgA/v8JAP////8JAPv//P8CAPb//v8FAPn/AQAGAP//DwAHAAkABAAIAAQAAAABAPr/+//4//n/+P/1/+3/8v/5//P/+v/+/wUA/f8EAAoA/f8HAAQA+////wQA+f/2/wAA+/8GAP7/AQAPAAoADQASAA8ABgAGAAgABQAAAPr/+v/4//r/+f/7//n/+//5//3/BAADAAQADgAHAP3/CwD9/wgA/f8AAAkAAAD//wYACwD8/wMABAD9/w4AAQADAA4AAQAEAAgABgACAP3/AQD7//z/BQD7//r//v8DAPb//v/+//n/BQABAP7/AgAAAAYAAgD9/wMABwD5//7/DAD8/wYABgAEAAYA/f8JAA4A9/8MAAcABQAEAAMABQD+/wYAAAD2////AQD8//b/AAD///z/AwAGAAwAAgABAAcA/v8CAP///P/8/wcAAgACAAkAAAAAAAQA//8DAAAA//8KAAAAAAALAA0A9/8IAPr/+P/4//3////7/wYA+f8IAAYA+v8LAPz//P/7//f/BwD2/wEABAD//wcACAAKAAQACwAIAAQA///4/wgA/f8BAAMA/v8EAAgA/v8FAAQA9/8AAP//9/8CAPn/AAAEAPz/AAD+/wAA9P8FAPX//f////z/CgD//wkA//8IAAQAAgD///r//v8AAP3/AQALAPr///8GAPb/BQABAP7/+P/+/wYA9P8BAPr/9P////v/+/8DAP3/CAD+/wIABQD8/wMAAQAHAAYABQD+/wMACgACAAEAAAD8//n/AQACAP3/BAAKAPn/AwD+//n/+//3//3/8f/8//X/AQADAP7//f8LAPj//P8DAAIA/////wQA+/8KAAUA+f8IAAQABQAHAP///P8JAPL//v8DAAEA+/8GAAgA+v/2/wIA9v/z//7/9v8EAAEABgAFAAIABwD1/wIA+P/5//z/9f8RAPb/DQAEAAAADAD8/w4ABADw/xUA9v/3/wgA7v8NAPP/BgAAAPb/BgD5/wIAAgD2//v/CAD3//7/AQDy/wIA+P/7/wEA9v/9//n//v8HAAIABQD+////DAD9/wIA+P/7/wgA+v/5//3/9//8//X/9/8EAPb//P8IAPD/+P8DAPX/8//4//7/9f8BAPX/AwD6//7/AwD9/wIA9/8HAPv/AQADAPf/DgD4//v/BwD7//7/BgD3//7/AQD2/wEA9v/4//j/9//8//7/+//7//r/+P/6//j//v/5//r/BgD5/wQAAQD//wIA/v8CAAAA/v8JAPf/BQAAAP3/BAAHAAQA+P8HAAMA9/8FAPX//v/6//z//f/5/wEA8f/+//v//////wYA/f/7/wIAAgD2//r/AAD4//v///8NAPz/BAAEAAMA/v8GAP3/AgABAAkACAD8////CAD1/wAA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DQAPAAgABwASABkAGwAgABUAHAAiACMAIwAXABkAIAAgABIACAAUAAoABwAHAPr/+//8//z/+P/q//7/+//6/wIA/v/7/wIA/P/7/wcAAAAAAAAAAwAHAAoA///5/wkABQAIAAEA+v8IAAEABgD8/wUABgD9/wMAAAAEAAEA///+/wYACgAEAAIA/f/+/wUA/v8GAPr/AQABAAcABwD8/wkA/v8KAAIA+/8GAAUABgAFAPr//P8EAAQAAgD4//z//v8JAAUA/f/3//z//v8AAPv////9//b//v/+/wIA8//6/wAA/f8AAPz//P/+//7/AgD+//v/BQACAAEAAwABAAsAAwAFAAMA/v8GAAUABwADAAQAAgAHAAkABwAFAAQABgAJAA0ABQAFAAsACAASAAgABwALAAsADAAJAAwACAAHAAcADwAJAAwACQAKAA8ADQAPAAkAEwAQABEADwAOABIADAASAA8ADwARAA0AEQAJAA0ACwANAA8ABwAMAA0ACQARAAwADQAHAAwADwAGAA4ACwAKAAwADQAIAAwABgAOAAwACAAIAAcACQAIAAwABwAGAAwACwAJAAUACgAHAAsACQAFAAkACAAIAAoABwAFAAgABwAHAAgAAwAFAAcAAwAGAAQABAAEAAAAAgAFAAMABAD//wcAAQADAAQA//8IAAUAAAAEAAEAAAAGAP3//v8AAAAAAQD7//7/AAD9//v/AgD6//z/AAABAP///v/9/wMA///9/wQAAAAAAAcAAQD+/wIABAAEAAAA///8////AQAAAP7//v/8/wQA///+////AQACAAAA/v8BAAMA//8CAAIAAQAAAAUAAQAFAAAABQAGAAAABAAHAAIAAQAFAAMABgAEAAAAAwADAAUAAAACAAcAAAAEAAMAAQADAAIABQABAAAABQAGAAcABQAEAAoABgAFAAsABgAJAAoABwALAAQACQALAAQACwAJAAcADQALAAoACQAOAAkACwAOAA0ACwAKAAoADAAMAAgACgAHAA0ADAANAAwACQAQAA8ADAAOAA0ADgAPABAAEAANAAoADQAQAAsADAAOAAsAEQAMAA4ACwAOAAwADgANAAsACgAPAA8ACwANAAkAEQAJAA4ADAAKABAADgAOAA0ADQAPAA0ADwAPAA0ADgANABAADAAOAA0ADAAMAA8ADQAMAAwADAAOAAwADwAIAA4ACwALAAoACQAKAAoACwAHAAkACgAKAAoACgALAAsACgAHAAwACgAJAAsABgAJAAkACgAFAAgABgAEAAgABwAIAAYABAAJAAYABQAFAAQABQAGAAUAAQAHAAQABAAFAAMABQAEAAcABAABAAUABAADAAUA//8DAAQAAQD//wMABAD//wIA//8AAP//AQABAAAAAAABAAAAAQAEAP7/AQD+//7/AwD//wAA/f8BAAEAAQACAP3/AwACAAIAAQABAP//AgABAAAAAQD//wIA/////wEA/f8DAAEA//8BAAMAAQD//wMAAAAEAAEAAQAEAAMABAACAAUAAgACAAQABAAEAAMAAgAFAAQABQAGAAMACQADAAUABgAFAAcABwAGAAUABwAFAAgABAAIAAYABwAHAAUACgAGAAUABwAEAAkABwAGAAkABwAIAAkACQAFAAkABgAIAAoACgAHAAgACQALAAcABwAJAAgACgAJAAcACQAGAAsACAAHAAsACgAIAAgACgAHAAsACQAJAAkACAANAAoABgALAAgADAAHAAgACgAHAAwACAAKAAcACgAJAAcACgAIAAcABgAHAAoABgAFAAcABQAJAAcABQAGAAcACAAFAAcABQAEAAgABAAFAAMABAAGAAIABAACAAYAAQAGAAMAAgAEAAQABAACAAUAAgAFAAMAAQAFAAIAAgACAAEABgABAAQAAwACAAUABAAEAAIABQAEAAQAAwACAAMAAwAFAAEAAgACAAQAAgACAAQAAgACAAMAAwAFAAQAAgAFAAMABQAEAAQAAwAEAAYABQAEAAIABgAFAAUABAACAAcABQAEAAQAAgAGAAQAAwAEAAIAAwAFAAMABAADAAQAAgAEAAQAAwAFAAIABAAEAAYAAgAFAAMABQAEAAMABgADAAUABQAGAAUABQAEAAUABgAEAAQAAwAFAAMABAAEAAMABgAGAAQABAAEAAUABAAEAAUAAwAGAAQABgAEAAUABQAGAAQAAwAFAAYABgAFAAYAAwAGAAYABQAFAAUABQAGAAQABQAGAAQABAAFAAUABAAGAAUABQAEAAcABQAEAAcABQAHAAcABgAGAAgACAAIAAgABwAHAAgABgALAAgACQAIAAgACQAKAAgACQAJAAwACgAKAAsACwAMAAsADAAMAAoADQANAA0ADAAOAA4AEAANAA4ADwAPAA4ADgAQAA8ADwAPAA8ADgAPAA8AEAAPAA4AEgAQABEADwAQABAAEAAQAA8AEAAPAA4AEAAPAA8ADwAOAA4ADwAPAA4ADwANABAADgAOAA0ADwAOAA0ADQANAA4ADAAMAAsACwANAAsADAAJAAkACwAJAAgACgAHAAgACgAGAAkABwAIAAYABwAHAAQABQAEAAYABQAEAAMABAADAAMAAwACAAIAAQACAAIAAQAAAAIA//8AAAAA///+//3//v/+//3//v/9//z//v/8//z/+//9//z/+//7//v/+v/9//v/+//6//v//P/7//z/+f/7//3//P/8//v/+//9//z//P/9//z/+//9//z//P/9//z//v/9/////v/+//7//v8AAP7/AAD+/wAAAAAAAP///v8BAAAAAgAAAAEAAwABAAMABAAEAAQABQADAAcABQAFAAcABQAHAAcACAAHAAgACAAIAAkACQAKAAkACgALAAoACwAKAAwACwAMAAwACwAOAA4ADgANAA4ADwAOABAADgAPABAAEAAQABAADgAQABEAEAAPABEAEQARABEAEAARABAAEQARABAADwARABEAEQASAA8AEAAQABAAEQAPABAADwAQABAADwAPAA8ADwAPAA8ADgAPAA0ADgANAAwADAAMAAwACwALAAwACgAMAAsACgALAAsACgAJAAoACAAJAAgACAAJAAcACAAHAAcABwAGAAcABgAGAAYABAAGAAUABAAEAAQABQADAAQAAwADAAMAAgADAAEAAwACAAEAAQABAAEAAQAAAAAAAQAAAAAAAAD+/wEA//8AAP7//////wAA///+/////v/////////+//7//v/+/////f///////v////7//v/+///////+////AAD/////AAD+/wAA//8AAAAAAAABAAEAAAACAAEAAwABAAEAAwACAAQAAgAEAAMABAAEAAMABQAEAAQABAAFAAYABAAFAAUABQAHAAYABgAHAAcABwAHAAgABwAHAAkACAAJAAgACQAKAAgACQAJAAoACgAMAAoACwAKAAsACwALAAwACwAMAAwACwANAAwADAANAA0ADgANAA0ADgANAA4ADgAPAA4ADwAPAA8ADwAOAA8ADwAPAA8ADwAPABAADwAQABEADwAQAA8ADwAQAA8AEAARAA8AEAAQABAADwAPABAADwAPAA4ADwAPAA8ADwAOAA8ADgAOAA4ADQAOAA0ADQAOAAwADQAMAAwADQAMAAwACwALAAsACgAMAAoACwAKAAoACgALAAoACgAJAAkACgAIAAkACAAIAAkACQAIAAgACQAHAAgABgAHAAYABgAHAAYABgAGAAYABgAFAAYABQAFAAUABAAEAAMABAADAAQAAwAEAAMAAgADAAIAAwACAAMAAgACAAIAAQACAAEAAQACAAAAAQABAAEAAAAAAAAAAAABAAEAAAD//wEAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAABAAAAAQAAAAAAAAABAAAAAQABAAEAAQABAAEAAQACAAEAAgACAAIAAgACAAIAAgADAAIAAwADAAMABAADAAQAAwAEAAQABAAEAAUABAAFAAUABAAFAAUABgAFAAYABgAGAAYABgAHAAYABwAHAAYABwAGAAcABwAHAAcABwAIAAcACAAIAAgACAAIAAgACAAJAAgACQAIAAkACQAIAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAoACQAJAAkACQAKAAkACQAJAAkACQAJAAkACgAJAAkACQAJAAkACQAJAAkACQAJAAoACQAJAAoACQAKAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACAAJAAkACQAJAAkACQAJAAkACAAJAAkACAAJAAkACQAJAAkACQAJAAkACAAJAAkACAAJAAgACAAIAAgACQAJAAkACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAJAAgACAAIAAgACAAIAAgACAAIAAgACQAIAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAKAAkACQAJAAkACQAKAAoACQAKAAkACgAJAAoACgAJAAoACQAJAAkACQAJAAoACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAgACQAJAAgACQAJAAgACAAJAAkACAAIAAgACAAIAAgACAAJAAgACQAIAAgACAAIAAgABwAHAAgABwAIAAcABwAIAAgACAAHAAcABwAHAAcABwAHAAcABwAHAAcABwAGAAcABgAHAAcABgAGAAYABgAHAAYABgAGAAYABgAGAAYABgAGAAUABgAGAAYABQAFAAYABgAGAAUABgAFAAUABgAFAAYABQAFAAUABQAGAAYABgAFAAYABQAGAAYABgAFAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABwAGAAYABgAGAAcABgAHAAYABgAHAAYABgAHAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAEAAQABAAEAAQABQAFAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAUABAAEAAUABAAEAAQABQAEAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAYABQAFAAUABQAGAAUABgAGAAYABgAFAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAgABwAHAAcABwAHAAcACAAHAAcABwAIAAgABwAIAAcABwAIAAgACAAIAAgABwAIAAgACAAIAAgACAAHAAgACAAHAAgABwAIAAcACAAHAAgACAAHAAcABwAHAAgABwAIAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABgAHAAYABwAHAAYABwAGAAcABwAHAAYABgAGAAYABgAHAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAHAAYABgAGAAYABgAGAAYABwAGAAYABwAGAAYABgAGAAYABwAGAAYABgAGAAcABwAGAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAIAAcACAAIAAgACAAIAAgACAAIAAkACAAJAAgACQAIAAkACAAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAoACQAKAAoACQAKAAkACQAJAAkACQAKAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAgACAAJAAgACAAJAAgACAAIAAgACAAJAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgABwAHAAcABwAHAAcABwAHAAYABgAHAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAUABgAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABAAFAAQABQAFAAUABAAFAAUABAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAGAAUABgAFAAUABgAFAAYABQAFAAUABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABwAGAAcABgAHAAcABgAHAAYABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAIAAgABwAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgABwAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgABwAIAAcACAAHAAcABwAHAAcABwAHAAcABwAHAAcABwAGAAcABgAHAAYABwAGAAcABgAHAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAHAAcABwAGAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAgABwAIAAcABwAHAAcABwAHAAcABwAIAAcACAAIAAgACAAIAAgACAAHAAgABwAIAAcACAAHAAgABwAIAAcACAAHAAgABwAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgABwAIAAcACAAHAAgABwAIAAcACAAHAAgABwAIAAcABwAIAAcABwAIAAcABwAIAAcABwAIAAcABwAHAAcABwAIAAgACAAIAAgABwAIAAgACAAIAAgABwAIAAgACAAIAAgACAAIAAgABwAIAAgABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABgAHAAYABwAGAAcABgAHAAcABwAHAAcABgAHAAYABwAHAAYABwAGAAcABgAHAAcABgAHAAcABwAHAAcABgAHAAYABwAGAAcABgAHAAcABwAIAAcABwAIAAgABwAIAAcABwAIAAcACAAHAAgABwAIAAcACAAHAAgABwAIAAcABwAHAAcACAAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAgABwAIAAgACAAIAAgACAAIAAgABwAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgABwAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgABwAIAAgABwAIAAgACAAIAAgABwAIAAgACAAIAAcABwAIAAgABwAIAAgACAAIAAgABwAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAHAAgABwAHAAgABwAIAAgABwAIAAcACAAHAAgABwAIAAcACAAHAAgABwAIAAcACAAIAAgACAAIAAgACAAHAAgABwAIAAcACAAHAAgABwAIAAcACAAHAAgABwAHAAgABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAIAAgACAAIAAgABwAHAAgABwAHAAcABwAHAAcABwAHAAgABwAIAAcACAAHAAgABwAIAAcACAAHAAcACAAHAAgABwAIAAcACAAHAAgABwAHAAgABwAIAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABgAHAAcABwAHAAcABgAHAAcABgAGAAYABgAHAAYABgAGAAcABgAHAAYABgAHAAYABwAGAAcABgAHAAYABgAHAAYABwAGAAcABgAHAAYABwAGAAcABgAHAAYABgAGAAYABgAGAAcABgAHAAYABgAHAAYABwAHAAYABgAGAAcABgAHAAYABwAGAAYABwAGAAcABgAHAAYABgAHAAYABwAGAAcABgAHAAYABwAGAAYABwAGAAcABgAHAAYABwAGAAcABgAHAAYABgAHAAYABgAGAAUABgAFAAYABQAGAAYABgAHAAcABgAGAAcABgAGAAYABQAGAAYABgAGAAcABgAHAAYABwAGAAcABgAHAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABAAFAAQABQAEAAUABAAFAAQABQAEAAUABAAFAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAUABAAFAAQABQAEAAUABAAFAAQABQAEAAUABAAFAAQABAAEAAQABAAEAAUABAAFAAQABAAEAAQABAAEAAQABAAEAAMABAADAAQAAwAEAAMABAADAAQAAwADAAQAAwAEAAMABAADAAQAAwAEAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAgADAAIAAgACAAIAAgACAAMAAwADAAMAAwADAAMAAwADAAIAAgADAAIAAgADAAIAAwACAAMAAwADAAIAAwADAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgABAAEAAgABAAIAAQACAAEAAgACAAIAAgACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIAAQABAAIAAQACAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAIA");var np={kalimba:{attack:.003,partials:[[1,1,1.5],[2,.07,.5],[5.4,.07,.13]],knock:.05},koto:{attack:.002,partials:[[1,1,1.6],[2,.42,1.1],[3,.26,.75],[4,.11,.5],[5,.08,.35],[6,.04,.25]],knock:.03},vibes:{attack:.005,partials:[[1,1,2.1],[4,.12,.6],[10,.012,.15]],tremble:[4.6,.14]},marimba:{attack:.003,partials:[[1,1,.85],[3.93,.17,.15],[9.24,.03,.05]],knock:.09},guitar:{attack:.004,partials:[[1,1,1.9],[2,.36,1.2],[3,.15,.8],[4,.07,.5],[5,.03,.3]],knock:.03},musicbox:{attack:.002,partials:[[1,1,2],[2.01,.06,.8],[3.98,.12,.5],[6.3,.03,.2]],knock:.02},glass:{attack:.022,partials:[[1,1,2.5],[1.004,.6,2.5],[2.003,.16,1.4],[3.01,.05,.8]]}},ip=i=>440*2**((i-69)/12);function Tc(i){return()=>(i=i*16807%2147483647)/10737418235e-1-1}function Yh(i,e,t){let{attack:n,partials:s,knock:r=0,tremble:o}=np[i],a=ip(e),c=(440/a)**.35,l=new Float32Array(Math.ceil(t*s[0][2]*c));for(let[_,m,p]of s){let w=a*_;if(w>9e3)continue;let M=2*Math.PI*w/t,v=10**(-3/(p*c*t)),R=Math.cos(M)*v,S=Math.sin(M)*v,A=Math.min(l.length,p*c*t),L=m*(1-w/12e3),b=0;for(let y=0;y<A;y++){l[y]+=b;let C=L*R-b*S;b=L*S+b*R,L=C}}let h=Tc(e*97+7),u=n*t,f=0;for(let _=0;_<t*.012;_++)f+=(h()-f)*.22,l[_]+=f*r*6*Math.exp(-_/(t*.0022));let d=0;for(let _=0;_<l.length;_++)_<u&&(l[_]*=.5-.5*Math.cos(Math.PI*_/u)),o&&(l[_]*=1-o[1]*(.5-.5*Math.cos(2*Math.PI*o[0]*_/t))),d=Math.max(d,Math.abs(l[_]));let g=t*.03;for(let _=0;_<l.length;_++)l[_]*=.5/d*Math.min(1,(l.length-_)/g);return l}function Zh(i){let t=new Float32Array(Math.round(i*2.3)),n=Tc(4711),s=0;for(;s<2.3-.05;){let o=s>.95,a=o?25:28,c=o?(s-.95)/(2.3-.95):s/.95,l=Math.sin(Math.PI*c)**.7*(o?1:.55),h=Math.floor(s*i);for(let[u,f,d]of[[70,.5,.05],[165,.75,.036],[350,1,.028],[620,.85,.02],[990,.5,.013],[1550,.24,.008]]){let g=2*Math.PI*u*(1+n()*.05)/i,_=f*l*(1+n()*.22);for(let m=0;m<d*i&&h+m<t.length;m++){let p=1-m/(d*i);t[h+m]+=Math.sin(g*m)*_*p*p*Math.min(1,m/(i*.0025))}}s+=(1+n()*.05)/a}let r=0;for(let o of t)r=Math.max(r,Math.abs(o));for(let o=0;o<t.length;o++)t[o]*=.5/r;return t}function eo(i,e=1.9){return[11,29].map(t=>{let n=new Float32Array(Math.round(i*e)),s=Tc(t*7919),r=0,o=0,a=0;for(let c=0;c<n.length;c++){if(c%48===0){let l=c/n.length;o=.5-.42*l,a=(1-l)**2.6*Math.min(1,c/(i*.012))}r+=(s()-r)*o,n[c]=r*a}return n})}var Jh=[{voice:"kalimba",bpm:80,every:64,roots:[2]},{voice:"koto",bpm:80,every:64,roots:[0]},{voice:"vibes",bpm:90,every:4,roots:[9,7]},{voice:"marimba",bpm:90,every:72,roots:[3]},{voice:"guitar",bpm:80,every:64,roots:[7]},{voice:"musicbox",bpm:70,every:4,roots:[0,7,5,7]},{voice:"glass",bpm:70,every:8,roots:[5,10]}],sp=[[0,1,2,4,3,2,1,2,0,1,3,4,5,4,2,1],[4,3,2,0,1,2,3,2,4,5,3,2,1,0,-1,0],[0,2,1,3,2,4,3,1,2,0,1,-1,0,1,2,1],[0,2,0,3,2,1,3,4,2,4,3,1,2,0,-1,1],[1,2,3,1,0,2,4,3,5,4,3,2,3,1,0,-1],[5,4,2,3,4,2,1,0,2,3,5,6,5,3,2,1],[0,1,3,5,4,3,1,2,4,6,5,3,2,4,1,0]],rp=[0,2,4,7,9],op=62,ap=91,$h=74,to=i=>Jh[i-5].voice;function zs(i,e=0){let{bpm:t,every:n,roots:s}=Jh[i-5],r=s[Math.floor((e*t/60+.12)/n)%s.length],o=[];for(let a=op;a<=ap;a++)rp.includes((a-r+120)%12)&&o.push(a);return o}function Zi(i,e){return i.reduce((t,n,s)=>Math.abs(n-e)<Math.abs(i[t]-e)?s:t,0)}function Kh(){let i=0,e=$h,t=1;return{tap(n,s,r=0){let o=sp[n-5][i++%16],a=Math.max(0,Math.min(s.length-1,Zi(s,$h)+o+r));return s[a]===e&&(a+=a?-1:1),e=s[a]},slide(n,s){let r=Zi(n,e)+s*t;return(r<0||r>=n.length)&&(t=-t,r+=2*s*t),e=n[r]},rest(){i=0,t=1}}}var Et=24e3,Qh=3,jh=[29,23,31,19,26],Ac=globalThis.OfflineAudioContext,Lt=(i,e)=>i+Math.random()*(e-i);function cp(i,e,t){let n=i.createBuffer(1,Et*e,Et);return t(n.getChannelData(0)),n}var lp=i=>{for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1};function eu(i){for(let e=0;e<i.length;e+=Et*Lt(.02,.32)|0){let t=Math.random()**4*.9+.05,n=Et*Lt(.0015,.008),s=0;for(let r=0;r<n*4&&e+r<i.length;r++){let o=Math.random()*2-1;i[e+r]+=(o-s)*.5*t*Math.exp(-r/n),s=o}}}function tu(i){for(let e=.2;e<i.length/Et-.2;e+=Lt(.55,.95)){let t=Lt(.5,1);for(let n=0;n<3;n++){let s=(e+n*.034)*Et|0,r=Et*.019|0;for(let o=0;o<r;o++)i[s+o]=Math.sin(o*2*Math.PI*4150/Et)*Math.sin(Math.PI*o/r)*t}}}var hp=["bandpass",430,.5,.34,170,13,.5],up=[{level:.87,beds:[hp,["bandpass",2700,.6,.03,500,11,.7]],calls:[["bird",4,11]]},{level:1.32,beds:[["bandpass",430,.5,.2,150,15,.5],["bandpass",760,2.6,.17,190,.83,.2],["bandpass",1550,3,.07,330,.57,.2]],calls:[["chime",7,17]]},{level:.56,beds:[["lowpass",560,.5,.62,330,9.1,.8],["lowpass",900,.5,.22,420,13.7,.8],["highpass",2600,.5,.022,600,9.1,.9]],calls:[]},{level:1.25,beds:[["bandpass",3300,.3,.075,0,19,.25],["lowpass",380,.5,.3,90,17,.3]],calls:[["drip",.35,1.7]]},{level:1.33,beds:[["bandpass",3300,.5,.075,900,7.3,.85],["bandpass",1800,.6,.075,500,11.9,.8],["lowpass",300,.5,.28,80,16,.5]],calls:[["bird",12,26]]},{level:.98,beds:[["lowpass",150,.6,.9,40,1.9,.25],["bandpass",260,1.8,.3,80,15,.6]],loops:[[eu,7,.5],[eu,5,.32]],calls:[]},{level:1.07,beds:[["lowpass",420,.5,.42,190,11.3,.75]],loops:[[tu,5,.05],[tu,7,.028]],calls:[["owl",19,43]]}],fp=i=>[-.45,.45,0][i%3];function nu(i,e,t,n,...s){let r=i.createStereoPanner();r.pan.value=n,e.connect(t).connect(r);for(let o of s)r.connect(o)}async function dp([i,e,t,n,s,r,o],a){let c=new Ac(1,(a+Qh)*Et,Et),l=c.createBufferSource(),h=c.createBiquadFilter(),u=c.createGain(),f=c.createOscillator(),d=c.createGain(),g=c.createGain();l.buffer=cp(c,7,lp),l.loop=!0,h.type=i,h.frequency.value=e,h.Q.value=t,u.gain.value=n*(1-o/2),f.frequency.value=1/r,d.gain.value=s,g.gain.value=n*o/2,f.connect(d).connect(h.frequency),f.connect(g).connect(u.gain),l.connect(h).connect(u).connect(c.destination),l.start(),f.start();let _=(await c.startRendering()).getChannelData(0),m=_.slice(0,a*Et),p=Qh*Et;for(let w=0;w<p;w++)m[w]=_[w]*Math.sqrt(w/p)+_[a*Et+w]*Math.sqrt(1-w/p);return m}var Ec=9,no=4;async function pp(i,e,t){let n=new Ac(2,Ec*no*Et,Et),s=n.createConvolver(),r=n.createGain(),o=eo(Et),a=n.createBuffer(2,o[0].length,Et);o.forEach((h,u)=>a.copyToChannel(h,u)),s.buffer=a,r.gain.value=t,r.connect(n.destination),s.connect(n.destination);function c(h,u,f,d,g,_){let m=n.createOscillator(),p=n.createGain(),w=n.createGain();m.frequency.setValueAtTime(u,h),m.frequency.exponentialRampToValueAtTime(f,h+d),p.gain.setValueAtTime(0,h),p.gain.linearRampToValueAtTime(g,h+d*.3),p.gain.linearRampToValueAtTime(0,h+d),w.gain.value=.9,w.connect(s),nu(n,m,p,_,r,w),m.start(h),m.stop(h+d+.02)}let l={bird(h){let u=Lt(2100,3100),f=Lt(-.8,.8),d=2+Math.random()*3|0;for(let g=0;g<d;g++)c(h+g*Lt(.13,.19),u*Lt(.95,1.2),u*Lt(.8,1.25),Lt(.06,.11),.022,f)},drip(h){let u=Lt(650,1500);c(h,u,u*1.35,.05,Lt(.012,.04),Lt(-.7,.7))},chime(h){let u=zs(e).filter(d=>d>78),f=Lt(-.6,.6);for(let d=0;d<3;d++){let g=440*2**((u[Math.random()*u.length|0]-69)/12);c(h+d*Lt(.16,.4),g,g,1.6,.016,f)}},owl(h){let u=Lt(-.7,.7);c(h,392,370,.24,.045,u),c(h+.42,392,349,.5,.05,u)}};for(let h=0;h<Ec;h++)l[i](h*no+.02);return n.startRendering()}async function mp(i){let{level:e,beds:t,loops:n=[],calls:s}=up[i-5];return{level:e,beds:await Promise.all([...t.map((r,o)=>dp(r,jh[o])),...n.map(([r,,o],a)=>{let c=new Float32Array(jh[t.length+a]*Et);return r(c),c.map(l=>l*o)})]),calls:await Promise.all(s.map(async([r,o,a])=>({name:r,min:o,max:a,takes:await pp(r,i,e)})))}}function iu(i,e){let t=new Map,n,s,r;function o(){if(clearInterval(r),!n)return;let{gain:c,sources:l}=n;c.gain.cancelScheduledValues(i.currentTime),c.gain.setTargetAtTime(0,i.currentTime,.4);for(let h of l)h.stop(i.currentTime+2);n=null}function a(){for(let c of n.calls)for(;c.next<i.currentTime+3;){let l=i.createBufferSource();l.buffer=c.takes,c.name!=="chime"&&(l.playbackRate.value=Lt(.88,1.14)),l.connect(n.gain),l.start(Math.max(c.next,i.currentTime),(Math.random()*Ec|0)*no,no),c.next=Math.max(c.next,i.currentTime-1)+Lt(c.min,c.max)}}return async c=>{if(c===s||(s=c,o(),!c||!Ac)||!t.has(c)&&(t.set(c,await mp(c)),t.size>2&&t.delete(t.keys().next().value),s!==c||n))return;let{level:l,beds:h,calls:u}=t.get(c),f=i.createGain();f.gain.value=0,f.gain.setTargetAtTime(1,i.currentTime,1.1),f.connect(e),n={gain:f,calls:u.map(d=>({...d,next:i.currentTime+Lt(1,d.max)})),sources:h.map((d,g)=>{let _=i.createBufferSource(),m=i.createGain(),p=i.createBuffer(1,d.length,Et);return p.copyToChannel(d,0),_.buffer=p,_.loop=!0,m.gain.value=l,nu(i,_,m,fp(g),f),_.start(0,Math.random()*d.length/Et),_})},u.length&&(a(),r=setInterval(a,1500))}}var Cc=74,gp=780,su=24e3,io=(i,e,t)=>Math.max(e,Math.min(t,i)),Rc=globalThis.AudioContext||globalThis.webkitAudioContext;function ru(i,e=()=>0,t=()=>new Rc({latencyHint:"interactive"})){let n,s,r,o,a,c,l,h=5,u=new Set,f=new Map,d=Kh();function g(){try{n=t()}catch{return}let P=n.createDynamicsCompressor();P.threshold.value=-16,P.ratio.value=5,P.attack.value=.004,P.release.value=.18,s=n.createGain(),o=n.createGain(),r=n.createGain(),s.connect(P).connect(n.destination),o.connect(n.destination),w(),setTimeout(_,120)}function _(){let[P,F]=eo(n.sampleRate),B=n.createBuffer(2,P.length,n.sampleRate);B.copyToChannel(P,0),B.copyToChannel(F,1);let W=n.createConvolver(),z=n.createGain();W.buffer=B,z.gain.value=.34,r.connect(W).connect(z).connect(s),l=iu(n,o),m(),S()}let m=()=>l?.(i.quiet?0:h);function p(P=!1){!Rc||i.muted&&i.quiet&&!n&&!P||(n||g(),n&&n.state!=="running"&&!document.hidden&&n.resume?.().catch(()=>{}))}for(let P of["pointerdown","touchend","keydown"])document.addEventListener(P,()=>p(),{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{n&&(document.hidden?(M(),n.suspend().catch(()=>{})):n.resume().catch(()=>{}))});function w(){n&&(s.gain.setTargetAtTime(i.muted?0:i.sfx/100,n.currentTime,.01),o.gain.setTargetAtTime(i.quiet?0:(i.nature/100)**1.4,n.currentTime,.05),m())}function M(){for(let P of u)try{P.stop()}catch{}u.clear(),c=null}let v=()=>i.muted||document.hidden?!1:(p(),!!n);function R(P,F){let B=P+F;if(!f.has(B)){let W=Yh(P,F,su),z=n.createBuffer(1,W.length,su);z.copyToChannel(W,0),f.set(B,z)}return f.get(B)}function S(){let P=[...new Map([0,4,8,12].map(oe=>zs(h,oe)).map(oe=>[oe.join(),oe])).values()],B=[[to(h),-9,9],["musicbox",0,8],["glass",-4,6],["kalimba",2,7],["guitar",-3,3],["marimba",-5,-4]].flatMap(([oe,pe,Ve])=>P.flatMap(De=>{let ze=Zi(De,Cc);return De.slice(Math.max(0,ze+pe),ze+Ve+1).map(qe=>[oe,qe])})),W=globalThis.requestIdleCallback||(oe=>setTimeout(oe,30)),z=h,K=()=>{!B.length||z!==h||(R(...B.shift()),W(K))};W(K)}function A(P,F,B,W,z){if(u.size>34){let pe=u.values().next().value;u.delete(pe);try{pe.stop()}catch{}}let K=n.createGain(),oe=n.createStereoPanner();if(K.gain.value=F,oe.pan.value=io(B*.7,-1,1),P.connect(K).connect(oe),oe.connect(s),z){let pe=n.createGain();pe.gain.value=z,oe.connect(pe).connect(r)}return u.add(P),P.onended=()=>{u.delete(P),oe.disconnect()},P.start(n.currentTime+W),K}function L(P,F,{pan:B=0,delay:W=0,wet:z=.55,name:K=to(h),short:oe}={}){let pe=n.createBufferSource();pe.buffer=R(K,P);let Ve=A(pe,K==="marimba"?F*1.4:F,B,W,z);oe&&Ve.gain.setTargetAtTime(0,n.currentTime+W+oe*.3,oe*.4)}let b=()=>zs(h,e()),y=(P,F)=>P[io(Zi(P,Cc)+F,0,P.length-1)],C=(P,F,B,W={})=>{let z=b();P.forEach((K,oe)=>L(y(z,K),B,{...W,delay:(W.delay||0)+oe*F,pan:W.sweep?W.sweep*(oe/(P.length-1)*2-1):W.pan}))};async function U(P,F,B,W){a??=n.decodeAudioData(qh.slice().buffer).catch(()=>null);let z=await a;if(!z||i.muted||document.hidden)return;let K=n.createBufferSource();K.buffer=z,K.playbackRate.value=io(440*2**((P-69)/12)/gp,.72,1.5),A(K,F,B,W,.4)}let I={row:[[0,1,2,3,4],.052,{name:"musicbox",sweep:.9}],column:[[5,4,3,2,0],.058,{name:"glass"}],ring:[[2,3,4,3,5],.05,{name:"kalimba"}],patch:[[-3,-1,1,3],.026,{name:"guitar",wet:.8}]};return{unlock:p,stop:M,volume:w,prepare(){Rc&&!n&&!(i.muted&&i.quiet)&&g()},theme(P){h=P,d.rest(),l&&(m(),S())},mark(P,F,B){if(!v())return;let W=Math.min(2,Math.floor(F/12)),z=b();L(B?d.slide(z,B):d.tap(h,z,W),B?.15:.2,{pan:P})},guess(P,F){if(!v())return;let B=b();L(F?d.slide(B,F):y(B,-3),F?.11:.17,{pan:P,short:.24,wet:.25})},erase(P){v()&&C([-2,-4],.05,.13,{pan:P,short:.16,wet:.2})},touch(P){v()&&L(d.tap(h,b()),.13,{pan:P})},gold(P){v()&&(C([3,5,6,8],.048,.17,{pan:P,name:"musicbox",wet:1}),C([-2,1],.03,.11,{pan:P,wet:.7}))},cue(P,F=0,B=0){if(!v())return;let[W,z,K]=I[P];C(W,z,P==="patch"?.13:.15,{pan:F,delay:B,wet:.8,...K})},cat(P,F){if(!v())return;let B=b();U(y(B,2+P),.5,F,0),[-3,0,2,4].forEach((W,z)=>L(y(B,W),.13,{pan:F,delay:.05+z*.05,wet:.8}))},mew(P,F){v()&&U(y(b(),1+P),.26,F,0)},confirm(P,F,B=0){v()&&C([1,2,3,4,5,6].slice(0,Math.min(6,P+1)),.07,.1,{name:"musicbox",pan:F,delay:B,wet:.8})},flow(P=0){v()&&C([-3,-1,1,3,5],.11,.11,{name:"glass",wet:1,delay:P})},sprout(P){v()&&C([5,7],.07,.055,{pan:P,name:"kalimba",wet:1})},unfold(){v()&&C([-3,-1,0,2,3],.085,.075,{wet:.9,sweep:.7})},click(){v()&&L(y(b(),-2),.11,{short:.12,wet:.3})},miss(P){v()&&(L(y(b(),-4),.15,{pan:P,name:"marimba",wet:.3}),L(y(b(),-5),.11,{pan:P,name:"marimba",delay:.13,wet:.3}))},oops(P){v()&&C([0,-2,-3],.15,.16,{pan:P,name:"guitar",wet:.7})},rest(P=0){v()&&C([2,1,-1,-3,-4],.21,.13,{name:"glass",wet:1,delay:P})},finale(P,F){if(!v())return;let B=b(),W=Zi(B,Cc)-3;P.forEach((z,K)=>{let oe=B[io(W+Math.round(K*7/(P.length-1)),0,B.length-1)];L(oe,.17,{pan:z,delay:K*F,wet:.8}),U(oe+(oe<70?12:0),.15,z,K*F)}),C([-4,-2,0,2,4,6],.055,.13,{name:"glass",delay:P.length*F+.1,wet:1.1}),C([-4,0,3,5],.09,.12,{name:to(h),delay:P.length*F+.1,wet:.9})},purr(P,F=0){if(!P){if(!c)return;let{source:z,level:K}=c;K.gain.cancelScheduledValues(n.currentTime),K.gain.setTargetAtTime(0,n.currentTime+.25,.3),z.stop(n.currentTime+1.9),c=null;return}if(c||!v())return;let B=n.createBufferSource();if(!f.has("purr")){let z=Zh(n.sampleRate),K=n.createBuffer(1,z.length,n.sampleRate);K.copyToChannel(z,0),f.set("purr",K)}B.buffer=f.get("purr"),B.loop=!0;let W=A(B,0,F,0,.15);W.gain.setTargetAtTime(.62,n.currentTime,.09),c={source:B,level:W}},musicGain(P){if(p(!0),!n?.createMediaElementSource)return;let F=n.createGain();return n.createMediaElementSource(P).connect(F).connect(n.destination),F.gain}}}var Vs=new Set,so=!1;function ou(i){for(let e of[...Vs])Vs.delete(e),e(i)&&Vs.add(e);so=Vs.size>0,so&&requestAnimationFrame(ou)}function ro(i){Vs.add(i),!so&&(so=!0,requestAnimationFrame(ou))}var Lu=0,pl=1,Du=2;var ml=1,Uu=2,Rn=3,Gn=0,Wt=1,In=2,qn=0,Ei=1,gl=2,_l=3,xl=4,Nu=5,ri=100,Fu=101,Ou=102,Bu=103,ku=104,zu=200,Vu=201,Hu=202,Gu=203,Io=204,Po=205,Wu=206,Xu=207,qu=208,Yu=209,Zu=210,$u=211,Ju=212,Ku=213,Qu=214,aa=0,ca=1,la=2,Ai=3,ha=4,ua=5,fa=6,da=7,pa=0,ju=1,ef=2,Yn=0,tf=1,nf=2,sf=3,rf=4,of=5,af=6,cf=7;var vl=300,Di=301,Ui=302,ma=303,ga=304,Rr=306,Lo=1e3,si=1001,Do=1002,$t=1003,lf=1004;var Ir=1005;var vn=1006,_a=1007;var ui=1008;var Sn=1009,yl=1010,Ml=1011,Ms=1012,xa=1013,fi=1014,wn=1015,bs=1016,va=1017,ya=1018,Ss=1020,bl=35902,Sl=35899,wl=1021,Tl=1022,un=1023,ls=1026,ws=1027,Ma=1028,ba=1029,El=1030,Sa=1031;var wa=1033,Pr=33776,Lr=33777,Dr=33778,Ur=33779,Ta=35840,Ea=35841,Aa=35842,Ca=35843,Ra=36196,Ia=37492,Pa=37496,La=37808,Da=37809,Ua=37810,Na=37811,Fa=37812,Oa=37813,Ba=37814,ka=37815,za=37816,Va=37817,Ha=37818,Ga=37819,Wa=37820,Xa=37821,qa=36492,Ya=36494,Za=36495,$a=36283,Ja=36284,Ka=36285,Qa=36286;var Qs=2300,Uo=2301,Ro=2302,il=2400,sl=2401,rl=2402;var hf=3200,uf=3201;var Al=0,ff=1,Zn="",rn="srgb",Ci="srgb-linear",js="linear",ct="srgb";var Si=7680;var ol=519,df=512,pf=513,mf=514,Cl=515,gf=516,_f=517,xf=518,vf=519,al=35044,Rl=35048;var Il="300 es",xn=2e3,er=2001;var Wn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ic=Math.PI/180,No=180/Math.PI;function Ts(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function _p(i,e){return(i%e+e)%e}function Pc(i,e,t){return(1-t)*i+t*e}function Hs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*_,w=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let R=Math.sqrt(M),S=Math.atan2(R,p*w);m=Math.sin(m*S)/R,a=Math.sin(a*S)/R}let v=a*w;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(au.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new O,au=new Xn,Ze=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],w=s[1],M=s[4],v=s[7],R=s[2],S=s[5],A=s[8];return r[0]=o*_+a*w+c*R,r[3]=o*m+a*M+c*S,r[6]=o*p+a*v+c*A,r[1]=l*_+h*w+u*R,r[4]=l*m+h*M+u*S,r[7]=l*p+h*v+u*A,r[2]=f*_+d*w+g*R,r[5]=f*m+d*M+g*S,r[8]=f*p+d*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Dc.makeScale(e,t)),this}rotate(e){return this.premultiply(Dc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Dc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new Ze;function Pl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yf(){let i=tr("canvas");return i.style.display="block",i}var cu={};function hs(i){i in cu||(cu[i]=!0,console.warn(i))}function Mf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var lu=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let i={enabled:!0,workingColorSpace:Ci,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ct&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ct&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ci]:{primaries:e,whitePoint:n,transfer:js,toXYZ:lu,fromXYZ:hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:lu,fromXYZ:hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var st=xp();function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $i,Fo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$i===void 0&&($i=tr("canvas")),$i.width=e.width,$i.height=e.height;let s=$i.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vp=0,us=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uc(s[o].image)):r.push(Uc(s[o]))}else r=Uc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yp=0,Nc=new O,Jt=class i extends Wn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,r=vn,o=ui,a=un,c=Sn,l=i.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Ts(),this.name="",this.source=new us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lo:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case Do:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lo:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case Do:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=vl;Jt.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,v=(d+1)/2,R=(p+1)/2,S=(h+f)/4,A=(u+_)/4,L=(g+m)/4;return M>v&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=A/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=L/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=L/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(f-h)/w,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends Wn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Jt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new us(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Oo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bo=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mn):mn.fromBufferAttribute(r,o),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oo.copy(n.boundingBox)),oo.applyMatrix4(e.matrixWorld),this.union(oo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gs),ao.subVectors(this.max,Gs),Ji.subVectors(e.a,Gs),Ki.subVectors(e.b,Gs),Qi.subVectors(e.c,Gs),Kn.subVectors(Ki,Ji),Qn.subVectors(Qi,Ki),vi.subVectors(Ji,Qi);let t=[0,-Kn.z,Kn.y,0,-Qn.z,Qn.y,0,-vi.z,vi.y,Kn.z,0,-Kn.x,Qn.z,0,-Qn.x,vi.z,0,-vi.x,-Kn.y,Kn.x,0,-Qn.y,Qn.x,0,-vi.y,vi.x,0];return!Fc(t,Ji,Ki,Qi,ao)||(t=[1,0,0,0,1,0,0,0,1],!Fc(t,Ji,Ki,Qi,ao))?!1:(co.crossVectors(Kn,Qn),t=[co.x,co.y,co.z],Fc(t,Ji,Ki,Qi,ao))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},On=[new O,new O,new O,new O,new O,new O,new O,new O],mn=new O,oo=new Cn,Ji=new O,Ki=new O,Qi=new O,Kn=new O,Qn=new O,vi=new O,Gs=new O,ao=new O,co=new O,yi=new O;function Fc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){yi.fromArray(i,r);let a=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),c=e.dot(yi),l=t.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Mp=new Cn,Ws=new O,Oc=new O,oi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);let t=Ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add(Oc)),this.expandByPoint(Ws.copy(e.center).sub(Oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bn=new O,Bc=new O,lo=new O,jn=new O,kc=new O,ho=new O,zc=new O,ko=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bc.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(Bc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(lo),a=jn.dot(this.direction),c=-jn.dot(lo),l=jn.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bc).addScaledVector(lo,f),d}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,n,s,r){kc.subVectors(t,e),ho.subVectors(n,e),zc.crossVectors(kc,ho);let o=this.direction.dot(zc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,e);let c=a*this.direction.dot(ho.crossVectors(jn,ho));if(c<0)return null;let l=a*this.direction.dot(kc.cross(jn));if(l<0||c+l>o)return null;let h=-a*jn.dot(zc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ji.setFromMatrixColumn(e,0).length(),r=1/ji.setFromMatrixColumn(e,1).length(),o=1/ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,_=l*u;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bp,e,Sp)}lookAt(e,t,n){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ei.crossVectors(n,nn),ei.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ei.crossVectors(n,nn)),ei.normalize(),uo.crossVectors(nn,ei),s[0]=ei.x,s[4]=uo.x,s[8]=nn.x,s[1]=ei.y,s[5]=uo.y,s[9]=nn.y,s[2]=ei.z,s[6]=uo.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],w=n[3],M=n[7],v=n[11],R=n[15],S=s[0],A=s[4],L=s[8],b=s[12],y=s[1],C=s[5],U=s[9],I=s[13],P=s[2],F=s[6],B=s[10],W=s[14],z=s[3],K=s[7],oe=s[11],pe=s[15];return r[0]=o*S+a*y+c*P+l*z,r[4]=o*A+a*C+c*F+l*K,r[8]=o*L+a*U+c*B+l*oe,r[12]=o*b+a*I+c*W+l*pe,r[1]=h*S+u*y+f*P+d*z,r[5]=h*A+u*C+f*F+d*K,r[9]=h*L+u*U+f*B+d*oe,r[13]=h*b+u*I+f*W+d*pe,r[2]=g*S+_*y+m*P+p*z,r[6]=g*A+_*C+m*F+p*K,r[10]=g*L+_*U+m*B+p*oe,r[14]=g*b+_*I+m*W+p*pe,r[3]=w*S+M*y+v*P+R*z,r[7]=w*A+M*C+v*F+R*K,r[11]=w*L+M*U+v*B+R*oe,r[15]=w*b+M*I+v*W+R*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],w=u*m*l-_*f*l+_*c*d-a*m*d-u*c*p+a*f*p,M=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,v=h*_*l-g*u*l+g*a*d-o*_*d-h*a*p+o*u*p,R=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,S=t*w+n*M+s*v+r*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=w*A,e[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*A,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*A,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*A,e[4]=M*A,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*A,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*A,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*A,e[8]=v*A,e[9]=(g*u*r-h*_*r-g*n*d+t*_*d+h*n*p-t*u*p)*A,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=R*A,e[13]=(h*_*s-g*u*s+g*n*f-t*_*f-h*n*m+t*u*m)*A,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*A,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,w=c*l,M=c*h,v=c*u,R=n.x,S=n.y,A=n.z;return s[0]=(1-(_+p))*R,s[1]=(d+v)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+p))*S,s[6]=(m+w)*S,s[7]=0,s[8]=(g+M)*A,s[9]=(m-w)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ji.set(s[0],s[1],s[2]).length(),o=ji.set(s[4],s[5],s[6]).length(),a=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gn.copy(this);let l=1/r,h=1/o,u=1/a;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=xn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===xn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===er)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=xn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===xn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===er)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ji=new O,gn=new ht,bp=new O(0,0,0),Sp=new O(1,1,1),ei=new O,uo=new O,nn=new O,uu=new ht,fu=new Xn,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fu.setFromEuler(this),this.setFromQuaternion(fu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wp=0,du=new O,es=new Xn,kn=new ht,fo=new O,Xs=new O,Tp=new O,Ep=new Xn,pu=new O(1,0,0),mu=new O(0,1,0),gu=new O(0,0,1),_u={type:"added"},Ap={type:"removed"},ts={type:"childadded",child:null},Vc={type:"childremoved",child:null},Bt=class i extends Wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new yn,n=new Xn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ze}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(pu,e)}rotateY(e){return this.rotateOnAxis(mu,e)}rotateZ(e){return this.rotateOnAxis(gu,e)}translateOnAxis(e,t){return du.copy(e).applyQuaternion(this.quaternion),this.position.add(du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pu,e)}translateY(e){return this.translateOnAxis(mu,e)}translateZ(e){return this.translateOnAxis(gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fo.copy(e):fo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Xs,fo,this.up):kn.lookAt(fo,Xs,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(kn),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_u),ts.child=e,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ap),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_u),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,Tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new O(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=new O,zn=new O,Hc=new O,Vn=new O,ns=new O,is=new O,xu=new O,Gc=new O,Wc=new O,Xc=new O,qc=new Mt,Yc=new Mt,Zc=new Mt,ii=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){_n.subVectors(s,t),zn.subVectors(n,t),Hc.subVectors(e,t);let o=_n.dot(_n),a=_n.dot(zn),c=_n.dot(Hc),l=zn.dot(zn),h=zn.dot(Hc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(o,Vn.y),c.addScaledVector(a,Vn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return qc.setScalar(0),Yc.setScalar(0),Zc.setScalar(0),qc.fromBufferAttribute(e,t),Yc.fromBufferAttribute(e,n),Zc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(qc,r.x),o.addScaledVector(Yc,r.y),o.addScaledVector(Zc,r.z),o}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),zn.subVectors(e,t),_n.cross(zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),_n.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ns.subVectors(s,n),is.subVectors(r,n),Gc.subVectors(e,n);let c=ns.dot(Gc),l=is.dot(Gc);if(c<=0&&l<=0)return t.copy(n);Wc.subVectors(e,s);let h=ns.dot(Wc),u=is.dot(Wc);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ns,o);Xc.subVectors(e,r);let d=ns.dot(Xc),g=is.dot(Xc);if(g>=0&&d<=g)return t.copy(r);let _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(is,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return xu.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(xu,a);let p=1/(m+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(ns,o).addScaledVector(is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},po={h:0,s:0,l:0};function $c(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=_p(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=$c(o,r,e+1/3),this.g=$c(o,r,e),this.b=$c(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=bf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return st.workingToColorSpace(Vt.copy(this),e),Math.round(tt(Vt.r*255,0,255))*65536+Math.round(tt(Vt.g*255,0,255))*256+Math.round(tt(Vt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=rn){st.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(po);let n=Pc(ti.h,po.h,t),s=Pc(ti.s,po.s,t),r=Pc(ti.l,po.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Je;Je.NAMES=bf;var Cp=0,ai=class extends Wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=Ei,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Io,this.blendDst=Po,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ol,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Io&&(n.blendSrc=this.blendSrc),this.blendDst!==Po&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ai&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ol&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},sr=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new O,mo=new ge,Rp=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=al,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXY(t,mo.x,mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==al&&(e.usage=this.usage),e}};var rr=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var or=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ip=0,hn=new ht,Jc=new Bt,ss=new O,sn=new Cn,qs=new Cn,Ot=new O,Ct=class i extends Wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pl(e)?or:rr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,n){return hn.makeTranslation(e,t,n),this.applyMatrix4(hn),this}scale(e,t,n){return hn.makeScale(e,t,n),this.applyMatrix4(hn),this}lookAt(e){return Jc.lookAt(e),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ot.addVectors(sn.min,qs.min),sn.expandByPoint(Ot),Ot.addVectors(sn.max,qs.max),sn.expandByPoint(Ot)):(sn.expandByPoint(qs.min),sn.expandByPoint(qs.max))}sn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ot.fromBufferAttribute(a,l),c&&(ss.fromBufferAttribute(e,l),Ot.add(ss)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new O,c[L]=new O;let l=new O,h=new O,u=new O,f=new ge,d=new ge,g=new ge,_=new O,m=new O;function p(L,b,y){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[L].add(_),a[b].add(_),a[y].add(_),c[L].add(m),c[b].add(m),c[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let L=0,b=w.length;L<b;++L){let y=w[L],C=y.start,U=y.count;for(let I=C,P=C+U;I<P;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new O,v=new O,R=new O,S=new O;function A(L){R.fromBufferAttribute(s,L),S.copy(R);let b=a[L];M.copy(b),M.sub(R.multiplyScalar(R.dot(b))).normalize(),v.crossVectors(S,b);let C=v.dot(c[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,C)}for(let L=0,b=w.length;L<b;++L){let y=w[L],C=y.start,U=y.count;for(let I=C,P=C+U;I<P;I+=3)A(e.getX(I+0)),A(e.getX(I+1)),A(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Dt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vu=new ht,Mi=new ko,go=new oi,yu=new O,_o=new O,xo=new O,vo=new O,Kc=new O,yo=new O,Mu=new O,Mo=new O,Kt=class extends Bt{constructor(e=new Ct,t=new sr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){yo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Kc.fromBufferAttribute(u,e),o?yo.addScaledVector(Kc,h):yo.addScaledVector(Kc.sub(t),h))}t.add(yo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),Mi.copy(e.ray).recast(e.near),!(go.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(go,yu)===null||Mi.origin.distanceToSquared(yu)>(e.far-e.near)**2))&&(vu.copy(r).invert(),Mi.copy(e.ray).applyMatrix4(vu),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=w,R=M;v<R;v+=3){let S=a.getX(v),A=a.getX(v+1),L=a.getX(v+2);s=bo(this,p,e,n,l,h,u,S,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let w=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=bo(this,o,e,n,l,h,u,w,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],w=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=w,R=M;v<R;v+=3){let S=v,A=v+1,L=v+2;s=bo(this,p,e,n,l,h,u,S,A,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let w=m,M=m+1,v=m+2;s=bo(this,o,e,n,l,h,u,w,M,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Pp(i,e,t,n,s,r,o,a){let c;if(e.side===Wt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Gn,a),c===null)return null;Mo.copy(a),Mo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Mo);return l<t.near||l>t.far?null:{distance:l,point:Mo.clone(),object:i}}function bo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,_o),i.getVertexPosition(c,xo),i.getVertexPosition(l,vo);let h=Pp(i,e,t,n,_o,xo,vo,Mu);if(h){let u=new O;ii.getBarycoord(Mu,_o,xo,vo,u),s&&(h.uv=ii.getInterpolatedAttribute(s,a,c,l,u,new ge)),r&&(h.uv1=ii.getInterpolatedAttribute(r,a,c,l,u,new ge)),o&&(h.normal=ii.getInterpolatedAttribute(o,a,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new O,materialIndex:0};ii.getNormal(_o,xo,vo,f.normal),h.face=f,h.barycoord=u}return h}var Mn=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function g(_,m,p,w,M,v,R,S,A,L,b){let y=v/A,C=R/L,U=v/2,I=R/2,P=S/2,F=A+1,B=L+1,W=0,z=0,K=new O;for(let oe=0;oe<B;oe++){let pe=oe*C-I;for(let Ve=0;Ve<F;Ve++){let De=Ve*y-U;K[_]=De*w,K[m]=pe*M,K[p]=P,l.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[p]=S>0?1:-1,h.push(K.x,K.y,K.z),u.push(Ve/A),u.push(1-oe/L),W+=1}}for(let oe=0;oe<L;oe++)for(let pe=0;pe<A;pe++){let Ve=f+pe+F*oe,De=f+pe+F*(oe+1),ze=f+(pe+1)+F*(oe+1),qe=f+(pe+1)+F*oe;c.push(Ve,De,qe),c.push(De,ze,qe),z+=6}a.addGroup(d,z,b),d+=z,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ni(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ht(i){let e={};for(let t=0;t<i.length;t++){let n=Ni(i[t]);for(let s in n)e[s]=n[s]}return e}function Lp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ll(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Sf={clone:Ni,merge:Ht},Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ni(e.uniforms),this.uniformsGroups=Lp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ar=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new O,bu=new ge,Su=new ge,Zt=class extends ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=No*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return No*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,bu,Su),t.subVectors(Su,bu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ic*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rs=-90,os=1,zo=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(rs,os,e,t);s.layers=this.layers,this.add(s);let r=new Zt(rs,os,e,t);r.layers=this.layers,this.add(r);let o=new Zt(rs,os,e,t);o.layers=this.layers,this.add(o);let a=new Zt(rs,os,e,t);a.layers=this.layers,this.add(a);let c=new Zt(rs,os,e,t);c.layers=this.layers,this.add(c);let l=new Zt(rs,os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},cr=class extends Jt{constructor(e=[],t=Di,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vo=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Mn(5,5,5),r=new bn({name:"CubemapFromEquirect",uniforms:Ni(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:qn});r.uniforms.tEquirect.value=t;let o=new Kt(s,r),a=t.minFilter;return t.minFilter===ui&&(t.minFilter=vn),new zo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},wi=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var lr=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ho=class extends Jt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=$t,h=$t,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},as=new ht,wu=new ht,So=[],Tu=new Cn,Fp=new ht,Ys=new Kt,Zs=new oi,hr=class extends Kt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),Tu.copy(e.boundingBox).applyMatrix4(as),this.boundingBox.union(Tu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),Zs.copy(e.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),e.ray.intersectsSphere(Zs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),wu.multiplyMatrices(n,as),Ys.matrixWorld=wu,Ys.raycast(e,So);for(let o=0,a=So.length;o<a;o++){let c=So[o];c.instanceId=r,c.object=this,t.push(c)}So.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ho(new Float32Array(s*this.count),s,this.count,Ma,wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qc=new O,Op=new O,Bp=new Ze,En=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Qc.subVectors(n,t).cross(Op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Qc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bp.getNormalMatrix(e),s=this.coplanarPoint(Qc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bi=new oi,kp=new ge(.5,.5),wo=new O,ps=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,o=new En){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],w=r[12],M=r[13],v=r[14],R=r[15];if(s[0].setComponents(l-o,d-h,p-g,R-w).normalize(),s[1].setComponents(l+o,d+h,p+g,R+w).normalize(),s[2].setComponents(l+a,d+u,p+_,R+M).normalize(),s[3].setComponents(l-a,d-u,p-_,R-M).normalize(),n)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,p-m,R-v).normalize();else if(s[4].setComponents(l-c,d-f,p-m,R-v).normalize(),t===xn)s[5].setComponents(l+c,d+f,p+m,R+v).normalize();else if(t===er)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){bi.center.set(0,0,0);let t=kp.distanceTo(e.center);return bi.radius=.7071067811865476+t,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wo.x=s.normal.x>0?e.max.x:e.min.x,wo.y=s.normal.y>0?e.max.y:e.min.y,wo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ur=class extends Jt{constructor(e,t,n=fi,s,r,o,a=$t,c=$t,l,h=ls,u=1){if(h!==ls&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fr=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ms=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new O,h=new ge;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Go=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=n/2,p=0;w(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function w(){let v=new O,R=new O,S=0,A=(t-e)/n;for(let L=0;L<=r;L++){let b=[],y=L/r,C=y*(t-e)+e;for(let U=0;U<=s;U++){let I=U/s,P=I*c+a,F=Math.sin(P),B=Math.cos(P);R.x=C*F,R.y=-y*n+m,R.z=C*B,u.push(R.x,R.y,R.z),v.set(F,A,B).normalize(),f.push(v.x,v.y,v.z),d.push(I,1-y),b.push(g++)}_.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){let y=_[b][L],C=_[b+1][L],U=_[b+1][L+1],I=_[b][L+1];(e>0||b!==0)&&(h.push(y,C,I),S+=3),(t>0||b!==r-1)&&(h.push(C,U,I),S+=3)}l.addGroup(p,S,0),p+=S}function M(v){let R=g,S=new ge,A=new O,L=0,b=v===!0?e:t,y=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let C=g;for(let U=0;U<=s;U++){let P=U/s*c+a,F=Math.cos(P),B=Math.sin(P);A.x=b*B,A.y=m*y,A.z=b*F,u.push(A.x,A.y,A.z),f.push(0,y,0),S.x=F*.5+.5,S.y=B*.5*y+.5,d.push(S.x,S.y),g++}for(let U=0;U<s;U++){let I=R+U,P=C+U;v===!0?h.push(P,P+1,I):h.push(P+1,P,I),L+=3}l.addGroup(p,L,v===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gs=class i extends Go{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ge:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new ht;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(tt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(tt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_s=class extends on{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wo=class extends _s{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var To=new O,jc=new Dl,el=new Dl,tl=new Dl,xs=class extends on{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(To.subVectors(s[0],s[1]).add(s[0]),l=To);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(To.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=To),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),jc.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),el.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),tl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),el.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),tl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(jc.calc(c),el.calc(c),tl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Eu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function zp(i,e){let t=1-i;return t*t*e}function Vp(i,e){return 2*(1-i)*i*e}function Hp(i,e){return i*i*e}function Js(i,e,t,n){return zp(i,e)+Vp(i,t)+Hp(i,n)}function Gp(i,e){let t=1-i;return t*t*t*e}function Wp(i,e){let t=1-i;return 3*t*t*i*e}function Xp(i,e){return 3*(1-i)*i*i*e}function qp(i,e){return i*i*i*e}function Ks(i,e,t,n,s){return Gp(i,e)+Wp(i,t)+Xp(i,n)+qp(i,s)}var dr=class extends on{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ks(e,s.x,r.x,o.x,a.x),Ks(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xo=class extends on{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ks(e,s.x,r.x,o.x,a.x),Ks(e,s.y,r.y,o.y,a.y),Ks(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pr=class extends on{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends on{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mr=class extends on{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Js(e,s.x,r.x,o.x),Js(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ci=class extends on{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Js(e,s.x,r.x,o.x),Js(e,s.y,r.y,o.y),Js(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gr=class extends on{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Eu(a,c.x,l.x,h.x,u.x),Eu(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},Yo=Object.freeze({__proto__:null,ArcCurve:Wo,CatmullRomCurve3:xs,CubicBezierCurve:dr,CubicBezierCurve3:Xo,EllipseCurve:_s,LineCurve:pr,LineCurve3:qo,QuadraticBezierCurve:mr,QuadraticBezierCurve3:ci,SplineCurve:gr}),Zo=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Yo[s.type]().fromJSON(s))}return this}},_r=class extends Zo{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pr(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new mr(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new dr(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new gr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new _s(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vs=class extends _r{constructor(e){super(e),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _r().fromJSON(s))}return this}};function Yp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Qp(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return xr(r,o,t,a,c,l,0),o}function wf(i,e,t,n,s){let r;if(s===lm(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Au(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Au(o/n|0,i[o],i[o+1],r);return r&&ys(r,r.next)&&(yr(r),r=r.next),r}function Ri(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ys(t,t.next)||yt(t.prev,t,t.next)===0)){if(yr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&im(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?$p(i,n,s,r):Zp(i)){e.push(c.i,i.i,l.i),yr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Jp(Ri(i),e),xr(i,e,t,n,s,r,2)):o===2&&Kp(i,e,t,n,s,r):xr(Ri(i),e,t,n,s,r,1);break}}}function Zp(i){let e=i.prev,t=i,n=i.next;if(yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&$s(s,a,r,c,o,l,g.x,g.y)&&yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $p(i,e,t,n){let s=i.prev,r=i,o=i.next;if(yt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),_=Math.max(a,c,l),m=Math.max(h,u,f),p=cl(d,g,e,t,n),w=cl(_,m,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=w;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&$s(a,h,c,u,l,f,M.x,M.y)&&yt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&$s(a,h,c,u,l,f,v.x,v.y)&&yt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&$s(a,h,c,u,l,f,M.x,M.y)&&yt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=w;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&$s(a,h,c,u,l,f,v.x,v.y)&&yt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Jp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ys(n,s)&&Ef(n,t,t.next,s)&&vr(n,s)&&vr(s,n)&&(e.push(n.i,t.i,s.i),yr(t),yr(t.next),t=i=s),t=t.next}while(t!==i);return Ri(t)}function Kp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&om(o,a)){let c=Af(o,a);o=Ri(o,o.next),c=Ri(c,c.next),xr(o,e,t,n,s,r,0),xr(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Qp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=wf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(rm(l))}s.sort(jp);for(let r=0;r<s.length;r++)t=em(s[r],t);return t}function jp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function em(i,e){let t=tm(i,e);if(!t)return e;let n=Af(t,i);return Ri(n,n.next),Ri(t,t.next)}function tm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ys(i,t))return t;do{if(ys(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Tf(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);vr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&nm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function nm(i,e){return yt(i.prev,i,e.prev)<0&&yt(e.next,i,i.next)<0}function im(i,e,t,n){let s=i;do s.z===0&&(s.z=cl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sm(s)}function sm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function cl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function rm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function $s(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Tf(i,e,t,n,s,r,o,a)}function om(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!am(i,e)&&(vr(i,e)&&vr(e,i)&&cm(i,e)&&(yt(i.prev,i,e.prev)||yt(i,e.prev,e))||ys(i,e)&&yt(i.prev,i,i.next)>0&&yt(e.prev,e,e.next)>0)}function yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ys(i,e){return i.x===e.x&&i.y===e.y}function Ef(i,e,t,n){let s=Ao(yt(i,e,t)),r=Ao(yt(i,e,n)),o=Ao(yt(t,n,i)),a=Ao(yt(t,n,e));return!!(s!==r&&o!==a||s===0&&Eo(i,t,e)||r===0&&Eo(i,n,e)||o===0&&Eo(t,i,n)||a===0&&Eo(t,e,n))}function Eo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ao(i){return i>0?1:i<0?-1:0}function am(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ef(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function vr(i,e){return yt(i.prev,i,i.next)<0?yt(i,e,i.next)>=0&&yt(i,i.prev,e)>=0:yt(i,e,i.prev)<0||yt(i,i.next,e)<0}function cm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Af(i,e){let t=ll(i.i,i.x,i.y),n=ll(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Au(i,e,t,n){let s=ll(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ll(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lm(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var hl=class{static triangulate(e,t,n=2){return Yp(e,t,n)}},Ti=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cu(e),Ru(n,e);let o=e.length;t.forEach(Cu);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Ru(n,t[c]);let a=hl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Cu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ru(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Mr=class i extends Ct{constructor(e=new vs([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:hm,M,v=!1,R,S,A,L;p&&(M=p.getSpacedPoints(h),v=!0,f=!1,R=p.computeFrenetFrames(h,!1),S=new O,A=new O,L=new O),f||(m=0,d=0,g=0,_=0);let b=a.extractPoints(l),y=b.shape,C=b.holes;if(!Ti.isClockWise(y)){y=y.reverse();for(let re=0,ne=C.length;re<ne;re++){let ee=C[re];Ti.isClockWise(ee)&&(C[re]=ee.reverse())}}function I(re){let ee=10000000000000001e-36,N=re[0];for(let q=1;q<=re.length;q++){let X=q%re.length,Q=re[X],ye=Q.x-N.x,de=Q.y-N.y,E=ye*ye+de*de,x=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(N.x),Math.abs(N.y)),V=ee*x*x;if(E<=V){re.splice(X,1),q--;continue}N=Q}}I(y),C.forEach(I);let P=C.length,F=y;for(let re=0;re<P;re++){let ne=C[re];y=y.concat(ne)}function B(re,ne,ee){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ne,ee)}let W=y.length;function z(re,ne,ee){let N,q,X,Q=re.x-ne.x,ye=re.y-ne.y,de=ee.x-re.x,E=ee.y-re.y,x=Q*Q+ye*ye,V=Q*E-ye*de;if(Math.abs(V)>Number.EPSILON){let Y=Math.sqrt(x),te=Math.sqrt(de*de+E*E),J=ne.x-ye/Y,we=ne.y+Q/Y,ae=ee.x-E/te,Me=ee.y+de/te,Ee=((ae-J)*E-(Me-we)*de)/(Q*E-ye*de);N=J+Q*Ee-re.x,q=we+ye*Ee-re.y;let ce=N*N+q*q;if(ce<=2)return new ge(N,q);X=Math.sqrt(ce/2)}else{let Y=!1;Q>Number.EPSILON?de>Number.EPSILON&&(Y=!0):Q<-Number.EPSILON?de<-Number.EPSILON&&(Y=!0):Math.sign(ye)===Math.sign(E)&&(Y=!0),Y?(N=-ye,q=Q,X=Math.sqrt(x)):(N=Q,q=ye,X=Math.sqrt(x/2))}return new ge(N/X,q/X)}let K=[];for(let re=0,ne=F.length,ee=ne-1,N=re+1;re<ne;re++,ee++,N++)ee===ne&&(ee=0),N===ne&&(N=0),K[re]=z(F[re],F[ee],F[N]);let oe=[],pe,Ve=K.concat();for(let re=0,ne=P;re<ne;re++){let ee=C[re];pe=[];for(let N=0,q=ee.length,X=q-1,Q=N+1;N<q;N++,X++,Q++)X===q&&(X=0),Q===q&&(Q=0),pe[N]=z(ee[N],ee[X],ee[Q]);oe.push(pe),Ve=Ve.concat(pe)}let De;if(m===0)De=Ti.triangulateShape(F,C);else{let re=[],ne=[];for(let ee=0;ee<m;ee++){let N=ee/m,q=d*Math.cos(N*Math.PI/2),X=g*Math.sin(N*Math.PI/2)+_;for(let Q=0,ye=F.length;Q<ye;Q++){let de=B(F[Q],K[Q],X);Ue(de.x,de.y,-q),N===0&&re.push(de)}for(let Q=0,ye=P;Q<ye;Q++){let de=C[Q];pe=oe[Q];let E=[];for(let x=0,V=de.length;x<V;x++){let Y=B(de[x],pe[x],X);Ue(Y.x,Y.y,-q),N===0&&E.push(Y)}N===0&&ne.push(E)}}De=Ti.triangulateShape(re,ne)}let ze=De.length,qe=g+_;for(let re=0;re<W;re++){let ne=f?B(y[re],Ve[re],qe):y[re];v?(A.copy(R.normals[0]).multiplyScalar(ne.x),S.copy(R.binormals[0]).multiplyScalar(ne.y),L.copy(M[0]).add(A).add(S),Ue(L.x,L.y,L.z)):Ue(ne.x,ne.y,0)}for(let re=1;re<=h;re++)for(let ne=0;ne<W;ne++){let ee=f?B(y[ne],Ve[ne],qe):y[ne];v?(A.copy(R.normals[re]).multiplyScalar(ee.x),S.copy(R.binormals[re]).multiplyScalar(ee.y),L.copy(M[re]).add(A).add(S),Ue(L.x,L.y,L.z)):Ue(ee.x,ee.y,u/h*re)}for(let re=m-1;re>=0;re--){let ne=re/m,ee=d*Math.cos(ne*Math.PI/2),N=g*Math.sin(ne*Math.PI/2)+_;for(let q=0,X=F.length;q<X;q++){let Q=B(F[q],K[q],N);Ue(Q.x,Q.y,u+ee)}for(let q=0,X=C.length;q<X;q++){let Q=C[q];pe=oe[q];for(let ye=0,de=Q.length;ye<de;ye++){let E=B(Q[ye],pe[ye],N);v?Ue(E.x,E.y+M[h-1].y,M[h-1].x+ee):Ue(E.x,E.y,u+ee)}}}j(),se();function j(){let re=s.length/3;if(f){let ne=0,ee=W*ne;for(let N=0;N<ze;N++){let q=De[N];Ce(q[2]+ee,q[1]+ee,q[0]+ee)}ne=h+m*2,ee=W*ne;for(let N=0;N<ze;N++){let q=De[N];Ce(q[0]+ee,q[1]+ee,q[2]+ee)}}else{for(let ne=0;ne<ze;ne++){let ee=De[ne];Ce(ee[2],ee[1],ee[0])}for(let ne=0;ne<ze;ne++){let ee=De[ne];Ce(ee[0]+W*h,ee[1]+W*h,ee[2]+W*h)}}n.addGroup(re,s.length/3-re,0)}function se(){let re=s.length/3,ne=0;Se(F,ne),ne+=F.length;for(let ee=0,N=C.length;ee<N;ee++){let q=C[ee];Se(q,ne),ne+=q.length}n.addGroup(re,s.length/3-re,1)}function Se(re,ne){let ee=re.length;for(;--ee>=0;){let N=ee,q=ee-1;q<0&&(q=re.length-1);for(let X=0,Q=h+m*2;X<Q;X++){let ye=W*X,de=W*(X+1),E=ne+N+ye,x=ne+q+ye,V=ne+q+de,Y=ne+N+de;et(E,x,V,Y)}}}function Ue(re,ne,ee){c.push(re),c.push(ne),c.push(ee)}function Ce(re,ne,ee){at(re),at(ne),at(ee);let N=s.length/3,q=w.generateTopUV(n,s,N-3,N-2,N-1);D(q[0]),D(q[1]),D(q[2])}function et(re,ne,ee,N){at(re),at(ne),at(N),at(ne),at(ee),at(N);let q=s.length/3,X=w.generateSideWallUV(n,s,q-6,q-3,q-2,q-1);D(X[0]),D(X[1]),D(X[3]),D(X[1]),D(X[2]),D(X[3])}function at(re){s.push(c[re*3+0]),s.push(c[re*3+1]),s.push(c[re*3+2])}function D(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return um(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Yo[s.type]().fromJSON(s)),new i(n,e.options)}},hm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ge(r,o),new ge(a,c),new ge(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ge(o,1-c),new ge(l,1-u),new ge(f,1-g),new ge(_,1-p)]:[new ge(a,1-c),new ge(h,1-u),new ge(d,1-g),new ge(m,1-p)]}};function um(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var br=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let w=p*f-o;for(let M=0;M<l;M++){let v=M*u-r;g.push(v,-w,0),_.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){let M=w+l*p,v=w+l*(p+1),R=w+1+l*(p+1),S=w+1+l*p;d.push(M,v,S),d.push(v,R,S)}this.setIndex(d),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Sr=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,f=new O,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let w=[],M=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let S=R/t;u.x=-e*Math.cos(s+S*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+S*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(S+v,1-M),w.push(l++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<t;w++){let M=h[p][w+1],v=h[p][w],R=h[p+1][w],S=h[p+1][w+1];(p!==0||o>0)&&d.push(M,v,S),(p!==n-1||c<Math.PI)&&d.push(v,R,S)}this.setIndex(d),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ii=class i extends Ct{constructor(e=new ci(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new ge,h=new O,u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function _(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),w(),p()}function m(M){h=e.getPointAt(M/t,h);let v=o.normals[M],R=o.binormals[M];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,L=Math.sin(A),b=-Math.cos(A);c.x=b*v.x+L*R.x,c.y=b*v.y+L*R.y,c.z=b*v.z+L*R.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let R=(s+1)*(M-1)+(v-1),S=(s+1)*M+(v-1),A=(s+1)*M+v,L=(s+1)*(M-1)+v;g.push(R,S,L),g.push(S,A,L)}}function w(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)l.x=M/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Yo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var wr=class extends ai{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Je(16777215),this.specular=new Je(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Al,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var $o=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jo=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Co(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ko=class extends Pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:il,endingEnd:il}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sl:r=e,a=2*t-n;break;case rl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sl:o=e,c=2*n-t;break;case rl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,w=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*_+.5*g,v=d*m-d*_;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+w*o[l+R]+M*o[c+R]+v*o[u+R];return r}},Qo=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},jo=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},an=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Co(t,this.TimeBufferType),this.values=Co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Co(e.times,Array),values:Co(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case Uo:t=this.InterpolantFactoryMethodLinear;break;case Ro:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return Ro}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&fm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ro,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Uo;var li=class extends an{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Qs;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};ea.prototype.ValueTypeName="color";var ta=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};ta.prototype.ValueTypeName="number";var na=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Xn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Tr=class extends an{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var hi=class extends an{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="string";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=Qs;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends an{constructor(e,t,n,s){super(e,t,n,s)}};ia.prototype.ValueTypeName="vector";var sa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cf=new sa,ra=class{constructor(e){this.manager=e!==void 0?e:Cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ra.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ar=class extends Er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nl=new ht,Iu=new O,Pu=new O,ul=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Iu),Pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pu),t.updateMatrixWorld(),nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Li=class extends ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fl=class extends ul{constructor(){super(new Li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new fl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var oa=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ul="\\[\\]\\.:\\/",dm=new RegExp("["+Ul+"]","g"),Nl="[^"+Ul+"]",pm="[^"+Ul.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",Nl),gm=/(WCOD+)?/.source.replace("WCOD",pm),_m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),vm=new RegExp("^"+mm+gm+_m+xm+"$"),ym=["material","materials","bones","map"],dl=class{constructor(e,t,n){let s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(e){let t=vm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ym.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=dl;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sv=new Float32Array(1);function Fl(i,e,t,n){let s=Mm(n);switch(t){case wl:return i*e;case Ma:return i*e/s.components*s.byteLength;case ba:return i*e/s.components*s.byteLength;case El:return i*e*2/s.components*s.byteLength;case Sa:return i*e*2/s.components*s.byteLength;case Tl:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case wa:return i*e*4/s.components*s.byteLength;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dr:case Ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:case Ca:return Math.max(i,16)*Math.max(e,8)/4;case Ta:case Aa:return Math.max(i,8)*Math.max(e,8)/2;case Ra:case Ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qa:case Ya:case Za:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $a:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ka:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mm(i){switch(i){case Sn:case yl:return{byteLength:1,components:1};case Ms:case Ml:case bs:return{byteLength:2,components:1};case va:case ya:return{byteLength:2,components:4};case fi:case xa:case wn:return{byteLength:4,components:1};case bl:case Sl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Qf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cm(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,km=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hm=`#ifdef USE_IRIDESCENCE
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
#endif`,Gm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qm=`#define PI 3.141592653589793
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
} // validated`,jm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e0=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r0="gl_FragColor = linearToOutputTexel( gl_FragColor );",o0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g0=`#ifdef USE_GRADIENTMAP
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
}`,_0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y0=`uniform bool receiveShadow;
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
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,b0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E0=`PhysicalMaterial material;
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
#endif`,A0=`struct PhysicalMaterial {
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
}`,C0=`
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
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
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B0=`#if defined( USE_POINTS_UV )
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
#endif`,k0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`#ifdef USE_MORPHTARGETS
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
#endif`,X0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,K0=`#ifdef USE_NORMALMAP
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
#endif`,Q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dg=`float getShadowMask() {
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
}`,pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rg=`uniform sampler2D t2D;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`#include <common>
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
}`,Ng=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Fg=`#define DISTANCE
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
}`,Og=`#define DISTANCE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Wg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,$g=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,Kg=`#define PHONG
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
}`,Qg=`#define STANDARD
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
}`,jg=`#define STANDARD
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
}`,e1=`#define TOON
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
}`,t1=`#define TOON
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
}`,n1=`uniform float size;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 color;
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
}`,o1=`uniform float rotation;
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
}`,a1=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:Rm,alphahash_pars_fragment:Im,alphamap_fragment:Pm,alphamap_pars_fragment:Lm,alphatest_fragment:Dm,alphatest_pars_fragment:Um,aomap_fragment:Nm,aomap_pars_fragment:Fm,batching_pars_vertex:Om,batching_vertex:Bm,begin_vertex:km,beginnormal_vertex:zm,bsdfs:Vm,iridescence_fragment:Hm,bumpmap_pars_fragment:Gm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:Zm,color_pars_fragment:$m,color_pars_vertex:Jm,color_vertex:Km,common:Qm,cube_uv_reflection_fragment:jm,defaultnormal_vertex:e0,displacementmap_pars_vertex:t0,displacementmap_vertex:n0,emissivemap_fragment:i0,emissivemap_pars_fragment:s0,colorspace_fragment:r0,colorspace_pars_fragment:o0,envmap_fragment:a0,envmap_common_pars_fragment:c0,envmap_pars_fragment:l0,envmap_pars_vertex:h0,envmap_physical_pars_fragment:M0,envmap_vertex:u0,fog_vertex:f0,fog_pars_vertex:d0,fog_fragment:p0,fog_pars_fragment:m0,gradientmap_pars_fragment:g0,lightmap_pars_fragment:_0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:v0,lights_pars_begin:y0,lights_toon_fragment:b0,lights_toon_pars_fragment:S0,lights_phong_fragment:w0,lights_phong_pars_fragment:T0,lights_physical_fragment:E0,lights_physical_pars_fragment:A0,lights_fragment_begin:C0,lights_fragment_maps:R0,lights_fragment_end:I0,logdepthbuf_fragment:P0,logdepthbuf_pars_fragment:L0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:U0,map_fragment:N0,map_pars_fragment:F0,map_particle_fragment:O0,map_particle_pars_fragment:B0,metalnessmap_fragment:k0,metalnessmap_pars_fragment:z0,morphinstance_vertex:V0,morphcolor_vertex:H0,morphnormal_vertex:G0,morphtarget_pars_vertex:W0,morphtarget_vertex:X0,normal_fragment_begin:q0,normal_fragment_maps:Y0,normal_pars_fragment:Z0,normal_pars_vertex:$0,normal_vertex:J0,normalmap_pars_fragment:K0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:j0,clearcoat_pars_fragment:eg,iridescence_pars_fragment:tg,opaque_fragment:ng,packing:ig,premultiplied_alpha_fragment:sg,project_vertex:rg,dithering_fragment:og,dithering_pars_fragment:ag,roughnessmap_fragment:cg,roughnessmap_pars_fragment:lg,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:ug,shadowmap_vertex:fg,shadowmask_pars_fragment:dg,skinbase_vertex:pg,skinning_pars_vertex:mg,skinning_vertex:gg,skinnormal_vertex:_g,specularmap_fragment:xg,specularmap_pars_fragment:vg,tonemapping_fragment:yg,tonemapping_pars_fragment:Mg,transmission_fragment:bg,transmission_pars_fragment:Sg,uv_pars_fragment:wg,uv_pars_vertex:Tg,uv_vertex:Eg,worldpos_vertex:Ag,background_vert:Cg,background_frag:Rg,backgroundCube_vert:Ig,backgroundCube_frag:Pg,cube_vert:Lg,cube_frag:Dg,depth_vert:Ug,depth_frag:Ng,distanceRGBA_vert:Fg,distanceRGBA_frag:Og,equirect_vert:Bg,equirect_frag:kg,linedashed_vert:zg,linedashed_frag:Vg,meshbasic_vert:Hg,meshbasic_frag:Gg,meshlambert_vert:Wg,meshlambert_frag:Xg,meshmatcap_vert:qg,meshmatcap_frag:Yg,meshnormal_vert:Zg,meshnormal_frag:$g,meshphong_vert:Jg,meshphong_frag:Kg,meshphysical_vert:Qg,meshphysical_frag:jg,meshtoon_vert:e1,meshtoon_frag:t1,points_vert:n1,points_frag:i1,shadow_vert:s1,shadow_frag:r1,sprite_vert:o1,sprite_frag:a1},xe={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Pn={basic:{uniforms:Ht([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Ht([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Ht([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Ht([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Ht([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Je(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Ht([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Ht([xe.points,xe.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Ht([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Ht([xe.common,xe.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Ht([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Ht([xe.sprite,xe.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:Ht([xe.common,xe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:Ht([xe.lights,xe.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Pn.physical={uniforms:Ht([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var ja={r:0,b:0,g:0},Fi=new yn,c1=new ht;function l1(i,e,t,n,s,r,o){let a=new Je(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function _(M){let v=!1,R=g(M);R===null?p(a,c):R&&R.isColor&&(p(R,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){let R=g(v);R&&(R.isCubeTexture||R.mapping===Rr)?(h===void 0&&(h=new Kt(new Mn(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:Ni(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(v.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(c1.makeRotationFromEuler(Fi)),h.material.toneMapped=st.getTransfer(R.colorSpace)!==ct,(u!==R||f!==R.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Kt(new br(2,2),new bn({name:"BackgroundMaterial",uniforms:Ni(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=st.getTransfer(R.colorSpace)!==ct,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(ja,Ll(i)),n.buffers.color.setClear(ja.r,ja.g,ja.b,v,o)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:_,addToRenderList:m,dispose:w}}function h1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(y,C,U,I,P){let F=!1,B=u(I,U,C);r!==B&&(r=B,l(r.object)),F=d(y,I,U,P),F&&g(y,I,U,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(y,C,U,I),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,C,U){let I=U.wireframe===!0,P=n[y.id];P===void 0&&(P={},n[y.id]=P);let F=P[C.id];F===void 0&&(F={},P[C.id]=F);let B=F[I];return B===void 0&&(B=f(c()),F[I]=B),B}function f(y){let C=[],U=[],I=[];for(let P=0;P<t;P++)C[P]=0,U[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:I,object:y,attributes:{},index:null}}function d(y,C,U,I){let P=r.attributes,F=C.attributes,B=0,W=U.getAttributes();for(let z in W)if(W[z].location>=0){let oe=P[z],pe=F[z];if(pe===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(pe=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(pe=y.instanceColor)),oe===void 0||oe.attribute!==pe||pe&&oe.data!==pe.data)return!0;B++}return r.attributesNum!==B||r.index!==I}function g(y,C,U,I){let P={},F=C.attributes,B=0,W=U.getAttributes();for(let z in W)if(W[z].location>=0){let oe=F[z];oe===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(oe=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(oe=y.instanceColor));let pe={};pe.attribute=oe,oe&&oe.data&&(pe.data=oe.data),P[z]=pe,B++}r.attributes=P,r.attributesNum=B,r.index=I}function _(){let y=r.newAttributes;for(let C=0,U=y.length;C<U;C++)y[C]=0}function m(y){p(y,0)}function p(y,C){let U=r.newAttributes,I=r.enabledAttributes,P=r.attributeDivisors;U[y]=1,I[y]===0&&(i.enableVertexAttribArray(y),I[y]=1),P[y]!==C&&(i.vertexAttribDivisor(y,C),P[y]=C)}function w(){let y=r.newAttributes,C=r.enabledAttributes;for(let U=0,I=C.length;U<I;U++)C[U]!==y[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function M(y,C,U,I,P,F,B){B===!0?i.vertexAttribIPointer(y,C,U,P,F):i.vertexAttribPointer(y,C,U,I,P,F)}function v(y,C,U,I){_();let P=I.attributes,F=U.getAttributes(),B=C.defaultAttributeValues;for(let W in F){let z=F[W];if(z.location>=0){let K=P[W];if(K===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),K!==void 0){let oe=K.normalized,pe=K.itemSize,Ve=e.get(K);if(Ve===void 0)continue;let De=Ve.buffer,ze=Ve.type,qe=Ve.bytesPerElement,j=ze===i.INT||ze===i.UNSIGNED_INT||K.gpuType===xa;if(K.isInterleavedBufferAttribute){let se=K.data,Se=se.stride,Ue=K.offset;if(se.isInstancedInterleavedBuffer){for(let Ce=0;Ce<z.locationSize;Ce++)p(z.location+Ce,se.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ce=0;Ce<z.locationSize;Ce++)m(z.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,De);for(let Ce=0;Ce<z.locationSize;Ce++)M(z.location+Ce,pe/z.locationSize,ze,oe,Se*qe,(Ue+pe/z.locationSize*Ce)*qe,j)}else{if(K.isInstancedBufferAttribute){for(let se=0;se<z.locationSize;se++)p(z.location+se,K.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let se=0;se<z.locationSize;se++)m(z.location+se);i.bindBuffer(i.ARRAY_BUFFER,De);for(let se=0;se<z.locationSize;se++)M(z.location+se,pe/z.locationSize,ze,oe,pe*qe,pe/z.locationSize*se*qe,j)}}else if(B!==void 0){let oe=B[W];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(z.location,oe);break;case 3:i.vertexAttrib3fv(z.location,oe);break;case 4:i.vertexAttrib4fv(z.location,oe);break;default:i.vertexAttrib1fv(z.location,oe)}}}}w()}function R(){L();for(let y in n){let C=n[y];for(let U in C){let I=C[U];for(let P in I)h(I[P].object),delete I[P];delete C[U]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let U in C){let I=C[U];for(let P in I)h(I[P].object),delete I[P];delete C[U]}delete n[y.id]}function A(y){for(let C in n){let U=n[C];if(U[y.id]===void 0)continue;let I=U[y.id];for(let P in I)h(I[P].object),delete I[P];delete U[y.id]}}function L(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function u1(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function f1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==un&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let L=A===bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Sn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==wn&&!L)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:R,maxSamples:S}}function d1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new En,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let w=r?0:n,M=w*4,v=p.clippingState||null;c.value=v,v=h(g,f,M,d);for(let R=0;R!==M;++R)v[R]=t[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=d+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==_;++M,v+=4)o.copy(u[M]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function p1(i){let e=new WeakMap;function t(o,a){return a===ma?o.mapping=Di:a===ga&&(o.mapping=Ui),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ma||a===ga)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Vo(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var As=4,Rf=[.125,.215,.35,.446,.526,.582],ki=20,Ol=new Li,If=new Je,Bl=null,kl=0,zl=0,Vl=!1,Bi=(1+Math.sqrt(5))/2,Es=1/Bi,Pf=[new O(-Bi,Es,0),new O(Bi,Es,0),new O(-Es,0,Bi),new O(Es,0,Bi),new O(0,Bi,-Es),new O(0,Bi,Es),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],m1=new O,nc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=m1}=r;Bl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bl,kl,zl),this._renderer.xr.enabled=Vl,e.scissorTest=!1,ec(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Di||e.mapping===Ui?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bl=this._renderer.getRenderTarget(),kl=this._renderer.getActiveCubeFace(),zl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:bs,format:un,colorSpace:Ci,depthBuffer:!1},s=Lf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=g1(r)),this._blurMaterial=_1(r,e,t)}return s}_compileMaterial(e){let t=new Kt(this._lodPlanes[0],e);this._renderer.compile(t,Ol)}_sceneToCubeUV(e,t,n,s,r){let c=new Zt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(If),u.toneMapping=Yn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new sr({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),m=new Kt(new Mn,_),p=!1,w=e.background;w?w.isColor&&(_.color.copy(w),e.background=null,p=!0):(_.color.copy(If),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let R=this._cubeSize;ec(s,v*R,M>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Di||e.mapping===Ui;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Df());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ec(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ol)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pf[(s-r-1)%Pf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Kt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ki-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);let p=[],w=0;for(let A=0;A<ki;++A){let L=A/_,b=Math.exp(-L*L/2);p.push(b),A===0?w+=b:A<m&&(w+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let v=this._sizeLods[s],R=3*v*(s>M-As?s-M+As:0),S=4*(this._cubeSize-v);ec(t,R,S,3*v,2*v),c.setRenderTarget(t),c.render(u,Ol)}};function g1(i){let e=[],t=[],n=[],s=i,r=i-As+1+Rf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-As?c=Rf[o-i+As-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,w=new Float32Array(_*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,L=S>2?0:-1,b=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];w.set(b,_*g*S),M.set(f,m*g*S);let y=[S,S,S,S,S,S];v.set(y,p*g*S)}let R=new Ct;R.setAttribute("position",new Dt(w,_)),R.setAttribute("uv",new Dt(M,m)),R.setAttribute("faceIndex",new Dt(v,p)),e.push(R),s>As&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lf(i,e,t){let n=new An(i,e,t);return n.texture.mapping=Rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ec(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function _1(i,e,t){let n=new Float32Array(ki),s=new O(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Df(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Uf(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Kl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function x1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ma||c===ga,h=c===Di||c===Ui;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new nc(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new nc(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function v1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&hs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function y1(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let w=d.array;_=d.version;for(let M=0,v=w.length;M<v;M+=3){let R=w[M+0],S=w[M+1],A=w[M+2];f.push(R,S,S,A,A,R)}}else if(g!==void 0){let w=g.array;_=g.version;for(let M=0,v=w.length/3-1;M<v;M+=3){let R=M+0,S=M+1,A=M+2;f.push(R,S,S,A,A,R)}}else return;let m=new(Pl(f)?or:rr)(f,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function M1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=d[w]*_[w];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function b1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function S1(i,e,t){let n=new WeakMap,s=new Mt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*R*4*u),A=new nr(S,v,R,u);A.type=wn,A.needsUpdate=!0;let L=M*4;for(let y=0;y<u;y++){let C=m[y],U=p[y],I=w[y],P=v*R*4*y;for(let F=0;F<C.count;F++){let B=F*L;d===!0&&(s.fromBufferAttribute(C,F),S[P+B+0]=s.x,S[P+B+1]=s.y,S[P+B+2]=s.z,S[P+B+3]=0),g===!0&&(s.fromBufferAttribute(U,F),S[P+B+4]=s.x,S[P+B+5]=s.y,S[P+B+6]=s.z,S[P+B+7]=0),_===!0&&(s.fromBufferAttribute(I,F),S[P+B+8]=s.x,S[P+B+9]=s.y,S[P+B+10]=s.z,S[P+B+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new ge(v,R)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function w1(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var jf=new Jt,Nf=new ur(1,1),ed=new nr,td=new Bo,nd=new cr,Ff=[],Of=[],Bf=new Float32Array(16),kf=new Float32Array(9),zf=new Float32Array(4);function Rs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ff[s];if(r===void 0&&(r=new Float32Array(s),Ff[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sc(i,e){let t=Of[e];t===void 0&&(t=new Int32Array(e),Of[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function T1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function A1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function R1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;zf.set(n),i.uniformMatrix2fv(this.addr,!1,zf),Nt(t,n)}}function I1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),Nt(t,n)}}function P1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),Nt(t,n)}}function L1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function U1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function F1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function z1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nf.compareFunction=Cl,r=Nf):r=jf,t.setTexture2D(e||r,s)}function V1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||td,s)}function H1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||nd,s)}function G1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ed,s)}function W1(i){switch(i){case 5126:return T1;case 35664:return E1;case 35665:return A1;case 35666:return C1;case 35674:return R1;case 35675:return I1;case 35676:return P1;case 5124:case 35670:return L1;case 35667:case 35671:return D1;case 35668:case 35672:return U1;case 35669:case 35673:return N1;case 5125:return F1;case 36294:return O1;case 36295:return B1;case 36296:return k1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return G1}}function X1(i,e){i.uniform1fv(this.addr,e)}function q1(i,e){let t=Rs(e,this.size,2);i.uniform2fv(this.addr,t)}function Y1(i,e){let t=Rs(e,this.size,3);i.uniform3fv(this.addr,t)}function Z1(i,e){let t=Rs(e,this.size,4);i.uniform4fv(this.addr,t)}function $1(i,e){let t=Rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function J1(i,e){let t=Rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function K1(i,e){let t=Rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q1(i,e){i.uniform1iv(this.addr,e)}function j1(i,e){i.uniform2iv(this.addr,e)}function e_(i,e){i.uniform3iv(this.addr,e)}function t_(i,e){i.uniform4iv(this.addr,e)}function n_(i,e){i.uniform1uiv(this.addr,e)}function i_(i,e){i.uniform2uiv(this.addr,e)}function s_(i,e){i.uniform3uiv(this.addr,e)}function r_(i,e){i.uniform4uiv(this.addr,e)}function o_(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||jf,r[o])}function a_(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||td,r[o])}function c_(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||nd,r[o])}function l_(i,e,t){let n=this.cache,s=e.length,r=sc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ed,r[o])}function h_(i){switch(i){case 5126:return X1;case 35664:return q1;case 35665:return Y1;case 35666:return Z1;case 35674:return $1;case 35675:return J1;case 35676:return K1;case 5124:case 35670:return Q1;case 35667:case 35671:return j1;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}var Gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=W1(t.type)}},Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h_(t.type)}},Xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Hl=/(\w+)(\])?(\[|\.)?/g;function Vf(i,e){i.seq.push(e),i.map[e.id]=e}function u_(i,e,t){let n=i.name,s=n.length;for(Hl.lastIndex=0;;){let r=Hl.exec(n),o=Hl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Vf(t,l===void 0?new Gl(a,i,e):new Wl(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Xl(a),Vf(t,u)),t=u}}}var Cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);u_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Hf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var f_=37297,d_=0;function p_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Gf=new Ze;function m_(i){st._getMatrix(Gf,st.workingColorSpace,i);let e=`mat3( ${Gf.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case js:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+p_(i.getShaderSource(e),a)}else return r}function g_(i,e){let t=m_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function __(i,e){let t;switch(e){case tf:t="Linear";break;case nf:t="Reinhard";break;case sf:t="Cineon";break;case rf:t="ACESFilmic";break;case af:t="AgX";break;case cf:t="Neutral";break;case of:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tc=new O;function x_(){st.getLuminanceCoefficients(tc);let i=tc.x.toFixed(4),e=tc.y.toFixed(4),t=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Nr).join(`
`)}function y_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Nr(i){return i!==""}function Xf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(b_,w_)}var S_=new Map;function w_(i,e){let t=Qe[e];if(t===void 0){let n=S_.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ql(t)}var T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(T_,E_)}function E_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function A_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ml?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Uu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(e="SHADOWMAP_TYPE_VSM"),e}function C_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Di:case Ui:e="ENVMAP_TYPE_CUBE";break;case Rr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function R_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ui:e="ENVMAP_MODE_REFRACTION";break}return e}function I_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case pa:e="ENVMAP_BLENDING_MULTIPLY";break;case ju:e="ENVMAP_BLENDING_MIX";break;case ef:e="ENVMAP_BLENDING_ADD";break}return e}function P_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function L_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=A_(t),l=C_(t),h=R_(t),u=I_(t),f=P_(t),d=v_(t),g=y_(r),_=s.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Nr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Nr).join(`
`),p.length>0&&(p+=`
`)):(m=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Nr).join(`
`),p=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Yn?__("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,g_("linearToOutputTexel",t.outputColorSpace),x_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Nr).join(`
`)),o=ql(o),o=Xf(o,t),o=qf(o,t),a=ql(a),a=Xf(a,t),a=qf(a,t),o=Yf(o),a=Yf(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=w+m+o,v=w+p+a,R=Hf(s,s.VERTEX_SHADER,M),S=Hf(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,S),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(R)||"",P=s.getShaderInfoLog(S)||"",F=U.trim(),B=I.trim(),W=P.trim(),z=!0,K=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,S);else{let oe=Wf(s,R,"vertex"),pe=Wf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+oe+`
`+pe)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||W==="")&&(K=!1);K&&(C.diagnostics={runnable:z,programLog:F,vertexShader:{log:B,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(R),s.deleteShader(S),L=new Cs(s,_),b=M_(s,_)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,f_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=S,this}var D_=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zl(e),t.set(e,n)),n}},Zl=class{constructor(e){this.id=D_++,this.code=e,this.usedTimes=0}};function U_(i,e,t,n,s,r,o){let a=new ir,c=new Yl,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,y,C,U,I){let P=U.fog,F=I.geometry,B=b.isMeshStandardMaterial?U.environment:null,W=(b.isMeshStandardMaterial?t:e).get(b.envMap||B),z=W&&W.mapping===Rr?W.image.height:null,K=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let oe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,pe=oe!==void 0?oe.length:0,Ve=0;F.morphAttributes.position!==void 0&&(Ve=1),F.morphAttributes.normal!==void 0&&(Ve=2),F.morphAttributes.color!==void 0&&(Ve=3);let De,ze,qe,j;if(K){let ot=Pn[K];De=ot.vertexShader,ze=ot.fragmentShader}else De=b.vertexShader,ze=b.fragmentShader,c.update(b),qe=c.getVertexShaderID(b),j=c.getFragmentShaderID(b);let se=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ue=I.isInstancedMesh===!0,Ce=I.isBatchedMesh===!0,et=!!b.map,at=!!b.matcap,D=!!W,re=!!b.aoMap,ne=!!b.lightMap,ee=!!b.bumpMap,N=!!b.normalMap,q=!!b.displacementMap,X=!!b.emissiveMap,Q=!!b.metalnessMap,ye=!!b.roughnessMap,de=b.anisotropy>0,E=b.clearcoat>0,x=b.dispersion>0,V=b.iridescence>0,Y=b.sheen>0,te=b.transmission>0,J=de&&!!b.anisotropyMap,we=E&&!!b.clearcoatMap,ae=E&&!!b.clearcoatNormalMap,Me=E&&!!b.clearcoatRoughnessMap,Ee=V&&!!b.iridescenceMap,ce=V&&!!b.iridescenceThicknessMap,me=Y&&!!b.sheenColorMap,Fe=Y&&!!b.sheenRoughnessMap,Ie=!!b.specularMap,_e=!!b.specularColorMap,Xe=!!b.specularIntensityMap,k=te&&!!b.transmissionMap,he=te&&!!b.thicknessMap,fe=!!b.gradientMap,Te=!!b.alphaMap,le=b.alphaTest>0,ie=!!b.alphaHash,Pe=!!b.extensions,Ye=Yn;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ye=i.toneMapping);let ft={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:De,fragmentShader:ze,defines:b.defines,customVertexShaderID:qe,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ce,batchingColor:Ce&&I._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&I.instanceColor!==null,instancingMorph:Ue&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ci,alphaToCoverage:!!b.alphaToCoverage,map:et,matcap:at,envMap:D,envMapMode:D&&W.mapping,envMapCubeUVHeight:z,aoMap:re,lightMap:ne,bumpMap:ee,normalMap:N,displacementMap:f&&q,emissiveMap:X,normalMapObjectSpace:N&&b.normalMapType===ff,normalMapTangentSpace:N&&b.normalMapType===Al,metalnessMap:Q,roughnessMap:ye,anisotropy:de,anisotropyMap:J,clearcoat:E,clearcoatMap:we,clearcoatNormalMap:ae,clearcoatRoughnessMap:Me,dispersion:x,iridescence:V,iridescenceMap:Ee,iridescenceThicknessMap:ce,sheen:Y,sheenColorMap:me,sheenRoughnessMap:Fe,specularMap:Ie,specularColorMap:_e,specularIntensityMap:Xe,transmission:te,transmissionMap:k,thicknessMap:he,gradientMap:fe,opaque:b.transparent===!1&&b.blending===Ei&&b.alphaToCoverage===!1,alphaMap:Te,alphaTest:le,alphaHash:ie,combine:b.combine,mapUv:et&&_(b.map.channel),aoMapUv:re&&_(b.aoMap.channel),lightMapUv:ne&&_(b.lightMap.channel),bumpMapUv:ee&&_(b.bumpMap.channel),normalMapUv:N&&_(b.normalMap.channel),displacementMapUv:q&&_(b.displacementMap.channel),emissiveMapUv:X&&_(b.emissiveMap.channel),metalnessMapUv:Q&&_(b.metalnessMap.channel),roughnessMapUv:ye&&_(b.roughnessMap.channel),anisotropyMapUv:J&&_(b.anisotropyMap.channel),clearcoatMapUv:we&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ae&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:me&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&_(b.sheenRoughnessMap.channel),specularMapUv:Ie&&_(b.specularMap.channel),specularColorMapUv:_e&&_(b.specularColorMap.channel),specularIntensityMapUv:Xe&&_(b.specularIntensityMap.channel),transmissionMapUv:k&&_(b.transmissionMap.channel),thicknessMapUv:he&&_(b.thicknessMap.channel),alphaMapUv:Te&&_(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(N||de),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(et||Te),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Se,skinning:I.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ve,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:et&&b.map.isVideoTexture===!0&&st.getTransfer(b.map.colorSpace)===ct,decodeVideoTextureEmissive:X&&b.emissiveMap.isVideoTexture===!0&&st.getTransfer(b.emissiveMap.colorSpace)===ct,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===In,flipSided:b.side===Wt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&b.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function p(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)y.push(C),y.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(w(y,b),M(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function w(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function M(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let y=g[b.type],C;if(y){let U=Pn[y];C=Sf.clone(U.uniforms)}else C=b.uniforms;return C}function R(b,y){let C;for(let U=0,I=h.length;U<I;U++){let P=h[U];if(P.cacheKey===y){C=P,++C.usedTimes;break}}return C===void 0&&(C=new L_(i,y,b,r),h.push(C)),C}function S(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:L}}function N_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function $f(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||F_),n.length>1&&n.sort(f||$f),s.length>1&&s.sort(f||$f)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function O_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Jf,i.set(n,[o])):s>=r.length?(o=new Jf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function B_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Je};break;case"SpotLight":t={position:new O,direction:new O,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function k_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var z_=0;function V_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function H_(i){let e=new B_,t=k_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new ht,o=new ht;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,w=0,M=0,v=0,R=0,S=0,A=0;l.sort(V_);for(let b=0,y=l.length;b<y;b++){let C=l[b],U=C.color,I=C.intensity,P=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*I,u+=U.g*I,f+=U.b*I;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],I);A++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,z=t.get(C);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=C.shadow.matrix,w++}n.directional[d]=B,d++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(U).multiplyScalar(I),B.distance=P,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[_]=B;let W=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,W.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[_]=W.matrix,C.castShadow){let z=t.get(C);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=F,v++}_++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(U).multiplyScalar(I),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=B,m++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let W=C.shadow,z=t.get(C);z.shadowIntensity=W.intensity,z.shadowBias=W.bias,z.shadowNormalBias=W.normalBias,z.shadowRadius=W.radius,z.shadowMapSize=W.mapSize,z.shadowCameraNear=W.camera.near,z.shadowCameraFar=W.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=B,g++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(I),B.groundColor.copy(C.groundColor).multiplyScalar(I),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==w||L.numPointShadows!==M||L.numSpotShadows!==v||L.numSpotMaps!==R||L.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+R-S,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,L.directionalLength=d,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=w,L.numPointShadows=M,L.numSpotShadows=v,L.numSpotMaps=R,L.numLightProbes=A,n.version=z_++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let M=l[p];if(M.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Kf(i){let e=new H_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function G_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Kf(i),e.set(s,[a])):r>=o.length?(a=new Kf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function q_(i,e,t){let n=new ps,s=new ge,r=new ge,o=new Mt,a=new $o({depthPacking:uf}),c=new Jo,l={},h=t.maxTextureSize,u={[Gn]:Wt,[Wt]:Gn,[In]:In},f=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Kt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ml;let p=this.type;this.render=function(S,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(qn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let I=p!==Rn&&this.type===Rn,P=p===Rn&&this.type!==Rn;for(let F=0,B=S.length;F<B;F++){let W=S[F],z=W.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let K=z.getFrameExtents();if(s.multiply(K),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,z.mapSize.y=r.y)),z.map===null||I===!0||P===!0){let pe=this.type!==Rn?{minFilter:$t,magFilter:$t}:{};z.map!==null&&z.map.dispose(),z.map=new An(s.x,s.y,pe),z.map.texture.name=W.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let oe=z.getViewportCount();for(let pe=0;pe<oe;pe++){let Ve=z.getViewport(pe);o.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),U.viewport(o),z.updateMatrices(W,pe),n=z.getFrustum(),v(A,L,z.camera,W,this.type)}z.isPointLightShadow!==!0&&this.type===Rn&&w(z,L),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,C)};function w(S,A){let L=e.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new An(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,L,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,L,d,_,null)}function M(S,A,L,b){let y=null,C=L.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)y=C;else if(y=L.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let U=y.uuid,I=A.uuid,P=l[U];P===void 0&&(P={},l[U]=P);let F=P[I];F===void 0&&(F=y.clone(),P[I]=F,A.addEventListener("dispose",R)),y=F}if(y.visible=A.visible,y.wireframe=A.wireframe,b===Rn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let U=i.properties.get(y);U.light=L}return y}function v(S,A,L,b,y){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Rn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,S.matrixWorld);let I=e.update(S),P=S.material;if(Array.isArray(P)){let F=I.groups;for(let B=0,W=F.length;B<W;B++){let z=F[B],K=P[z.materialIndex];if(K&&K.visible){let oe=M(S,K,b,y);S.onBeforeShadow(i,S,A,L,I,oe,z),i.renderBufferDirect(L,null,I,oe,S,z),S.onAfterShadow(i,S,A,L,I,oe,z)}}}else if(P.visible){let F=M(S,P,b,y);S.onBeforeShadow(i,S,A,L,I,F,null),i.renderBufferDirect(L,null,I,F,S,null),S.onAfterShadow(i,S,A,L,I,F,null)}}let U=S.children;for(let I=0,P=U.length;I<P;I++)v(U[I],A,L,b,y)}function R(S){S.target.removeEventListener("dispose",R);for(let L in l){let b=l[L],y=S.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var Y_={[aa]:ca,[la]:fa,[ha]:da,[Ai]:ua,[ca]:aa,[fa]:la,[da]:ha,[ua]:Ai};function Z_(i,e){function t(){let k=!1,he=new Mt,fe=null,Te=new Mt(0,0,0,0);return{setMask:function(le){fe!==le&&!k&&(i.colorMask(le,le,le,le),fe=le)},setLocked:function(le){k=le},setClear:function(le,ie,Pe,Ye,ft){ft===!0&&(le*=Ye,ie*=Ye,Pe*=Ye),he.set(le,ie,Pe,Ye),Te.equals(he)===!1&&(i.clearColor(le,ie,Pe,Ye),Te.copy(he))},reset:function(){k=!1,fe=null,Te.set(-1,0,0,0)}}}function n(){let k=!1,he=!1,fe=null,Te=null,le=null;return{setReversed:function(ie){if(he!==ie){let Pe=e.get("EXT_clip_control");ie?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),he=ie;let Ye=le;le=null,this.setClear(Ye)}},getReversed:function(){return he},setTest:function(ie){ie?se(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(ie){fe!==ie&&!k&&(i.depthMask(ie),fe=ie)},setFunc:function(ie){if(he&&(ie=Y_[ie]),Te!==ie){switch(ie){case aa:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case Ai:i.depthFunc(i.LEQUAL);break;case ha:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case fa:i.depthFunc(i.GREATER);break;case da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Te=ie}},setLocked:function(ie){k=ie},setClear:function(ie){le!==ie&&(he&&(ie=1-ie),i.clearDepth(ie),le=ie)},reset:function(){k=!1,fe=null,Te=null,le=null,he=!1}}}function s(){let k=!1,he=null,fe=null,Te=null,le=null,ie=null,Pe=null,Ye=null,ft=null;return{setTest:function(ot){k||(ot?se(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(ot){he!==ot&&!k&&(i.stencilMask(ot),he=ot)},setFunc:function(ot,Fn,Tn){(fe!==ot||Te!==Fn||le!==Tn)&&(i.stencilFunc(ot,Fn,Tn),fe=ot,Te=Fn,le=Tn)},setOp:function(ot,Fn,Tn){(ie!==ot||Pe!==Fn||Ye!==Tn)&&(i.stencilOp(ot,Fn,Tn),ie=ot,Pe=Fn,Ye=Tn)},setLocked:function(ot){k=ot},setClear:function(ot){ft!==ot&&(i.clearStencil(ot),ft=ot)},reset:function(){k=!1,he=null,fe=null,Te=null,le=null,ie=null,Pe=null,Ye=null,ft=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,M=null,v=null,R=null,S=null,A=new Je(0,0,0),L=0,b=!1,y=null,C=null,U=null,I=null,P=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,W=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=W>=2);let K=null,oe={},pe=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),De=new Mt().fromArray(pe),ze=new Mt().fromArray(Ve);function qe(k,he,fe,Te){let le=new Uint8Array(4),ie=i.createTexture();i.bindTexture(k,ie),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<fe;Pe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Te,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(he+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return ie}let j={};j[i.TEXTURE_2D]=qe(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=qe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=qe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=qe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(Ai),ee(!1),N(pl),se(i.CULL_FACE),re(qn);function se(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Se(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ue(k,he){return u[k]!==he?(i.bindFramebuffer(k,he),u[k]=he,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=he),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Ce(k,he){let fe=d,Te=!1;if(k){fe=f.get(he),fe===void 0&&(fe=[],f.set(he,fe));let le=k.textures;if(fe.length!==le.length||fe[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Pe=le.length;ie<Pe;ie++)fe[ie]=i.COLOR_ATTACHMENT0+ie;fe.length=le.length,Te=!0}}else fe[0]!==i.BACK&&(fe[0]=i.BACK,Te=!0);Te&&i.drawBuffers(fe)}function et(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let at={[ri]:i.FUNC_ADD,[Fu]:i.FUNC_SUBTRACT,[Ou]:i.FUNC_REVERSE_SUBTRACT};at[Bu]=i.MIN,at[ku]=i.MAX;let D={[zu]:i.ZERO,[Vu]:i.ONE,[Hu]:i.SRC_COLOR,[Io]:i.SRC_ALPHA,[Zu]:i.SRC_ALPHA_SATURATE,[qu]:i.DST_COLOR,[Wu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[Po]:i.ONE_MINUS_SRC_ALPHA,[Yu]:i.ONE_MINUS_DST_COLOR,[Xu]:i.ONE_MINUS_DST_ALPHA,[$u]:i.CONSTANT_COLOR,[Ju]:i.ONE_MINUS_CONSTANT_COLOR,[Ku]:i.CONSTANT_ALPHA,[Qu]:i.ONE_MINUS_CONSTANT_ALPHA};function re(k,he,fe,Te,le,ie,Pe,Ye,ft,ot){if(k===qn){_===!0&&(Se(i.BLEND),_=!1);return}if(_===!1&&(se(i.BLEND),_=!0),k!==Nu){if(k!==m||ot!==b){if((p!==ri||v!==ri)&&(i.blendEquation(i.FUNC_ADD),p=ri,v=ri),ot)switch(k){case Ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gl:i.blendFunc(i.ONE,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _l:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}w=null,M=null,R=null,S=null,A.set(0,0,0),L=0,m=k,b=ot}return}le=le||he,ie=ie||fe,Pe=Pe||Te,(he!==p||le!==v)&&(i.blendEquationSeparate(at[he],at[le]),p=he,v=le),(fe!==w||Te!==M||ie!==R||Pe!==S)&&(i.blendFuncSeparate(D[fe],D[Te],D[ie],D[Pe]),w=fe,M=Te,R=ie,S=Pe),(Ye.equals(A)===!1||ft!==L)&&(i.blendColor(Ye.r,Ye.g,Ye.b,ft),A.copy(Ye),L=ft),m=k,b=!1}function ne(k,he){k.side===In?Se(i.CULL_FACE):se(i.CULL_FACE);let fe=k.side===Wt;he&&(fe=!fe),ee(fe),k.blending===Ei&&k.transparent===!1?re(qn):re(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Te=k.stencilWrite;a.setTest(Te),Te&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),X(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(k){y!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),y=k)}function N(k){k!==Lu?(se(i.CULL_FACE),k!==C&&(k===pl?i.cullFace(i.BACK):k===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),C=k}function q(k){k!==U&&(B&&i.lineWidth(k),U=k)}function X(k,he,fe){k?(se(i.POLYGON_OFFSET_FILL),(I!==he||P!==fe)&&(i.polygonOffset(he,fe),I=he,P=fe)):Se(i.POLYGON_OFFSET_FILL)}function Q(k){k?se(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function ye(k){k===void 0&&(k=i.TEXTURE0+F-1),K!==k&&(i.activeTexture(k),K=k)}function de(k,he,fe){fe===void 0&&(K===null?fe=i.TEXTURE0+F-1:fe=K);let Te=oe[fe];Te===void 0&&(Te={type:void 0,texture:void 0},oe[fe]=Te),(Te.type!==k||Te.texture!==he)&&(K!==fe&&(i.activeTexture(fe),K=fe),i.bindTexture(k,he||j[k]),Te.type=k,Te.texture=he)}function E(){let k=oe[K];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function we(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(k){De.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),De.copy(k))}function Fe(k){ze.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ze.copy(k))}function Ie(k,he){let fe=l.get(he);fe===void 0&&(fe=new WeakMap,l.set(he,fe));let Te=fe.get(k);Te===void 0&&(Te=i.getUniformBlockIndex(he,k.name),fe.set(k,Te))}function _e(k,he){let Te=l.get(he).get(k);c.get(he)!==Te&&(i.uniformBlockBinding(he,Te,k.__bindingPointIndex),c.set(he,Te))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,oe={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,w=null,M=null,v=null,R=null,S=null,A=new Je(0,0,0),L=0,b=!1,y=null,C=null,U=null,I=null,P=null,De.set(0,0,i.canvas.width,i.canvas.height),ze.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:Se,bindFramebuffer:Ue,drawBuffers:Ce,useProgram:et,setBlending:re,setMaterial:ne,setFlipSided:ee,setCullFace:N,setLineWidth:q,setPolygonOffset:X,setScissorTest:Q,activeTexture:ye,bindTexture:de,unbindTexture:E,compressedTexImage2D:x,compressedTexImage3D:V,texImage2D:Ee,texImage3D:ce,updateUBOMapping:Ie,uniformBlockBinding:_e,texStorage2D:ae,texStorage3D:Me,texSubImage2D:Y,texSubImage3D:te,compressedTexSubImage2D:J,compressedTexSubImage3D:we,scissor:me,viewport:Fe,reset:Xe}}function $_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return d?new OffscreenCanvas(E,x):tr("canvas")}function _(E,x,V){let Y=1,te=de(E);if((te.width>V||te.height>V)&&(Y=V/Math.max(te.width,te.height)),Y<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let J=Math.floor(Y*te.width),we=Math.floor(Y*te.height);u===void 0&&(u=g(J,we));let ae=x?g(J,we):u;return ae.width=J,ae.height=we,ae.getContext("2d").drawImage(E,0,0,J,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+we+")."),ae}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,x,V,Y,te=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let J=x;if(x===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),x===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),x===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),x===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),x===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),x===i.RGBA){let we=te?js:st.getTransfer(Y);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=we===ct?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(E,x){let V;return E?x===null||x===fi||x===Ss?V=i.DEPTH24_STENCIL8:x===wn?V=i.DEPTH32F_STENCIL8:x===Ms&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===fi||x===Ss?V=i.DEPTH_COMPONENT24:x===wn?V=i.DEPTH_COMPONENT32F:x===Ms&&(V=i.DEPTH_COMPONENT16),V}function R(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==$t&&E.minFilter!==vn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function S(E){let x=E.target;x.removeEventListener("dispose",S),L(x),x.isVideoTexture&&h.delete(x)}function A(E){let x=E.target;x.removeEventListener("dispose",A),y(x)}function L(E){let x=n.get(E);if(x.__webglInit===void 0)return;let V=E.source,Y=f.get(V);if(Y){let te=Y[x.__cacheKey];te.usedTimes--,te.usedTimes===0&&b(E),Object.keys(Y).length===0&&f.delete(V)}n.remove(E)}function b(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let V=E.source,Y=f.get(V);delete Y[x.__cacheKey],o.memory.textures--}function y(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let te=0;te<x.__webglFramebuffer[Y].length;te++)i.deleteFramebuffer(x.__webglFramebuffer[Y][te]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let V=E.textures;for(let Y=0,te=V.length;Y<te;Y++){let J=n.get(V[Y]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(V[Y])}n.remove(E)}let C=0;function U(){C=0}function I(){let E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function P(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function F(E,x){let V=n.get(E);if(E.isVideoTexture&&Q(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,E,x);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+x)}function B(E,x){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){j(V,E,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+x)}function W(E,x){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){j(V,E,x);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+x)}function z(E,x){let V=n.get(E);if(E.version>0&&V.__version!==E.version){se(V,E,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+x)}let K={[Lo]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},oe={[$t]:i.NEAREST,[lf]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},pe={[df]:i.NEVER,[vf]:i.ALWAYS,[pf]:i.LESS,[Cl]:i.LEQUAL,[mf]:i.EQUAL,[xf]:i.GEQUAL,[gf]:i.GREATER,[_f]:i.NOTEQUAL};function Ve(E,x){if(x.type===wn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===vn||x.magFilter===_a||x.magFilter===Ir||x.magFilter===ui||x.minFilter===vn||x.minFilter===_a||x.minFilter===Ir||x.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,K[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,K[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,K[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,oe[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,oe[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,pe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===$t||x.minFilter!==Ir&&x.minFilter!==ui||x.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function De(E,x){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",S));let Y=x.source,te=f.get(Y);te===void 0&&(te={},f.set(Y,te));let J=P(x);if(J!==E.__cacheKey){te[J]===void 0&&(te[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),te[J].usedTimes++;let we=te[E.__cacheKey];we!==void 0&&(te[E.__cacheKey].usedTimes--,we.usedTimes===0&&b(x)),E.__cacheKey=J,E.__webglTexture=te[J].texture}return V}function ze(E,x,V){return Math.floor(Math.floor(E/V)/x)}function qe(E,x,V,Y){let J=E.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,V,Y,x.data);else{J.sort((ce,me)=>ce.start-me.start);let we=0;for(let ce=1;ce<J.length;ce++){let me=J[we],Fe=J[ce],Ie=me.start+me.count,_e=ze(Fe.start,x.width,4),Xe=ze(me.start,x.width,4);Fe.start<=Ie+1&&_e===Xe&&ze(Fe.start+Fe.count-1,x.width,4)===_e?me.count=Math.max(me.count,Fe.start+Fe.count-me.start):(++we,J[we]=Fe)}J.length=we+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),Me=i.getParameter(i.UNPACK_SKIP_PIXELS),Ee=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let ce=0,me=J.length;ce<me;ce++){let Fe=J[ce],Ie=Math.floor(Fe.start/4),_e=Math.ceil(Fe.count/4),Xe=Ie%x.width,k=Math.floor(Ie/x.width),he=_e,fe=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,Xe,k,he,fe,V,Y,x.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function j(E,x,V){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);let te=De(E,x),J=x.source;t.bindTexture(Y,E.__webglTexture,i.TEXTURE0+V);let we=n.get(J);if(J.version!==we.__version||te===!0){t.activeTexture(i.TEXTURE0+V);let ae=st.getPrimaries(st.workingColorSpace),Me=x.colorSpace===Zn?null:st.getPrimaries(x.colorSpace),Ee=x.colorSpace===Zn||ae===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let ce=_(x.image,!1,s.maxTextureSize);ce=ye(x,ce);let me=r.convert(x.format,x.colorSpace),Fe=r.convert(x.type),Ie=M(x.internalFormat,me,Fe,x.colorSpace,x.isVideoTexture);Ve(Y,x);let _e,Xe=x.mipmaps,k=x.isVideoTexture!==!0,he=we.__version===void 0||te===!0,fe=J.dataReady,Te=R(x,ce);if(x.isDepthTexture)Ie=v(x.format===ws,x.type),he&&(k?t.texStorage2D(i.TEXTURE_2D,1,Ie,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ie,ce.width,ce.height,0,me,Fe,null));else if(x.isDataTexture)if(Xe.length>0){k&&he&&t.texStorage2D(i.TEXTURE_2D,Te,Ie,Xe[0].width,Xe[0].height);for(let le=0,ie=Xe.length;le<ie;le++)_e=Xe[le],k?fe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,_e.width,_e.height,me,Fe,_e.data):t.texImage2D(i.TEXTURE_2D,le,Ie,_e.width,_e.height,0,me,Fe,_e.data);x.generateMipmaps=!1}else k?(he&&t.texStorage2D(i.TEXTURE_2D,Te,Ie,ce.width,ce.height),fe&&qe(x,ce,me,Fe)):t.texImage2D(i.TEXTURE_2D,0,Ie,ce.width,ce.height,0,me,Fe,ce.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){k&&he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ie,Xe[0].width,Xe[0].height,ce.depth);for(let le=0,ie=Xe.length;le<ie;le++)if(_e=Xe[le],x.format!==un)if(me!==null)if(k){if(fe)if(x.layerUpdates.size>0){let Pe=Fl(_e.width,_e.height,x.format,x.type);for(let Ye of x.layerUpdates){let ft=_e.data.subarray(Ye*Pe/_e.data.BYTES_PER_ELEMENT,(Ye+1)*Pe/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Ye,_e.width,_e.height,1,me,ft)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,_e.width,_e.height,ce.depth,me,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,Ie,_e.width,_e.height,ce.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,_e.width,_e.height,ce.depth,me,Fe,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,Ie,_e.width,_e.height,ce.depth,0,me,Fe,_e.data)}else{k&&he&&t.texStorage2D(i.TEXTURE_2D,Te,Ie,Xe[0].width,Xe[0].height);for(let le=0,ie=Xe.length;le<ie;le++)_e=Xe[le],x.format!==un?me!==null?k?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,_e.width,_e.height,me,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,le,Ie,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?fe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,_e.width,_e.height,me,Fe,_e.data):t.texImage2D(i.TEXTURE_2D,le,Ie,_e.width,_e.height,0,me,Fe,_e.data)}else if(x.isDataArrayTexture)if(k){if(he&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ie,ce.width,ce.height,ce.depth),fe)if(x.layerUpdates.size>0){let le=Fl(ce.width,ce.height,x.format,x.type);for(let ie of x.layerUpdates){let Pe=ce.data.subarray(ie*le/ce.data.BYTES_PER_ELEMENT,(ie+1)*le/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ce.width,ce.height,1,me,Fe,Pe)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,me,Fe,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,ce.width,ce.height,ce.depth,0,me,Fe,ce.data);else if(x.isData3DTexture)k?(he&&t.texStorage3D(i.TEXTURE_3D,Te,Ie,ce.width,ce.height,ce.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,me,Fe,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,ce.width,ce.height,ce.depth,0,me,Fe,ce.data);else if(x.isFramebufferTexture){if(he)if(k)t.texStorage2D(i.TEXTURE_2D,Te,Ie,ce.width,ce.height);else{let le=ce.width,ie=ce.height;for(let Pe=0;Pe<Te;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,Ie,le,ie,0,me,Fe,null),le>>=1,ie>>=1}}else if(Xe.length>0){if(k&&he){let le=de(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Te,Ie,le.width,le.height)}for(let le=0,ie=Xe.length;le<ie;le++)_e=Xe[le],k?fe&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,me,Fe,_e):t.texImage2D(i.TEXTURE_2D,le,Ie,me,Fe,_e);x.generateMipmaps=!1}else if(k){if(he){let le=de(ce);t.texStorage2D(i.TEXTURE_2D,Te,Ie,le.width,le.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Fe,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ie,me,Fe,ce);m(x)&&p(Y),we.__version=J.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function se(E,x,V){if(x.image.length!==6)return;let Y=De(E,x),te=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let J=n.get(te);if(te.version!==J.__version||Y===!0){t.activeTexture(i.TEXTURE0+V);let we=st.getPrimaries(st.workingColorSpace),ae=x.colorSpace===Zn?null:st.getPrimaries(x.colorSpace),Me=x.colorSpace===Zn||we===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Ee=x.isCompressedTexture||x.image[0].isCompressedTexture,ce=x.image[0]&&x.image[0].isDataTexture,me=[];for(let ie=0;ie<6;ie++)!Ee&&!ce?me[ie]=_(x.image[ie],!0,s.maxCubemapSize):me[ie]=ce?x.image[ie].image:x.image[ie],me[ie]=ye(x,me[ie]);let Fe=me[0],Ie=r.convert(x.format,x.colorSpace),_e=r.convert(x.type),Xe=M(x.internalFormat,Ie,_e,x.colorSpace),k=x.isVideoTexture!==!0,he=J.__version===void 0||Y===!0,fe=te.dataReady,Te=R(x,Fe);Ve(i.TEXTURE_CUBE_MAP,x);let le;if(Ee){k&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Xe,Fe.width,Fe.height);for(let ie=0;ie<6;ie++){le=me[ie].mipmaps;for(let Pe=0;Pe<le.length;Pe++){let Ye=le[Pe];x.format!==un?Ie!==null?k?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,0,0,Ye.width,Ye.height,Ie,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,Xe,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,0,0,Ye.width,Ye.height,Ie,_e,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe,Xe,Ye.width,Ye.height,0,Ie,_e,Ye.data)}}}else{if(le=x.mipmaps,k&&he){le.length>0&&Te++;let ie=de(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Xe,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(ce){k?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,me[ie].width,me[ie].height,Ie,_e,me[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Xe,me[ie].width,me[ie].height,0,Ie,_e,me[ie].data);for(let Pe=0;Pe<le.length;Pe++){let ft=le[Pe].image[ie].image;k?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,0,0,ft.width,ft.height,Ie,_e,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,Xe,ft.width,ft.height,0,Ie,_e,ft.data)}}else{k?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ie,_e,me[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Xe,Ie,_e,me[ie]);for(let Pe=0;Pe<le.length;Pe++){let Ye=le[Pe];k?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,0,0,Ie,_e,Ye.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Pe+1,Xe,Ie,_e,Ye.image[ie])}}}m(x)&&p(i.TEXTURE_CUBE_MAP),J.__version=te.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Se(E,x,V,Y,te,J){let we=r.convert(V.format,V.colorSpace),ae=r.convert(V.type),Me=M(V.internalFormat,we,ae,V.colorSpace),Ee=n.get(x),ce=n.get(V);if(ce.__renderTarget=x,!Ee.__hasExternalTextures){let me=Math.max(1,x.width>>J),Fe=Math.max(1,x.height>>J);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,J,Me,me,Fe,x.depth,0,we,ae,null):t.texImage2D(te,J,Me,me,Fe,0,we,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),X(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,te,ce.__webglTexture,0,q(x)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,te,ce.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(E,x,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let Y=x.depthTexture,te=Y&&Y.isDepthTexture?Y.type:null,J=v(x.stencilBuffer,te),we=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=q(x);X(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,J,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,E)}else{let Y=x.textures;for(let te=0;te<Y.length;te++){let J=Y[te],we=r.convert(J.format,J.colorSpace),ae=r.convert(J.type),Me=M(J.internalFormat,we,ae,J.colorSpace),Ee=q(x);V&&X(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,Me,x.width,x.height):X(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,Me,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Me,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),F(x.depthTexture,0);let te=Y.__webglTexture,J=q(x);if(x.depthTexture.format===ls)X(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(x.depthTexture.format===ws)X(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function et(E){let x=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let te=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",te)};Y.addEventListener("dispose",te),x.__depthDisposeCallback=te}x.__boundDepthTexture=Y}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Y=E.texture.mipmaps;Y&&Y.length>0?Ce(x.__webglFramebuffer[0],E):Ce(x.__webglFramebuffer,E)}else if(V){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ue(x.__webglDepthbuffer[Y],E,!1);else{let te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,J)}}else{let Y=E.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Ue(x.__webglDepthbuffer,E,!1);else{let te=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(E,x,V){let Y=n.get(E);x!==void 0&&Se(Y.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&et(E)}function D(E){let x=E.texture,V=n.get(E),Y=n.get(x);E.addEventListener("dispose",A);let te=E.textures,J=E.isWebGLCubeRenderTarget===!0,we=te.length>1;if(we||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,o.memory.textures++),J){V.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer[ae]=[];for(let Me=0;Me<x.mipmaps.length;Me++)V.__webglFramebuffer[ae][Me]=i.createFramebuffer()}else V.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){V.__webglFramebuffer=[];for(let ae=0;ae<x.mipmaps.length;ae++)V.__webglFramebuffer[ae]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(we)for(let ae=0,Me=te.length;ae<Me;ae++){let Ee=n.get(te[ae]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&X(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ae=0;ae<te.length;ae++){let Me=te[ae];V.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ae]);let Ee=r.convert(Me.format,Me.colorSpace),ce=r.convert(Me.type),me=M(Me.internalFormat,Ee,ce,Me.colorSpace,E.isXRRenderTarget===!0),Fe=q(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,me,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,V.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,x);for(let ae=0;ae<6;ae++)if(x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)Se(V.__webglFramebuffer[ae][Me],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Me);else Se(V.__webglFramebuffer[ae],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(x)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ae=0,Me=te.length;ae<Me;ae++){let Ee=te[ae],ce=n.get(Ee),me=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(me=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,ce.__webglTexture),Ve(me,Ee),Se(V.__webglFramebuffer,E,Ee,i.COLOR_ATTACHMENT0+ae,me,0),m(Ee)&&p(me)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ae=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,Y.__webglTexture),Ve(ae,x),x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)Se(V.__webglFramebuffer[Me],E,x,i.COLOR_ATTACHMENT0,ae,Me);else Se(V.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,ae,0);m(x)&&p(ae),t.unbindTexture()}E.depthBuffer&&et(E)}function re(E){let x=E.textures;for(let V=0,Y=x.length;V<Y;V++){let te=x[V];if(m(te)){let J=w(E),we=n.get(te).__webglTexture;t.bindTexture(J,we),p(J),t.unbindTexture()}}}let ne=[],ee=[];function N(E){if(E.samples>0){if(X(E)===!1){let x=E.textures,V=E.width,Y=E.height,te=i.COLOR_BUFFER_BIT,J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(E),ae=x.length>1;if(ae)for(let Ee=0;Ee<x.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let Me=E.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ee=0;Ee<x.length;Ee++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ee]);let ce=n.get(x[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,V,Y,0,0,V,Y,te,i.NEAREST),c===!0&&(ne.length=0,ee.length=0,ne.push(i.COLOR_ATTACHMENT0+Ee),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ne.push(J),ee.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Ee=0;Ee<x.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ee]);let ce=n.get(x[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function q(E){return Math.min(s.maxSamples,E.samples)}function X(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Q(E){let x=o.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function ye(E,x){let V=E.colorSpace,Y=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==Ci&&V!==Zn&&(st.getTransfer(V)===ct?(Y!==un||te!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),x}function de(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=B,this.setTexture3D=W,this.setTextureCube=z,this.rebindTextures=at,this.setupRenderTarget=D,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=X}function J_(i,e){function t(n,s=Zn){let r,o=st.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yl)return i.BYTE;if(n===Ml)return i.SHORT;if(n===Ms)return i.UNSIGNED_SHORT;if(n===xa)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===bs)return i.HALF_FLOAT;if(n===wl)return i.ALPHA;if(n===Tl)return i.RGB;if(n===un)return i.RGBA;if(n===ls)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===Ma)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===El)return i.RG;if(n===Sa)return i.RG_INTEGER;if(n===wa)return i.RGBA_INTEGER;if(n===Pr||n===Lr||n===Dr||n===Ur)if(o===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Ea||n===Aa||n===Ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Ia||n===Pa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ra||n===Ia)return o===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===Ba||n===ka||n===za||n===Va||n===Ha||n===Ga||n===Wa||n===Xa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===La)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ua)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Na)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ba)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ka)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Va)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ha)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xa)return o===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qa||n===Ya||n===Za)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qa)return o===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$a||n===Ja||n===Ka||n===Qa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var K_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bn({vertexShader:K_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Kt(new br(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jl=class extends Wn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new $l,p={},w=t.getContextAttributes(),M=null,v=null,R=[],S=[],A=new ge,L=null,b=new Zt;b.viewport=new Mt;let y=new Zt;y.viewport=new Mt;let C=[b,y],U=new oa,I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let se=R[j];return se===void 0&&(se=new fs,R[j]=se),se.getTargetRaySpace()},this.getControllerGrip=function(j){let se=R[j];return se===void 0&&(se=new fs,R[j]=se),se.getGripSpace()},this.getHand=function(j){let se=R[j];return se===void 0&&(se=new fs,R[j]=se),se.getHandSpace()};function F(j){let se=S.indexOf(j.inputSource);if(se===-1)return;let Se=R[se];Se!==void 0&&(Se.update(j.inputSource,j.frame,l||o),Se.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let j=0;j<R.length;j++){let se=S[j];se!==null&&(S[j]=null,R[j].disconnect(se))}I=null,P=null,m.reset();for(let j in p)delete p[j];e.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),w.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ue=null,Ce=null;w.depth&&(Ce=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=w.stencil?ws:ls,Ue=w.stencil?Ss:fi);let et={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(et),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new An(f.textureWidth,f.textureHeight,{format:un,type:Sn,depthTexture:new ur(f.textureWidth,f.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Se={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new An(d.framebufferWidth,d.framebufferHeight,{format:un,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(j){for(let se=0;se<j.removed.length;se++){let Se=j.removed[se],Ue=S.indexOf(Se);Ue>=0&&(S[Ue]=null,R[Ue].disconnect(Se))}for(let se=0;se<j.added.length;se++){let Se=j.added[se],Ue=S.indexOf(Se);if(Ue===-1){for(let et=0;et<R.length;et++)if(et>=S.length){S.push(Se),Ue=et;break}else if(S[et]===null){S[et]=Se,Ue=et;break}if(Ue===-1)break}let Ce=R[Ue];Ce&&Ce.connect(Se)}}let z=new O,K=new O;function oe(j,se,Se){z.setFromMatrixPosition(se.matrixWorld),K.setFromMatrixPosition(Se.matrixWorld);let Ue=z.distanceTo(K),Ce=se.projectionMatrix.elements,et=Se.projectionMatrix.elements,at=Ce[14]/(Ce[10]-1),D=Ce[14]/(Ce[10]+1),re=(Ce[9]+1)/Ce[5],ne=(Ce[9]-1)/Ce[5],ee=(Ce[8]-1)/Ce[0],N=(et[8]+1)/et[0],q=at*ee,X=at*N,Q=Ue/(-ee+N),ye=Q*-ee;if(se.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ye),j.translateZ(Q),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ce[10]===-1)j.projectionMatrix.copy(se.projectionMatrix),j.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let de=at+Q,E=D+Q,x=q-ye,V=X+(Ue-ye),Y=re*D/E*de,te=ne*D/E*de;j.projectionMatrix.makePerspective(x,V,Y,te,de,E),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function pe(j,se){se===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(se.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let se=j.near,Se=j.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),U.near=y.near=b.near=se,U.far=y.far=b.far=Se,(I!==U.near||P!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),I=U.near,P=U.far),U.layers.mask=j.layers.mask|6,b.layers.mask=U.layers.mask&3,y.layers.mask=U.layers.mask&5;let Ue=j.parent,Ce=U.cameras;pe(U,Ue);for(let et=0;et<Ce.length;et++)pe(Ce[et],Ue);Ce.length===2?oe(U,b,y):U.projectionMatrix.copy(b.projectionMatrix),Ve(j,U,Ue)};function Ve(j,se,Se){Se===null?j.matrix.copy(se.matrixWorld):(j.matrix.copy(Se.matrixWorld),j.matrix.invert(),j.matrix.multiply(se.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(se.projectionMatrix),j.projectionMatrixInverse.copy(se.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=No*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(j){return p[j]};let De=null;function ze(j,se){if(h=se.getViewerPose(l||o),g=se,h!==null){let Se=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Ue=!1;Se.length!==U.cameras.length&&(U.cameras.length=0,Ue=!0);for(let D=0;D<Se.length;D++){let re=Se[D],ne=null;if(d!==null)ne=d.getViewport(re);else{let N=u.getViewSubImage(f,re);ne=N.viewport,D===0&&(e.setRenderTargetTextures(v,N.colorTexture,N.depthStencilTexture),e.setRenderTarget(v))}let ee=C[D];ee===void 0&&(ee=new Zt,ee.layers.enable(D),ee.viewport=new Mt,C[D]=ee),ee.matrix.fromArray(re.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(re.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ne.x,ne.y,ne.width,ne.height),D===0&&(U.matrix.copy(ee.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ue===!0&&U.cameras.push(ee)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let D=u.getDepthInformation(Se[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(Ce&&Ce.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<Se.length;D++){let re=Se[D].camera;if(re){let ne=p[re];ne||(ne=new fr,p[re]=ne);let ee=u.getCameraImage(re);ne.sourceTexture=ee}}}}for(let Se=0;Se<R.length;Se++){let Ue=S[Se],Ce=R[Se];Ue!==null&&Ce!==void 0&&Ce.update(Ue,se,l||o)}De&&De(j,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let qe=new Qf;qe.setAnimationLoop(ze),this.setAnimationLoop=function(j){De=j},this.dispose=function(){}}},Oi=new yn,j_=new ht;function ex(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ll(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,w,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),M=w.envMap,v=w.envMapRotation;M&&(m.envMap.value=M,Oi.copy(v),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),m.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(Oi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,w,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){let v=M.program;n.uniformBlockBinding(w,v)}function l(w,M){let v=s[w.id];v===void 0&&(g(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",m));let R=M.program;n.updateUBOMapping(w,R);let S=e.render.frame;r[w.id]!==S&&(f(w),r[w.id]=S)}function h(w){let M=u();w.__bindingPointIndex=M;let v=i.createBuffer(),R=w.__size,S=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let M=s[w.id],v=w.uniforms,R=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,A=v.length;S<A;S++){let L=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,y=L.length;b<y;b++){let C=L[b];if(d(C,S,b,R)===!0){let U=C.__offset,I=Array.isArray(C.value)?C.value:[C.value],P=0;for(let F=0;F<I.length;F++){let B=I[F],W=_(B);typeof B=="number"||typeof B=="boolean"?(C.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,U+P,C.__data)):B.isMatrix3?(C.__data[0]=B.elements[0],C.__data[1]=B.elements[1],C.__data[2]=B.elements[2],C.__data[3]=0,C.__data[4]=B.elements[3],C.__data[5]=B.elements[4],C.__data[6]=B.elements[5],C.__data[7]=0,C.__data[8]=B.elements[6],C.__data[9]=B.elements[7],C.__data[10]=B.elements[8],C.__data[11]=0):(B.toArray(C.__data,P),P+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,M,v,R){let S=w.value,A=M+"_"+v;if(R[A]===void 0)return typeof S=="number"||typeof S=="boolean"?R[A]=S:R[A]=S.clone(),!0;{let L=R[A];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return R[A]=S,!0}else if(L.equals(S)===!1)return L.copy(S),!0}return!1}function g(w){let M=w.uniforms,v=0,R=16;for(let A=0,L=M.length;A<L;A++){let b=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,C=b.length;y<C;y++){let U=b[y],I=Array.isArray(U.value)?U.value:[U.value];for(let P=0,F=I.length;P<F;P++){let B=I[P],W=_(B),z=v%R,K=z%W.boundary,oe=z+K;v+=K,oe!==0&&R-oe<W.storage&&(v+=R-oe),U.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=W.storage}}}let S=v%R;return S>0&&(v+=R-S),w.__size=v,w.__cache={},this}function _(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ic=class{constructor(e={}){let{canvas:t=yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,R=!1;this._outputColorSpace=rn;let S=0,A=0,L=null,b=-1,y=null,C=new Mt,U=new Mt,I=null,P=new Je(0),F=0,B=t.width,W=t.height,z=1,K=null,oe=null,pe=new Mt(0,0,B,W),Ve=new Mt(0,0,B,W),De=!1,ze=new ps,qe=!1,j=!1,se=new ht,Se=new O,Ue=new Mt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function at(){return L===null?z:1}let D=n;function re(T,H){return t.getContext(T,H)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",le,!1),D===null){let H="webgl2";if(D=re(H,T),D===null)throw re(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ne,ee,N,q,X,Q,ye,de,E,x,V,Y,te,J,we,ae,Me,Ee,ce,me,Fe,Ie,_e,Xe;function k(){ne=new v1(D),ne.init(),Ie=new J_(D,ne),ee=new f1(D,ne,e,Ie),N=new Z_(D,ne),ee.reversedDepthBuffer&&f&&N.buffers.depth.setReversed(!0),q=new b1(D),X=new N_,Q=new $_(D,ne,N,X,ee,Ie,q),ye=new p1(v),de=new x1(v),E=new Cm(D),_e=new h1(D,E),x=new y1(D,E,q,_e),V=new w1(D,x,E,q),ce=new S1(D,ee,Q),ae=new d1(X),Y=new U_(v,ye,de,ne,ee,_e,ae),te=new ex(v,X),J=new O_,we=new G_(ne),Ee=new l1(v,ye,de,N,V,d,c),Me=new q_(v,V,ee),Xe=new tx(D,q,ee,N),me=new u1(D,ne,q),Fe=new M1(D,ne,q),q.programs=Y.programs,v.capabilities=ee,v.extensions=ne,v.properties=X,v.renderLists=J,v.shadowMap=Me,v.state=N,v.info=q}k();let he=new Jl(v,D);this.xr=he,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(B,W,!1))},this.getSize=function(T){return T.set(B,W)},this.setSize=function(T,H,Z=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,W=H,t.width=Math.floor(T*z),t.height=Math.floor(H*z),Z===!0&&(t.style.width=T+"px",t.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(B*z,W*z).floor()},this.setDrawingBufferSize=function(T,H,Z){B=T,W=H,z=Z,t.width=Math.floor(T*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(pe)},this.setViewport=function(T,H,Z,$){T.isVector4?pe.set(T.x,T.y,T.z,T.w):pe.set(T,H,Z,$),N.viewport(C.copy(pe).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(Ve)},this.setScissor=function(T,H,Z,$){T.isVector4?Ve.set(T.x,T.y,T.z,T.w):Ve.set(T,H,Z,$),N.scissor(U.copy(Ve).multiplyScalar(z).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(T){N.setScissorTest(De=T)},this.setOpaqueSort=function(T){K=T},this.setTransparentSort=function(T){oe=T},this.getClearColor=function(T){return T.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,Z=!0){let $=0;if(T){let G=!1;if(L!==null){let ue=L.texture.format;G=ue===wa||ue===Sa||ue===ba}if(G){let ue=L.texture.type,ve=ue===Sn||ue===fi||ue===Ms||ue===Ss||ue===va||ue===ya,Re=Ee.getClearColor(),Ae=Ee.getClearAlpha(),He=Re.r,We=Re.g,Oe=Re.b;ve?(g[0]=He,g[1]=We,g[2]=Oe,g[3]=Ae,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=He,_[1]=We,_[2]=Oe,_[3]=Ae,D.clearBufferiv(D.COLOR,0,_))}else $|=D.COLOR_BUFFER_BIT}H&&($|=D.DEPTH_BUFFER_BIT),Z&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ee.dispose(),J.dispose(),we.dispose(),X.dispose(),ye.dispose(),de.dispose(),V.dispose(),_e.dispose(),Xe.dispose(),Y.dispose(),he.dispose(),he.removeEventListener("sessionstart",Tn),he.removeEventListener("sessionend",Ch),_i.stop()};function fe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let T=q.autoReset,H=Me.enabled,Z=Me.autoUpdate,$=Me.needsUpdate,G=Me.type;k(),q.autoReset=T,Me.enabled=H,Me.autoUpdate=Z,Me.needsUpdate=$,Me.type=G}function le(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ie(T){let H=T.target;H.removeEventListener("dispose",ie),Pe(H)}function Pe(T){Ye(T),X.remove(T)}function Ye(T){let H=X.get(T).programs;H!==void 0&&(H.forEach(function(Z){Y.releaseProgram(Z)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,Z,$,G,ue){H===null&&(H=Ce);let ve=G.isMesh&&G.matrixWorld.determinant()<0,Re=Vd(T,H,Z,$,G);N.setMaterial($,ve);let Ae=Z.index,He=1;if($.wireframe===!0){if(Ae=x.getWireframeAttribute(Z),Ae===void 0)return;He=2}let We=Z.drawRange,Oe=Z.attributes.position,nt=We.start*He,lt=(We.start+We.count)*He;ue!==null&&(nt=Math.max(nt,ue.start*He),lt=Math.min(lt,(ue.start+ue.count)*He)),Ae!==null?(nt=Math.max(nt,0),lt=Math.min(lt,Ae.count)):Oe!=null&&(nt=Math.max(nt,0),lt=Math.min(lt,Oe.count));let wt=lt-nt;if(wt<0||wt===1/0)return;_e.setup(G,$,Re,Z,Ae);let pt,ut=me;if(Ae!==null&&(pt=E.get(Ae),ut=Fe,ut.setIndex(pt)),G.isMesh)$.wireframe===!0?(N.setLineWidth($.wireframeLinewidth*at()),ut.setMode(D.LINES)):ut.setMode(D.TRIANGLES);else if(G.isLine){let ke=$.linewidth;ke===void 0&&(ke=1),N.setLineWidth(ke*at()),G.isLineSegments?ut.setMode(D.LINES):G.isLineLoop?ut.setMode(D.LINE_LOOP):ut.setMode(D.LINE_STRIP)}else G.isPoints?ut.setMode(D.POINTS):G.isSprite&&ut.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))ut.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ke=G._multiDrawStarts,xt=G._multiDrawCounts,rt=G._multiDrawCount,en=Ae?E.get(Ae).bytesPerElement:1,qi=X.get($).currentProgram.getUniforms();for(let tn=0;tn<rt;tn++)qi.setValue(D,"_gl_DrawID",tn),ut.render(ke[tn]/en,xt[tn])}else if(G.isInstancedMesh)ut.renderInstances(nt,wt,G.count);else if(Z.isInstancedBufferGeometry){let ke=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,xt=Math.min(Z.instanceCount,ke);ut.renderInstances(nt,wt,xt)}else ut.render(nt,wt)};function ft(T,H,Z){T.transparent===!0&&T.side===In&&T.forceSinglePass===!1?(T.side=Wt,T.needsUpdate=!0,$r(T,H,Z),T.side=Gn,T.needsUpdate=!0,$r(T,H,Z),T.side=In):$r(T,H,Z)}this.compile=function(T,H,Z=null){Z===null&&(Z=T),p=we.get(Z),p.init(H),M.push(p),Z.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),T!==Z&&T.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let $=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ue=G.material;if(ue)if(Array.isArray(ue))for(let ve=0;ve<ue.length;ve++){let Re=ue[ve];ft(Re,Z,G),$.add(Re)}else ft(ue,Z,G),$.add(ue)}),p=M.pop(),$},this.compileAsync=function(T,H,Z=null){let $=this.compile(T,H,Z);return new Promise(G=>{function ue(){if($.forEach(function(ve){X.get(ve).currentProgram.isReady()&&$.delete(ve)}),$.size===0){G(T);return}setTimeout(ue,10)}ne.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let ot=null;function Fn(T){ot&&ot(T)}function Tn(){_i.stop()}function Ch(){_i.start()}let _i=new Qf;_i.setAnimationLoop(Fn),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(T){ot=T,he.setAnimationLoop(T),T===null?_i.stop():_i.start()},he.addEventListener("sessionstart",Tn),he.addEventListener("sessionend",Ch),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(H),H=he.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,H,L),p=we.get(T,M.length),p.init(H),M.push(p),se.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ze.setFromProjectionMatrix(se,xn,H.reversedDepth),j=this.localClippingEnabled,qe=ae.init(this.clippingPlanes,j),m=J.get(T,w.length),m.init(),w.push(m),he.enabled===!0&&he.isPresenting===!0){let ue=v.xr.getDepthSensingMesh();ue!==null&&vc(ue,H,-1/0,v.sortObjects)}vc(T,H,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(K,oe),et=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,et&&Ee.addToRenderList(m,T),this.info.render.frame++,qe===!0&&ae.beginShadows();let Z=p.state.shadowsArray;Me.render(Z,T,H),qe===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,G=m.transmissive;if(p.setupLights(),H.isArrayCamera){let ue=H.cameras;if(G.length>0)for(let ve=0,Re=ue.length;ve<Re;ve++){let Ae=ue[ve];Ih($,G,T,Ae)}et&&Ee.render(T);for(let ve=0,Re=ue.length;ve<Re;ve++){let Ae=ue[ve];Rh(m,T,Ae,Ae.viewport)}}else G.length>0&&Ih($,G,T,H),et&&Ee.render(T),Rh(m,T,H);L!==null&&A===0&&(Q.updateMultisampleRenderTarget(L),Q.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(v,T,H),_e.resetDefaultState(),b=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],qe===!0&&ae.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function vc(T,H,Z,$){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ze.intersectsSprite(T)){$&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(se);let ve=V.update(T),Re=T.material;Re.visible&&m.push(T,ve,Re,Z,Ue.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ze.intersectsObject(T))){let ve=V.update(T),Re=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ue.copy(ve.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(se)),Array.isArray(Re)){let Ae=ve.groups;for(let He=0,We=Ae.length;He<We;He++){let Oe=Ae[He],nt=Re[Oe.materialIndex];nt&&nt.visible&&m.push(T,ve,nt,Z,Ue.z,Oe)}}else Re.visible&&m.push(T,ve,Re,Z,Ue.z,null)}}let ue=T.children;for(let ve=0,Re=ue.length;ve<Re;ve++)vc(ue[ve],H,Z,$)}function Rh(T,H,Z,$){let G=T.opaque,ue=T.transmissive,ve=T.transparent;p.setupLightsView(Z),qe===!0&&ae.setGlobalState(v.clippingPlanes,Z),$&&N.viewport(C.copy($)),G.length>0&&Zr(G,H,Z),ue.length>0&&Zr(ue,H,Z),ve.length>0&&Zr(ve,H,Z),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Ih(T,H,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new An(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?bs:Sn,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let ue=p.state.transmissionRenderTarget[$.id],ve=$.viewport||C;ue.setSize(ve.z*v.transmissionResolutionScale,ve.w*v.transmissionResolutionScale);let Re=v.getRenderTarget(),Ae=v.getActiveCubeFace(),He=v.getActiveMipmapLevel();v.setRenderTarget(ue),v.getClearColor(P),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),et&&Ee.render(Z);let We=v.toneMapping;v.toneMapping=Yn;let Oe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),qe===!0&&ae.setGlobalState(v.clippingPlanes,$),Zr(T,Z,$),Q.updateMultisampleRenderTarget(ue),Q.updateRenderTargetMipmap(ue),ne.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let lt=0,wt=H.length;lt<wt;lt++){let pt=H[lt],ut=pt.object,ke=pt.geometry,xt=pt.material,rt=pt.group;if(xt.side===In&&ut.layers.test($.layers)){let en=xt.side;xt.side=Wt,xt.needsUpdate=!0,Ph(ut,Z,$,ke,xt,rt),xt.side=en,xt.needsUpdate=!0,nt=!0}}nt===!0&&(Q.updateMultisampleRenderTarget(ue),Q.updateRenderTargetMipmap(ue))}v.setRenderTarget(Re,Ae,He),v.setClearColor(P,F),Oe!==void 0&&($.viewport=Oe),v.toneMapping=We}function Zr(T,H,Z){let $=H.isScene===!0?H.overrideMaterial:null;for(let G=0,ue=T.length;G<ue;G++){let ve=T[G],Re=ve.object,Ae=ve.geometry,He=ve.group,We=ve.material;We.allowOverride===!0&&$!==null&&(We=$),Re.layers.test(Z.layers)&&Ph(Re,H,Z,Ae,We,He)}}function Ph(T,H,Z,$,G,ue){T.onBeforeRender(v,H,Z,$,G,ue),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(v,H,Z,$,T,ue),G.transparent===!0&&G.side===In&&G.forceSinglePass===!1?(G.side=Wt,G.needsUpdate=!0,v.renderBufferDirect(Z,H,$,G,T,ue),G.side=Gn,G.needsUpdate=!0,v.renderBufferDirect(Z,H,$,G,T,ue),G.side=In):v.renderBufferDirect(Z,H,$,G,T,ue),T.onAfterRender(v,H,Z,$,G,ue)}function $r(T,H,Z){H.isScene!==!0&&(H=Ce);let $=X.get(T),G=p.state.lights,ue=p.state.shadowsArray,ve=G.state.version,Re=Y.getParameters(T,G.state,ue,H,Z),Ae=Y.getProgramCacheKey(Re),He=$.programs;$.environment=T.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(T.isMeshStandardMaterial?de:ye).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",ie),He=new Map,$.programs=He);let We=He.get(Ae);if(We!==void 0){if($.currentProgram===We&&$.lightsStateVersion===ve)return Dh(T,Re),We}else Re.uniforms=Y.getUniforms(T),T.onBeforeCompile(Re,v),We=Y.acquireProgram(Re,Ae),He.set(Ae,We),$.uniforms=Re.uniforms;let Oe=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=ae.uniform),Dh(T,Re),$.needsLights=Gd(T),$.lightsStateVersion=ve,$.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.directionalShadowMap.value=G.state.directionalShadowMap,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotShadowMap.value=G.state.spotShadowMap,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMap.value=G.state.pointShadowMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=We,$.uniformsList=null,We}function Lh(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=Cs.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function Dh(T,H){let Z=X.get(T);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function Vd(T,H,Z,$,G){H.isScene!==!0&&(H=Ce),Q.resetTextureUnits();let ue=H.fog,ve=$.isMeshStandardMaterial?H.environment:null,Re=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ci,Ae=($.isMeshStandardMaterial?de:ye).get($.envMap||ve),He=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,We=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Oe=!!Z.morphAttributes.position,nt=!!Z.morphAttributes.normal,lt=!!Z.morphAttributes.color,wt=Yn;$.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(wt=v.toneMapping);let pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ut=pt!==void 0?pt.length:0,ke=X.get($),xt=p.state.lights;if(qe===!0&&(j===!0||T!==y)){let Gt=T===y&&$.id===b;ae.setState($,T,Gt)}let rt=!1;$.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==xt.state.version||ke.outputColorSpace!==Re||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==Ae||$.fog===!0&&ke.fog!==ue||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ae.numPlanes||ke.numIntersection!==ae.numIntersection)||ke.vertexAlphas!==He||ke.vertexTangents!==We||ke.morphTargets!==Oe||ke.morphNormals!==nt||ke.morphColors!==lt||ke.toneMapping!==wt||ke.morphTargetsCount!==ut)&&(rt=!0):(rt=!0,ke.__version=$.version);let en=ke.currentProgram;rt===!0&&(en=$r($,H,G));let qi=!1,tn=!1,Os=!1,vt=en.getUniforms(),cn=ke.uniforms;if(N.useProgram(en.program)&&(qi=!0,tn=!0,Os=!0),$.id!==b&&(b=$.id,tn=!0),qi||y!==T){N.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),vt.setValue(D,"projectionMatrix",T.projectionMatrix),vt.setValue(D,"viewMatrix",T.matrixWorldInverse);let qt=vt.map.cameraPosition;qt!==void 0&&qt.setValue(D,Se.setFromMatrixPosition(T.matrixWorld)),ee.logarithmicDepthBuffer&&vt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&vt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,tn=!0,Os=!0)}if(G.isSkinnedMesh){vt.setOptional(D,G,"bindMatrix"),vt.setOptional(D,G,"bindMatrixInverse");let Gt=G.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),vt.setValue(D,"boneTexture",Gt.boneTexture,Q))}G.isBatchedMesh&&(vt.setOptional(D,G,"batchingTexture"),vt.setValue(D,"batchingTexture",G._matricesTexture,Q),vt.setOptional(D,G,"batchingIdTexture"),vt.setValue(D,"batchingIdTexture",G._indirectTexture,Q),vt.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&vt.setValue(D,"batchingColorTexture",G._colorsTexture,Q));let ln=Z.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&ce.update(G,Z,en),(tn||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,vt.setValue(D,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(cn.envMap.value=Ae,cn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(cn.envMapIntensity.value=H.environmentIntensity),tn&&(vt.setValue(D,"toneMappingExposure",v.toneMappingExposure),ke.needsLights&&Hd(cn,Os),ue&&$.fog===!0&&te.refreshFogUniforms(cn,ue),te.refreshMaterialUniforms(cn,$,z,W,p.state.transmissionRenderTarget[T.id]),Cs.upload(D,Lh(ke),cn,Q)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Cs.upload(D,Lh(ke),cn,Q),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&vt.setValue(D,"center",G.center),vt.setValue(D,"modelViewMatrix",G.modelViewMatrix),vt.setValue(D,"normalMatrix",G.normalMatrix),vt.setValue(D,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Gt=$.uniformsGroups;for(let qt=0,yc=Gt.length;qt<yc;qt++){let xi=Gt[qt];Xe.update(xi,en),Xe.bind(xi,en)}}return en}function Hd(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Gd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,H,Z){let $=X.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),X.get(T.texture).__webglTexture=H,X.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let Z=X.get(T);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0};let Wd=D.createFramebuffer();this.setRenderTarget=function(T,H=0,Z=0){L=T,S=H,A=Z;let $=!0,G=null,ue=!1,ve=!1;if(T){let Ae=X.get(T);if(Ae.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if(Ae.__webglFramebuffer===void 0)Q.setupRenderTarget(T);else if(Ae.__hasExternalTextures)Q.rebindTextures(T,X.get(T.texture).__webglTexture,X.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Oe=T.depthTexture;if(Ae.__boundDepthTexture!==Oe){if(Oe!==null&&X.has(Oe)&&(T.width!==Oe.image.width||T.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(T)}}let He=T.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(ve=!0);let We=X.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(We[H])?G=We[H][Z]:G=We[H],ue=!0):T.samples>0&&Q.useMultisampledRTT(T)===!1?G=X.get(T).__webglMultisampledFramebuffer:Array.isArray(We)?G=We[Z]:G=We,C.copy(T.viewport),U.copy(T.scissor),I=T.scissorTest}else C.copy(pe).multiplyScalar(z).floor(),U.copy(Ve).multiplyScalar(z).floor(),I=De;if(Z!==0&&(G=Wd),N.bindFramebuffer(D.FRAMEBUFFER,G)&&$&&N.drawBuffers(T,G),N.viewport(C),N.scissor(U),N.setScissorTest(I),ue){let Ae=X.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ae.__webglTexture,Z)}else if(ve){let Ae=H;for(let He=0;He<T.textures.length;He++){let We=X.get(T.textures[He]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+He,We.__webglTexture,Z,Ae)}}else if(T!==null&&Z!==0){let Ae=X.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ae.__webglTexture,Z)}b=-1},this.readRenderTargetPixels=function(T,H,Z,$,G,ue,ve,Re=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=X.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae){N.bindFramebuffer(D.FRAMEBUFFER,Ae);try{let He=T.textures[Re],We=He.format,Oe=He.type;if(!ee.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-$&&Z>=0&&Z<=T.height-G&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Re),D.readPixels(H,Z,$,G,Ie.convert(We),Ie.convert(Oe),ue))}finally{let He=L!==null?X.get(L).__webglFramebuffer:null;N.bindFramebuffer(D.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(T,H,Z,$,G,ue,ve,Re=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=X.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ve!==void 0&&(Ae=Ae[ve]),Ae)if(H>=0&&H<=T.width-$&&Z>=0&&Z<=T.height-G){N.bindFramebuffer(D.FRAMEBUFFER,Ae);let He=T.textures[Re],We=He.format,Oe=He.type;if(!ee.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,nt),D.bufferData(D.PIXEL_PACK_BUFFER,ue.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Re),D.readPixels(H,Z,$,G,Ie.convert(We),Ie.convert(Oe),0);let lt=L!==null?X.get(L).__webglFramebuffer:null;N.bindFramebuffer(D.FRAMEBUFFER,lt);let wt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Mf(D,wt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,nt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ue),D.deleteBuffer(nt),D.deleteSync(wt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,Z=0){let $=Math.pow(2,-Z),G=Math.floor(T.image.width*$),ue=Math.floor(T.image.height*$),ve=H!==null?H.x:0,Re=H!==null?H.y:0;Q.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,ve,Re,G,ue),N.unbindTexture()};let Xd=D.createFramebuffer(),qd=D.createFramebuffer();this.copyTextureToTexture=function(T,H,Z=null,$=null,G=0,ue=null){ue===null&&(G!==0?(hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=G,G=0):ue=0);let ve,Re,Ae,He,We,Oe,nt,lt,wt,pt=T.isCompressedTexture?T.mipmaps[ue]:T.image;if(Z!==null)ve=Z.max.x-Z.min.x,Re=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,He=Z.min.x,We=Z.min.y,Oe=Z.isBox3?Z.min.z:0;else{let ln=Math.pow(2,-G);ve=Math.floor(pt.width*ln),Re=Math.floor(pt.height*ln),T.isDataArrayTexture?Ae=pt.depth:T.isData3DTexture?Ae=Math.floor(pt.depth*ln):Ae=1,He=0,We=0,Oe=0}$!==null?(nt=$.x,lt=$.y,wt=$.z):(nt=0,lt=0,wt=0);let ut=Ie.convert(H.format),ke=Ie.convert(H.type),xt;H.isData3DTexture?(Q.setTexture3D(H,0),xt=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Q.setTexture2DArray(H,0),xt=D.TEXTURE_2D_ARRAY):(Q.setTexture2D(H,0),xt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let rt=D.getParameter(D.UNPACK_ROW_LENGTH),en=D.getParameter(D.UNPACK_IMAGE_HEIGHT),qi=D.getParameter(D.UNPACK_SKIP_PIXELS),tn=D.getParameter(D.UNPACK_SKIP_ROWS),Os=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,pt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,He),D.pixelStorei(D.UNPACK_SKIP_ROWS,We),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);let vt=T.isDataArrayTexture||T.isData3DTexture,cn=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let ln=X.get(T),Gt=X.get(H),qt=X.get(ln.__renderTarget),yc=X.get(Gt.__renderTarget);N.bindFramebuffer(D.READ_FRAMEBUFFER,qt.__webglFramebuffer),N.bindFramebuffer(D.DRAW_FRAMEBUFFER,yc.__webglFramebuffer);for(let xi=0;xi<Ae;xi++)vt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,X.get(T).__webglTexture,G,Oe+xi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,X.get(H).__webglTexture,ue,wt+xi)),D.blitFramebuffer(He,We,ve,Re,nt,lt,ve,Re,D.DEPTH_BUFFER_BIT,D.NEAREST);N.bindFramebuffer(D.READ_FRAMEBUFFER,null),N.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||X.has(T)){let ln=X.get(T),Gt=X.get(H);N.bindFramebuffer(D.READ_FRAMEBUFFER,Xd),N.bindFramebuffer(D.DRAW_FRAMEBUFFER,qd);for(let qt=0;qt<Ae;qt++)vt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ln.__webglTexture,G,Oe+qt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ln.__webglTexture,G),cn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Gt.__webglTexture,ue,wt+qt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Gt.__webglTexture,ue),G!==0?D.blitFramebuffer(He,We,ve,Re,nt,lt,ve,Re,D.COLOR_BUFFER_BIT,D.NEAREST):cn?D.copyTexSubImage3D(xt,ue,nt,lt,wt+qt,He,We,ve,Re):D.copyTexSubImage2D(xt,ue,nt,lt,He,We,ve,Re);N.bindFramebuffer(D.READ_FRAMEBUFFER,null),N.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else cn?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(xt,ue,nt,lt,wt,ve,Re,Ae,ut,ke,pt.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(xt,ue,nt,lt,wt,ve,Re,Ae,ut,pt.data):D.texSubImage3D(xt,ue,nt,lt,wt,ve,Re,Ae,ut,ke,pt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ue,nt,lt,ve,Re,ut,ke,pt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ue,nt,lt,pt.width,pt.height,ut,pt.data):D.texSubImage2D(D.TEXTURE_2D,ue,nt,lt,ve,Re,ut,ke,pt);D.pixelStorei(D.UNPACK_ROW_LENGTH,rt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,en),D.pixelStorei(D.UNPACK_SKIP_PIXELS,qi),D.pixelStorei(D.UNPACK_SKIP_ROWS,tn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Os),ue===0&&H.generateMipmaps&&D.generateMipmap(xt),N.unbindTexture()},this.initRenderTarget=function(T){X.get(T).__webglFramebuffer===void 0&&Q.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Q.setTextureCube(T,0):T.isData3DTexture?Q.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Q.setTexture2DArray(T,0):Q.setTexture2D(T,0),N.unbindTexture()},this.resetState=function(){S=0,A=0,L=null,N.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};function rc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ct,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=id(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let g=id(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function id(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Dt(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function sd(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let w=0,M=a.length;w<M;w++){let v=a[w],R=i.attributes[v];c[v]=new R.constructor(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized);let S=i.morphAttributes[v];S&&(l[v]||(l[v]=[]),S.forEach((A,L)=>{let b=new A.array.constructor(A.count*A.itemSize);l[v][L]=new A.constructor(b,A.itemSize,A.normalized)}))}let d=e*.5,g=Math.log10(1/e),_=Math.pow(10,g),m=d*_;for(let w=0;w<r;w++){let M=n?n.getX(w):w,v="";for(let R=0,S=a.length;R<S;R++){let A=a[R],L=i.getAttribute(A),b=L.itemSize;for(let y=0;y<b;y++)v+=`${~~(L[u[y]](M)*_+m)},`}if(v in t)h.push(t[v]);else{for(let R=0,S=a.length;R<S;R++){let A=a[R],L=i.getAttribute(A),b=i.morphAttributes[A],y=L.itemSize,C=c[A],U=l[A];for(let I=0;I<y;I++){let P=u[I],F=f[I];if(C[F](o,L[P](M)),b)for(let B=0,W=b.length;B<W;B++)U[B][F](o,b[B][P](M))}}t[v]=o,h.push(o),o++}}let p=i.clone();for(let w in i.attributes){let M=c[w];if(p.setAttribute(w,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),w in l)for(let v=0;v<l[w].length;v++){let R=l[w][v];p.morphAttributes[w][v]=new R.constructor(R.array.slice(0,o*R.itemSize),R.itemSize,R.normalized)}}return p.setIndex(h),p}function oc(i){i.deleteAttribute("uv"),i.index||(i=sd(i));let e=i.attributes.position,t=new O,n=new O,s=new O,r=[],o=new Map;for(let c=0;c<i.index.count;c+=3){let l=[0,1,2].map(f=>i.index.getX(c+f));[t,n,s].forEach((f,d)=>f.fromBufferAttribute(e,l[d]));let h=n.sub(t).cross(s.sub(t)),u=h.length();if(!(u<1e-9||h.z/u<-.2))for(let f of l)o.has(f)||o.set(f,o.size),r.push(o.get(f))}let a=new Ct;for(let[c,{array:l,itemSize:h}]of Object.entries(i.attributes)){let u=new Float32Array(o.size*h);for(let[f,d]of o)for(let g=0;g<h;g++)u[d*h+g]=l[f*h+g];a.setAttribute(c,new Dt(u,h))}return a.setIndex(r),a}function zi(){let i=[];function e(t,n,s=0,r=0,o=0,a=0){t.rotateZ(a).translate(s,r,o),t=oc(t);let c=new Je(n),l=new Float32Array(t.attributes.position.count*3);for(let h=0;h<l.length;h+=3)c.toArray(l,h);t.setAttribute("color",new Dt(l,3)),i.push(t)}return{add:e,oval(t,n,s,r,o,a,c,l=0,h=10){e(new Sr(1,h,Math.ceil(h*.65)).scale(r,o,a),c,t,n,s,l)},puff(t,n,s=0,r=.012,o=.02,a=2){let c=new vs(t.map(([l,h])=>new ge(l,h)));e(new Mr(c,{depth:o,bevelSize:r,bevelThickness:.016,bevelSegments:a,curveSegments:1}),n,0,0,s)},done:()=>rc(i)}}var nx=[16762150,16773286,9065492],ix=[[16776950,16758062,15324846],[16765920,15231119,16775926],[16751222,16770767,16775920],[15886928,16774882,16775920],[15891251,16758629,16775920],[16777215,15004415,7182294],[16770172,16775375,6179747]],jl=(i,e=50)=>Array.from({length:e},(t,n)=>{let s=n/e*2*Math.PI,r=i(s);return[Math.sin(s)*r,Math.cos(s)*r]}),sx=i=>[...i,...i.slice(1,-1).reverse().map(([e,t])=>[-e,t])],ac=(i,e)=>{for(let t=0;t<i;t++)e(t*2*Math.PI/i,t)},rx=[function(e,[t,n,s]){ac(8,r=>{let o=-Math.sin(r),a=Math.cos(r);e.oval(o*.17,a*.17,0,.083,.133,.02,s,r,7),e.oval(o*.17,a*.17,.03,.067,.116,.032,t,r,7)}),e.oval(0,0,.055,.09,.09,.055,n,0,12)},function(e,[t,n,s]){let r=jl(o=>{let a=Math.abs(((o*5/(2*Math.PI)+.5)%1+1)%1-.5)*2;return .285*(.42+.58*Math.sqrt(Math.max(0,1-a*a)))-.05*Math.exp(-((a/.16)**2))},50);e.puff(r,s,-.02,.032,.02,1),e.puff(r,t,.012),ac(5,o=>e.oval(-Math.sin(o)*.095,Math.cos(o)*.095,.06,.014,.058,.012,n,o,6)),e.oval(0,0,.058,.038,.038,.025,n,0,8)},function(e,[t,n,s]){let r=jl(o=>.2+.085*Math.cos(5*o)+.018*Math.cos(10*o),40);e.puff(r,s,-.02,.034,.02,1),e.puff(r,t,.012,.02),ac(5,o=>[.07,.135,.195].forEach((a,c)=>e.oval(-Math.sin(o)*a,Math.cos(o)*a,.056,.021-c*.004,.021-c*.004,.014,n,0,6))),e.oval(0,0,.056,.024,.024,.016,n,0,6)},function(e,[t,n,s]){let r=Array.from({length:25},(c,l)=>{let h=Math.PI*(l/24);return[-Math.cos(h)*.27,Math.sin(h)*.25-.01]}),o=Array.from({length:11},(c,l)=>{let h=Math.PI*((l+1)/12);return[Math.cos(h)*.27,-Math.sin(h)*.045-.01]}),a=[[-.075,0],[.075,0],[.085,-.12],[.105,-.2],[.05,-.245],[-.05,-.245],[-.105,-.2],[-.085,-.12]];e.puff([...r,...o],s,-.03,.034,.02,1),e.puff(a,s,-.03,.034,.02,1),e.puff(a,s===16775920?15982528:n,.004,.008),e.puff([...r,...o],t,.02,.014);for(let[c,l,h]of[[-.13,.075,.042],[.03,.15,.05],[.15,.06,.036],[.015,.035,.028]])e.oval(c,l,.066,h,h*.92,.016,n,0,8)},function(e,[t,n,s]){let r=sx([[0,1],[.15,.7],[.31,.79],[.24,.37],[.43,.57],[.51,.45],[.83,.51],[.73,.28],[.86,.2],[.46,-.12],[.5,-.29],[.06,-.24],[.05,-.62],[0,-.62]]).map(([o,a])=>[o*.3,a*.3-.03]);e.puff(r,s,-.02,.03,.02,1),e.puff(r,t,.012,.007);for(let[o,a,c,l]of[[0,.07,.26,0],[-.07,.02,.17,.98],[.07,.02,.17,-.98]])e.add(new Mn(.012,c,.012),n,o,a,.052,l)},function(e,[t,n,s]){let r=(o,a,c,l,h,u,f)=>e.add(new Mn(o,a,.03),c,l,h,u,f);for(let[o,a,c]of[[.05,s,-.01],[0,t,.03]])ac(6,l=>{let h=-Math.sin(l),u=Math.cos(l);r(.044+o,.29+o*.7,a,h*.145,u*.145,c,l);for(let f of[-1,1]){let d=l+f*.86;r(.036+o,.105+o*.7,a,h*.17-Math.sin(d)*.045,u*.17+Math.cos(d)*.045,c,d)}});e.oval(0,0,.035,.062,.062,.03,n,0,8)},function(e,[t,n,s]){let r=jl(o=>.285-.155*(Math.abs(((o*5/(2*Math.PI)+.5)%1+1)%1-.5)*2)**.82,20);e.puff(r,s,-.02,.034,.02,1),e.puff(r,t,.012,.02),e.oval(-.045,.05,.052,.035,.024,.012,n,.7,7)}];function rd(i,e=!1){let t=zi();return rx[i-5](t,e?nx:ix[i-5]),t.done()}var cc=i=>i===8||i===9;var th=[{fur:16772562,stripe:12147244},{fur:16755529,stripe:12147244},{fur:10728393,stripe:6057355},{fur:5984351,stripe:5984351,mask:!0},{fur:12684641,stripe:7816744}],eh=16773852,lc=4531486,Vi=[.156,.005,.268];function od({fur:i,stripe:e,mask:t}){let{add:n,oval:s,done:r}=zi();s(0,-.026,0,.399,.333,.292,i,0,24),t?s(0,-.105,.118,.288,.212,.194,eh,0,18):s(0,-.13,.173,.245,.178,.122,eh,0,16),s(0,.25,.151,.032,.071,.025,e);for(let o of[-1,1]){n(new gs(.165,.34,12).scale(1,1,.8),i,o*.244,.233,-.025,-o*.36),n(new gs(.091,.185,12).scale(1,1,.45),16749458,o*.26,.245,.06,-o*.36),s(o*.087,.255,.138,.024,.056,.022,e,-o*.28),s(o*.237,-.069,.224,.062,.034,t?.034:.019,16483713,-o*.22),s(o*.175,-.316,.166,.095,.077,.09,eh);let a=new ci(new O(0,-.064,.311),new O(o*.033,-.131,.315),new O(o*.079,-.077,.306));n(new Ii(a,9,.011,5,!1),lc)}return s(0,-.052,.309,.033,.021,.014,lc),r()}function ad(){let{oval:i,done:e}=zi();return i(0,0,0,.049,.059,.035,lc,0,12),i(-.014,.021,.031,.017,.017,.009,16777215),e()}function cd(){let{add:i,done:e}=zi(),t=new ci(new O(-.056,-.022,0),new O(0,.066,.012),new O(.056,-.022,0));return i(new Ii(t,8,.0135,5,!1),lc),e()}function ld(){let{add:i,oval:e,done:t}=zi(),n=new xs([[0,0,0],[.13,-.005,0],[.215,.075,.01],[.2,.19,.02]].map(s=>new O(...s)));return i(new Ii(n,10,.046,7,!1),16777215),e(.2,.195,.02,.047,.047,.046,16777215,0,7),t()}var Fr=new O;function fn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Fr.copy(e),Fr[n]=0,Fr.normalize();let l=.5*o/(o+a),h=1-Fr.angleTo(i)/c;return Math.sign(Fr[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Or=class i extends Mn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new O,l=new O,h=new O(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new O,m=.5/o;for(let p=0,w=0;p<u.length;p+=3,w+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:_.set(1,0,0),d[w+0]=fn(_,l,"z","y",r,n),d[w+1]=1-fn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[w+0]=1-fn(_,l,"z","y",r,n),d[w+1]=1-fn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[w+0]=1-fn(_,l,"x","z",r,e),d[w+1]=fn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[w+0]=1-fn(_,l,"x","z",r,e),d[w+1]=1-fn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[w+0]=1-fn(_,l,"x","y",r,e),d[w+1]=1-fn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[w+0]=fn(_,l,"x","y",r,e),d[w+1]=1-fn(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var hc=[16749448,8117170,16767589,8571391,12951807,16755682,12050265,16753744,8426479,6216674,15058343],dt=matchMedia("(prefers-reduced-motion: reduce)").matches,nh=Math.PI;function ox(){return oc(rc([-1,1].map(i=>new Or(.46,.078,.064,1,.032).rotateZ(i*nh/4))))}var ax=(i=0)=>({x:i,v:0,to:i}),cx=i=>Math.abs(i.to-i.x)>.002||Math.abs(i.v)>.02;function lx(i,e,t,n){i.v+=((i.to-i.x)*e-i.v*t)*n,i.x+=i.v*n}var hd=[["size",250,21],["lift",450,13.5],["mark",430,20],["flower",260,15],["spin",150,12],["kit",300,14.5]];function ud(i){let e=document.createElement("canvas");i.append(e);let t=e.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"low-power"});if(!t)return hx(e);let n=new ic({canvas:e,context:t,antialias:!0});n.setClearColor(9791831);let s=new lr,r=new Li(-1,1,1,-1,.1,40);r.position.z=12;let o=new Cr(16774366,2.05);o.position.set(-4,7,5),s.add(o,new Ar(16775935,16768207,1.95));let a=[];function c(N,q,X=!1,Q=16777215){let ye=new wr({color:Q,vertexColors:X,shininess:30,specular:3158065}),de=new hr(N,ye,q);return de.frustumCulled=!1,de.instanceMatrix.setUsage(Rl),s.add(de),a.push(de),de}let l=c(oc(new Or(.976,.976,.33,2,.133)),121),h=c(ox(),121),u=c(new ms(.305,24),121),f=c(new ms(.386,20).scale(1,.89,1),121,!1,6768174);f.material.transparent=!0,f.material.opacity=.29;let d=[c(new Ct,121,!0),c(new Ct,121,!0)],g=th.map(N=>c(od(N),11,!0)),_=c(ad(),22,!0),m=c(cd(),22,!0),p=c(ld(),11,!0),w=new Bt,M=new Je,v=new Je(16777215),R=new ht;function S(N,q,X,Q,ye,de,E,x=0,V=0){return w.position.set(q,X,Q),w.scale.set(ye,de,E),w.rotation.set(x,0,V),w.updateMatrix(),N.setMatrixAt(N.count++,w.matrix),w.matrix}let A=new ht;function L(N,q,X,Q,ye,de,E){w.position.set(q,X,Q),w.scale.set(ye,de,1),w.rotation.set(0,0,E),w.updateMatrix(),N.setMatrixAt(N.count++,R.multiplyMatrices(A,w.matrix))}let b=0,y,C=[],U=[],I=!1,P=0,F=-1,B=-1,W=-1,z=0,K=!1,oe,pe,Ve,De={x:0,y:0,to:[0,0],pull:0,want:0};function ze(){I||(I=!0,P=performance.now()),ro(Ue)}function qe(N,q){if(dt||!(N>0)){q(),ze();return}U.push({at:performance.now()+N,fn:q}),ze()}let j=(N,q)=>{dt||(N.lift.v+=q*21)};function se(N,q){N.happy=Math.max(N.happy,performance.now()+q),qe(q+20,()=>{})}function Se(N){let q=Math.max(0,Math.min(.05,(N-P)/1e3));if(P=N,U.length){let E=U.filter(x=>x.at<=N);E.length&&(U=U.filter(x=>x.at>N),E.forEach(x=>x.fn()))}let X=W>=0,Q=Math.max(1,Math.ceil(q*240)),ye=q/Q;for(let E of C){E.lift.to=E.i===B?-.1:E.i===F?.026:0;for(let[x,V,Y]of hd){let te=E[x];if(!cx(te)){te.x=te.to,te.v=0;continue}if(dt){te.x=te.to,te.v=0;continue}for(let J=0;J<Q;J++)lx(te,V,Y,ye);X=!0}E.glow>.012?(E.glow*=Math.exp(-q*4.6),X=!0):E.glow=0,E.blink&&N-E.blink<190?X=!0:E.blink=0}let de=1-Math.exp(-q*13);for(let[E,x]of[["x",De.to[0]],["y",De.to[1]],["pull",De.want]]){let V=x-De[E];De[E]+=dt?V:V*de,Math.abs(V)>.012&&(X=!0)}return z=z>.02?z*Math.exp(-q*.34):0,X||z>0}function Ue(N){if(I=!1,!b)return;let q=Se(N);for(let X of a)X.count=0;for(let X of C){let{x:Q,y:ye,lift:de,size:E}=X,x=Math.max(-.3,Math.min(.5,de.x)),V=Math.max(.001,E.x),Y=z&&X.open?Math.sin(N*.0021+X.x*.9+X.y*.6)*z:0;M.setHex(hc[X.color]).multiplyScalar(1+x*1.1).lerp(v,Math.min(.6,X.glow*.44)),l.setColorAt(l.count,M),S(l,Q,ye+x*.32-.025,x,(1+x*.21)*V,(1+x*.28)*V,1,-.127);let te=Math.max(0,X.mark.x)*V;if(te>.02&&X.shown){let ae=X.cat,Me=(ae?.51:1+x*1.1)*te,Ee=ae?.31:0,ce=Q+Ee,me=ye+x*.36+Ee,Fe=(ae?1:.35)+x;X.shown!==Tt.pencil&&(u.setColorAt(u.count,M.setHex(X.shown===Tt.gold?6437654:16776690)),S(u,ce,me,Fe-.045,Me,Me,1)),h.setColorAt(h.count,M.setHex(X.shown)),S(h,ce,me,Fe,Me,Me,1,0,x+(1-Math.min(1,X.mark.x))*-1.3)}let J=Math.max(0,X.flower.x)*V;if(J>.02){let ae=J*X.scale*(1+x*.7);S(f,Q+.012,ye-.03+x*.2,.262+Math.max(0,x),ae*.76,ae*.76,1),S(d[+X.golden],Q,ye+x*.36,.34+x,ae,ae,1,-.1,X.turn+X.spin.x+Y*.16)}let we=Math.max(0,X.kit.x)*V;if(we>.02){let ae=X.i===W,Me=Math.max(0,x),Ee=ae&&!dt?Math.sin(N*.17)*.007:0;S(f,Q,ye-.064,.255+x,(.98-Me*.7)*we,(.98-Me*.7)*we,1),A.copy(S(g[X.coat],Q+Ee,ye+.042+Me*.55,.555+Me,(1-x*.62)*we,(1+x*.85)*we,we,-.105,x*(X.i%2?.8:-.8)));let ce=ae?Math.sin(N*.0085)*.42:z?Math.sin(N*.005+X.i)*.3*z:x*1.6;p.setColorAt(p.count,M.setHex(th[X.coat].fur)),L(p,.2,-.235,-.06,1,1,ce);let me=ae||N<X.happy,Fe=me||K,Ie=De.x-Q,_e=De.y-ye,Xe=Math.max(.8,Math.hypot(Ie,_e)),k=Ie/Xe*.034*De.pull,he=_e/Xe*.027*De.pull,fe=X.blink?Math.sin(nh*Math.min(1,(N-X.blink)/190)):0;for(let Te of[-1,1])Fe?L(m,Te*Vi[0],Vi[1]+(me?0:-.012),Vi[2]+.036,1,me?1:-.8,0):L(_,Te*Vi[0]+k,Vi[1]+he,Vi[2],1,1-.93*fe,0)}}for(let X of a)X.instanceMatrix.needsUpdate=!0,X.instanceColor&&(X.instanceColor.needsUpdate=!0);if(n.render(s,r),I)return!0;if(q)return I=!0;U.length&&(clearTimeout(Ve),Ve=setTimeout(ze,Math.max(0,Math.min(...U.map(X=>X.at))-performance.now())))}function Ce(){clearTimeout(pe),!dt&&(pe=setTimeout(()=>{let N=C.filter(q=>q.cat);N.length&&!document.hidden&&!K&&(N[Math.floor(Math.random()*N.length)].blink=performance.now(),!De.want&&Math.random()<.35&&(De.to=[(Math.random()-.5)*b*2,(Math.random()-.5)*b*2],De.want=.75,setTimeout(()=>{De.want===.75&&(De.want=0,ze())},950)),ze()),K||Ce()},2400+Math.random()*3600))}function et(){clearTimeout(oe),K&&(K=!1,ze()),Ce(),oe=setTimeout(at,75e3)}function at(){clearTimeout(oe),clearTimeout(pe),K=!0,De.want=0,ze()}function D(N,q){q&&!N.ink?(N.mark.x=dt?1:.3,N.glow=Math.max(N.glow,.35)):q&&N.ink&&(dt||(N.mark.v+=9,N.glow=1,j(N,.13))),N.ink=q,q&&(N.shown=q),N.mark.to=q&&!N.open?1:0}function re(N,q,X){N.open=q,N.golden=N.ink===Tt.gold,N.flower.to=q?1:0,N.mark.to=N.ink&&!q?1:0,!(!q||dt)&&(N.spin.x=cc(y)?-.6:-2.1,X||(N.glow=.9,j(N,.17)))}function ne(N,q,X){N.cat=q,N.kit.to=q?1:0,!(!q||dt||X)&&(N.kit.x=.25,se(N,1500))}new ResizeObserver(()=>{let N=Math.min(1200,Math.round(i.clientWidth*Math.min(2,devicePixelRatio)));n.setSize(N,N,!1),ze()}).observe(i),e.addEventListener("webglcontextrestored",ze);let ee=(N,q)=>Math.hypot(q%b-N%b,Math.floor(q/b)-Math.floor(N/b));return{reset(N,q){b=N.length,U=[],B=F=W=-1,z=0,De.want=0,r.right=r.top=b/2+.032,r.left=r.bottom=-r.top,r.updateProjectionMatrix(),y!==b&&(y=b,d.forEach((X,Q)=>{X.geometry.dispose(),X.geometry=rd(b,!!Q)})),C=N.flat().map((X,Q)=>{let ye=Math.sin(Q*127.1+b*311.7)*43758.5453,de=ye-Math.floor(ye),E={i:Q,color:X,x:Q%b-(b-1)/2,y:(b-1)/2-Math.floor(Q/b),coat:q[Q]||0,ink:0,shown:0,open:!1,golden:!1,cat:!1,happy:0,glow:0,blink:0,wantInk:0,wantOpen:!1,wantCat:!1,turn:cc(b)?(de-.5)*.36:de*2*nh,scale:.95+de*.1};for(let[x]of hd)E[x]=ax();return qe((Q%b+Math.floor(Q/b))*26,()=>{E.size.to=1,E.lift.v+=dt?0:2.4}),E}),et(),ze()},paint(N,q,X=new Set,Q=()=>0,ye=!1){C.forEach((de,E)=>{let x=N[E]===2,V=q[E],Y=X.has(E);x!==de.wantCat&&(de.wantCat=x,ne(de,x,ye)),V!==de.wantInk&&(de.wantInk=V,qe(Q(E,"ink"),()=>{de.wantInk===V&&D(de,V)})),Y!==de.wantOpen&&(de.wantOpen=Y,qe(Q(E,"open"),()=>{de.wantOpen===Y&&re(de,Y,ye)}))}),ze()},focus(N,q){(F!==N||B!==q)&&(F=N,B=q,ze())},look(N,q){N===void 0?De.want=0:(De.to=[N*b-b/2,b/2-q*b],De.want=1),ze()},pop(N,q=.24,X=0){let Q=C[N];if(Q){if(j(Q,q),Q.glow=Math.max(Q.glow,q*1.7),X&&!dt)for(let ye of C){let de=ee(N,ye.i);de&&de<X&&qe(de*48,()=>j(ye,q*.32/de))}ze()}},twirl(N){let q=C[N];!q||dt||(q.spin.v+=cc(y)?7:16,j(q,.2),q.glow=Math.max(q.glow,.5),ze())},beam(N,q,X=0){if(!dt)for(let Q of q)qe(X+ee(N,Q)*46,()=>{C[Q].glow=Math.max(C[Q].glow,.85),j(C[Q],.05)})},hop(N,q=0,X=.42,Q=0){let ye=C[N];qe(q,()=>{j(ye,X),Q&&se(ye,Q)})},pet(N){W!==N&&(W=N,ze())},breeze(){dt||(z=1,ze())},stir:et,nap:at}}function hx(i){let e=i.getContext("2d"),t="\u2741\u273F\u2605\u2663\u2767\u2744\u2726";i.width=i.height=960;let n,s,r=()=>{};return{reset(o,a){n=o,s=a},paint(o,a,c=new Set){let l=n.length,h=960/l;e.textAlign="center",e.textBaseline="middle",n.flat().forEach((u,f)=>{let d=f%l*h,g=Math.floor(f/l)*h;if(e.font="bold "+h*.6+"px sans-serif",e.fillStyle="#"+hc[u].toString(16).padStart(6,"0"),e.beginPath(),e.roundRect(d+2,g+2,h-4,h-4,h*.12),e.fill(),o[f]===2)e.fillText(s[f]?"\u{1F638}":"\u{1F63A}",d+h/2,g+h/2);else if(c.has(f)){e.fillStyle=a[f]===Tt.gold?"#ffd23e":"#fffdf2",e.strokeStyle="#6b4a36",e.lineWidth=h*.05,e.lineJoin="round",e.strokeText(t[l-5],d+h/2,g+h/2),e.fillText(t[l-5],d+h/2,g+h/2);return}a[f]&&(e.save(),e.translate(d+h*(o[f]===2?.81:.5),g+h*(o[f]===2?.19:.5)),o[f]===2&&e.scale(.54,.54),a[f]!==Tt.pencil&&(e.fillStyle=a[f]===Tt.gold?"#623b16":"#fffdf2",e.beginPath(),e.arc(0,0,h*.31,0,Math.PI*2),e.fill()),e.fillStyle="#"+a[f].toString(16).padStart(6,"0"),e.fillText("\xD7",0,0),e.restore())})},focus:r,look:r,pop:r,twirl:r,beam:r,hop:r,pet:r,breeze:r,stir:r,nap:r}}var fd={"5":{tall:[["smoke",.2632,.1152,.1708],["sails",.7896,.1336,.0661]],wide:[["smoke",.1909,.1929,.1672],["sails",.8152,.1789,.0775]]},"6":{tall:[["steam",.5257,.8363,.3237]],wide:[["steam",.2209,.6948,.1699]]},"7":{tall:[["beam",.2291,.0939,.028]],wide:[["beam",.8235,.1045,.0215]]},"8":{tall:[["smoke",.2673,.1062,.2021],["smoke",.7537,.1285,.1213],["smoke",.512,.1562,.0502],["bulb",-.0143,.106,.007],["bulb",.0155,.1105,.007],["bulb",.0449,.1152,.007],["bulb",.0742,.12,.007],["bulb",.1041,.1244,.007],["bulb",.1349,.1281,.007],["bulb",.1673,.1308,.007],["bulb",.2017,.1321,.007],["bulb",.2387,.1314,.007],["bulb",.2778,.1289,.007],["bulb",.3185,.1253,.007],["bulb",.3601,.1211,.007],["bulb",.4019,.1171,.007],["bulb",.4433,.1139,.007],["bulb",.4836,.1122,.007],["bulb",.5226,.1125,.007],["bulb",.5612,.1149,.007],["bulb",.5996,.1187,.007],["bulb",.6375,.1231,.007],["bulb",.675,.1276,.007],["bulb",.712,.1313,.007],["bulb",.7484,.1337,.007],["bulb",.7842,.1339,.007],["bulb",.8191,.1322,.007],["bulb",.8531,.1289,.007],["bulb",.8865,.1245,.007],["bulb",.9196,.1193,.007],["bulb",.9524,.1139,.007],["bulb",.9853,.1085,.007],["bulb",1.0184,.1036,.007],["lamp",.6204,.8962,.0181]],wide:[["smoke",.2498,.155,.1877],["smoke",.8288,.2745,.1101],["smoke",.7128,.3395,.0549],["smoke",.371,.3473,.0449],["bulb",.0709,.216,.0045],["bulb",.0934,.2256,.0045],["bulb",.1163,.2339,.0045],["bulb",.1396,.2404,.0045],["bulb",.1636,.2448,.0045],["bulb",.1883,.2462,.0045],["bulb",.2138,.2445,.0045],["bulb",.2399,.2404,.0045],["bulb",.2664,.2348,.0045],["bulb",.2932,.2284,.0045],["bulb",.32,.2219,.0045],["bulb",.3468,.2163,.0045],["bulb",.3732,.2122,.0045],["bulb",.3992,.2105,.0045],["bulb",.4248,.2114,.0045],["bulb",.4504,.2144,.0045],["bulb",.476,.2188,.0045],["bulb",.5013,.224,.0045],["bulb",.5266,.2295,.0045],["bulb",.5515,.2347,.0045],["bulb",.5763,.2389,.0045],["bulb",.6007,.2417,.0045],["bulb",.6247,.2424,.0045],["bulb",.6483,.2415,.0045],["bulb",.6713,.2394,.0045],["bulb",.694,.2363,.0045],["bulb",.7164,.2324,.0045],["bulb",.7388,.2279,.0045],["bulb",.7612,.2231,.0045],["bulb",.7838,.2181,.0045],["bulb",.8067,.2132,.0045],["bulb",.83,.2084,.0045],["bulb",.8536,.2033,.0045],["bulb",.8774,.1979,.0045],["bulb",.9014,.1922,.0045],["bulb",.9254,.1863,.0045],["bulb",.9495,.1803,.0045],["bulb",.9737,.1743,.0045],["bulb",.9978,.1683,.0045],["lamp",.2998,.8339,.009]]},"9":{tall:[["smoke",.2716,.1034,.1815]],wide:[["smoke",.1952,.1136,.1871],["fire",.8334,.794,.0423]]},"10":{tall:[["smoke",.2734,.1015,.1917],["bulb",.9012,.181,.0062],["bulb",.8436,.1768,.0062],["bulb",.7997,.1725,.0061],["bulb",.8074,.1682,.0061],["bulb",.8534,.164,.0062],["bulb",.8941,.1598,.0061],["bulb",.9009,.1556,.0061],["bulb",.8444,.147,.0062],["bulb",.8226,.1429,.0061],["bulb",.8332,.1386,.0061],["bulb",.8597,.1342,.0062],["bulb",.8775,.1301,.0061],["bulb",.8771,.1259,.0061],["bulb",.8653,.1215,.0062],["lamp",.8579,.111,.0164],["lamp",.3722,.1415,.0124],["lamp",.4748,.168,.0121],["lamp",.5601,.9097,.013]],wide:[["smoke",.1952,.1185,.1871],["bulb",1.0008,.5165,.007],["bulb",.9929,.505,.0074],["bulb",.9264,.4856,.0074],["bulb",.8635,.4608,.0071],["bulb",.8738,.4414,.0072],["bulb",.9351,.4229,.0074],["bulb",.9775,.4016,.0072],["bulb",.9759,.3808,.007],["bulb",.9189,.341,.0073],["bulb",.8859,.3218,.0071],["bulb",.9009,.3014,.0071],["bulb",.9341,.2807,.0072],["bulb",.9507,.2619,.0071],["bulb",.9474,.243,.0071],["bulb",.9367,.2218,.0071],["lamp",.9235,.1745,.0188],["lamp",.2988,.4281,.0101],["lamp",.4398,.3988,.006],["lamp",.6709,.4645,.009],["lamp",.2899,.9143,.007]]},"11":{tall:[["star",.0717,.0952,.0109],["star",.4458,.0567,.0119],["star",.3476,.0966,.013],["star",.5172,.0362,.0068],["star",.3715,.1084,.0095],["star",.2214,.1065,.0094],["star",.0717,.0425,.0091],["star",.3683,.0305,.0112],["star",.4127,.1147,.0129],["smoke",.045,.1764,.082],["smoke",.1558,.1769,.0781],["smoke",.0979,.1504,.0681],["smoke",.1997,.152,.0681],["smoke",.0309,.1397,.058],["smoke",.1418,.1369,.0581],["beam",.9036,.1343,.0184],["lamp",.6005,.2289,.0101],["lamp",.5592,.2242,.0093],["lamp",.6609,.2206,.0087],["steam",.5205,.8798,.1761],["spark",.1285,.89,.0072],["spark",.1465,.8929,.0072],["spark",.132,.9052,.0072],["spark",.1161,.9139,.0073],["spark",.11,.9008,.0072],["spark",.1078,.9017,.0073],["spark",.1208,.9031,.0072],["spark",.1025,.895,.0072],["spark",.1252,.9128,.0072],["lamp",.3754,.8873,.0146]],wide:[["star",.5953,.1162,.0043],["star",.3078,.0766,.0071],["star",.3236,.2025,.0068],["star",.3271,.101,.0061],["star",.2103,.0567,.0081],["star",.3233,.2066,.0081],["star",.237,.2364,.0052],["star",.0495,.1901,.008],["star",.3736,.2439,.0078],["star",.522,.207,.0053],["star",.6602,.1821,.004],["star",.6723,.1064,.007],["star",.6603,.1332,.0054],["star",.0283,.1251,.0084],["smoke",.0547,.2907,.0891],["smoke",.1697,.3106,.0844],["smoke",.1101,.2583,.0745],["smoke",.2177,.2883,.0717],["smoke",.0442,.2254,.0616],["smoke",.1646,.262,.0597],["beam",.9025,.2017,.0141],["lamp",.6306,.4554,.0076],["lamp",.589,.4419,.0065],["lamp",.6494,.4328,.0058],["steam",.246,.7991,.0979],["spark",.0707,.8612,.0039],["spark",.0503,.9037,.0039],["spark",.0456,.8713,.0039],["spark",.0453,.8614,.0039],["spark",.0564,.9044,.0039],["lamp",.3599,.8507,.008],["lamp",.7752,.8764,.008]]}};var bt=i=>i-Math.floor(i),ih=(i,e=0)=>.5+.5*Math.sin(i+e),fx=matchMedia("(max-aspect-ratio:1/1)"),dx=matchMedia("(max-aspect-ratio:425/1000)"),px={5:["air-5-0","air-5-1","air-5-0"],6:["air-6-0","air-6-1","air-6-2"],7:["air-7-0"],8:["air-8-0","air-8-1","air-8-2"],9:["air-9-0","air-9-1","air-9-2"],10:["air-10-0","air-10-1"],11:["air-11-0","air-11-1"]};function uc(i,e,t){let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d")),n}function rh(i){return uc(96,96,e=>{let t=e.createRadialGradient(48,48,0,48,48,48);[[0,1],[.18,.72],[.45,.24],[.75,.06],[1,0]].forEach(([n,s])=>t.addColorStop(n,"rgba("+i+","+s+")")),e.fillStyle=t,e.fillRect(0,0,96,96)})}var sh=rh("255,214,120"),Br=rh("255,247,214"),mx=rh("255,170,70"),dd=uc(64,64,i=>{i.translate(32,32),i.fillStyle="#fffdf0",i.fill(new Path2D("M0-30Q2.500-2.500 30 0Q2.500 2.500 0 30Q-2.500 2.500-30 0Q-2.500-2.500 0-30"))}),gx=uc(256,96,i=>{let e=i.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,240,190,.62)"),e.addColorStop(1,"rgba(255,240,190,0)"),i.fillStyle=e,i.filter="blur(4px)",i.beginPath(),i.moveTo(0,46),i.lineTo(256,8),i.lineTo(256,88),i.lineTo(0,50),i.fill()}),_x=uc(256,16,i=>{let e=i.createLinearGradient(0,0,256,0);e.addColorStop(0,"rgba(255,250,225,0)"),e.addColorStop(1,"rgba(255,250,225,.95)"),i.fillStyle=e,i.beginPath(),i.moveTo(0,8),i.lineTo(250,5),i.arc(250,8,3,-Math.PI/2,Math.PI/2),i.fill()});function pd(i,e){let t=Array.from({length:13},(u,f)=>({k:f,big:(.55+bt(f*.39)*.75)*17,home:bt(.08+f*.618),far:bt(f*.53),long:15+bt(f*.77)*17})),n=0,s=1,r=1,o=0,a=0;function c(){let{x:u,y:f,w:d,h:g}=e();if(fx.matches){let p=dx.matches?g*1080/2540:d,w=p*2540/1080,M=u+(d-p)/2;return{shape:"tall",W:p,at:(v,R)=>[M+v*p,R<.5?f+R*w:f+g-(1-R)*w]}}let _=Math.max(d,g*16/9),m=_*9/16;return{shape:"wide",W:_,at:(p,w)=>[u+(d-_)/2+p*_,f+(g-m)*.6+w*m]}}let l={sails:(u,f,d,g)=>i("sails-"+u.shape,f,d,g*2.2,g*2.2,o*.42,1),smoke(u,f,d,g,_){for(let m=0;m<5;m++){let p=bt(a*.085+m/5+_*.37),w=g*(.07+.2*p);i("puff",f+g*(.34*p*p*(.5+.5*s)+.035*Math.sin(p*9+m*2+_)*p),d-g*(.04+.52*p),w,w,p*1.6+m,Math.min(1,p*9)*(1-p)**1.25*.9)}},steam(u,f,d,g,_){for(let m=0;m<3;m++){let p=bt(a*.17+m/3),w=g*(.05+.09*p);i("puff",f+g*.03*Math.sin(p*6+m*2),d-g*.24*p,w,w,p+m,Math.min(1,p*6)*(1-p)*.62)}},lamp(u,f,d,g,_){let m=g*(6.6+.5*Math.sin(a*2.1+_*1.7));i(sh,f,d,m,m,0,.5+.09*Math.sin(a*2.9+_*2.3)+.05*Math.sin(a*7.3+_))},bulb(u,f,d,g,_){let m=ih(a*1.5,_*2.4);i(sh,f,d,g*7,g*7,0,.16+.62*m*m)},star(u,f,d,g,_){let m=ih(a*.9,_*2.1)**3,p=g*(3+3*m);m>.03&&(i(Br,f,d,p*1.3,p*1.3,0,m*.6),i(dd,f,d,p,p,0,m))},spark(u,f,d,g,_){let m=ih(a*1.3,_*2.4)**2;i(Br,f+g*.6*Math.sin(a*.7+_),d+g*.6*Math.cos(a*.9+_*2),g*6,g*6,0,.15+.75*m)},fire(u,f,d,g,_){let m=1+.09*Math.sin(a*11)+.07*Math.sin(a*17.3);i(mx,f,d,g*3.4*m,g*3.4*m,0,.46+.08*Math.sin(a*13.7));for(let p=0;p<4;p++){let w=bt(a*.32+p/4);i(Br,f+g*.42*Math.sin(p*2.4+w*4)*(.35+w),d-g*(.2+2.1*w),g*.2,g*.2,0,(1-w)*Math.min(1,w*8))}},beam(u,f,d,g){if(n===11){i(sh,f,d,g*7,g*7,0,.7);for(let _ of[0,Math.PI]){let m=Math.cos(a*.45+_),p=g*17*Math.abs(m);p>2&&i(gx,f+m*g*8.5,d,p,g*3.4,m<0?Math.PI:0,.25+.65*Math.abs(m))}}}};function h(u){let f=u.shape==="tall"?[[.24,.862],[.8,.875],[.6,.105]]:[[.13,.74],[.86,.71],[.3,.3]],d=u.W*(u.shape==="tall"?1:.55);if((n===5||n===6)&&f.forEach(([g,_],m)=>{let p=a*(.23+.05*m)+m*5,[w,M]=u.at(g,_),v=Math.sin(a*(8.5+m)),R=d*(.13*Math.sin(p)+.05*Math.sin(p*2.7+m)),S=d*(.045*Math.sin(p*1.9+1)+.02*Math.sin(p*4.1))+d*.005*v,A=d*[.062,.052,.042][m],L=.5*Math.cos(p)+.2*Math.sin(p*2.3);i("fly-"+[n===5?0:2,1,n===5?2:0][m],w+R,M+S,A*(.3+.7*Math.abs(Math.cos(a*(4.2+m*.5)))),A,L,1)}),n===7)for(let g=0;g<3;g++){let _=bt(a/(46+g*13)+g*.37),[m,p]=u.at(_*1.3-.15,(u.shape==="tall"?.098:.13)+.022*g+.012*Math.sin(_*14+g)),w=d*(.085-.018*g),M=bt(a*.12+g*.4)<.3?Math.sin(a*9)*.35:.06*Math.sin(a*1.7+g);i("gull",m,p,w,w*(1+M),.07*Math.sin(_*14+g+1),1)}if(n===7||n===11)for(let g=0;g<7;g++){let _=a*.33+g*.618,m=Math.floor(_)*7+g,p=bt(_),w=Math.sin(Math.PI*p)**2,M=d*(.014+.012*bt(m*.77)),[v,R]=u.shape==="tall"?[(n===7?0:.36)+bt(m*.618)*(n===7?1:.42),n===7?.2+.12*bt(m*.41):.198+.05*bt(m*.41)]:[(n===7?.02:.3)+bt(m*.618)*(n===7?.96:.5),(n===7?.42:.4)+(n===7?.24:.13)*bt(m*.41)],[S,A]=u.at(v,R);i(dd,S,A,M*(1+w),M*(1+w),0,w*.85)}if(n===11){let g=a/13,_=bt(g)*13,m=Math.floor(g);if(_<1.1){let[p,w]=u.at(.12+.45*bt(m*.618),.035+.05*bt(m*.37)),M=_/1.1,v=d*.2;i(_x,p+M*d*.3,w+M*d*.13,v,v*.05,.41,Math.sin(Math.PI*M))}}}return{theme(u){n=u},gust(u){r=Math.max(r,u)},step(u){r=.62+(r-.62)*Math.exp(-u*.32),s+=(r-s)*(1-Math.exp(-u*3)),o+=u*s,a+=u;for(let f of t)f.far+=u*s/f.long},paint(u){if(!n)return;let f=innerWidth,d=innerHeight,g=c();if(!u&&n!==11&&n!==8&&(d>540||d>f)){let m=e().y;for(let[p,w,M,v,R,S]of[[.082,1,.92,.29,170,0],[.118,.62,.78,.71,230,1],[.068,.5,.7,.02,280,2]]){let A=w*(f>760?250:128);i("cloud-"+S,bt(v+o/R)*(f+A*1.2)-A*.6,m+d*p+A*.12,A,A/2,0,M*(n===7?.95:.9))}}if(fd[n][g.shape].forEach(([m,p,w,M],v)=>{if(u&&m!=="sails")return;let[R,S]=g.at(p,w);l[m](g,R,S,M*g.W,v)}),u)return;h(g);let _=px[n];for(let{k:m,big:p,home:w,far:M}of t){let v=bt(M),R=v*1.11-.07,S=w,A=v*6.63,L=Math.min(1,v*10,1-(v-.09)*.15,(1-v)*7.5);if(n===11||n===8&&m%2){let y=bt(M*1.7);S+=.05*Math.sin(Math.min(1,y/.62)*Math.PI/2),R=.08+bt(m*.29)*.86-.07*Math.min(1,y/.62),L=.95*Math.max(0,Math.sin(y*Math.PI))*(.55+.45*Math.cos(y*17)),L>0&&(i(Br,S*f,R*d,p*1.9,p*1.9,0,L),i(Br,S*f,R*d,p*.6,p*.6,0,L));continue}n===7?(R=.96-R,A=0,S+=.04*Math.sin(v*Math.PI*1.5)):S+=.06*Math.sin(v*Math.PI*1.35);let b=n===7||n===10?1:.55+.45*Math.cos(v*19+m);L>0&&i(_[m%_.length],S*f,R*d,p*1.45*b,p*1.45,A,L)}}}}var xx=new Path2D("M0-1Q.13-.13 1 0Q.13.13 0 1Q-.13.13-1 0Q-.13-.13 0-1"),md=[["#fff2b0","air-5-0","air-5-1","air-5-2"],["#ffc6d7","air-6-0","air-6-1","air-6-2"],["#fff2b0","air-7-0"],["#d8f0a0","air-8-0","air-8-1","air-8-2"],["#ffb84d","air-9-0","air-9-1","air-9-2"],["#fff2b0","air-10-0","air-10-1"],["#ffe58a","air-11-0","air-11-1","air-11-2"]],vx=["air-7-0","air-10-0","air-10-1","air-11-0","air-11-1","air-11-2"],_t=(i,e)=>i+Math.random()*(e-i),oh=i=>i[Math.floor(Math.random()*i.length)],ah=new Map,kr=44;function yx(i){if(!ah.has(i)){let e=document.createElement("canvas"),t=e.getContext("2d");e.width=e.height=kr*3,t.translate(kr*1.5,kr*1.5),t.scale(kr,kr),t.fillStyle=i,t.fill(xx),ah.set(i,e)}return ah.get(i)}function gd(i,e){let t=i.getContext("2d"),n=document.querySelector(".meadow"),s=pd(R,()=>g),r=[],o=0,a=0,c=1,l,h=md[0],u=[],f,d,g;function _(){c=Math.min(2,devicePixelRatio),i.width=Math.round(innerWidth*c),i.height=Math.round(innerHeight*c),m()}function m(){let y=n.getBoundingClientRect();g={x:y.x,y:y.y,w:y.width,h:y.height},f=e.getBoundingClientRect(),d=new Path2D,d.rect(-99,-99,innerWidth+198,innerHeight+198),d.roundRect(f.x,f.y,f.width,f.height+8,f.width*.06)}let p=()=>ro(L);addEventListener("resize",()=>{_(),p()}),_(),addEventListener("scroll",()=>{m(),p()},{passive:!0});let w=new ResizeObserver(()=>{m(),p()});w.observe(e),w.observe(n),Oh.then(p);function M(y,C,U){let I=[y-U,C-U,y+U,C+U],P=4*U*U;for(let F of u){let B=Math.min(F[0],I[0]),W=Math.min(F[1],I[1]),z=Math.max(F[2],I[2]),K=Math.max(F[3],I[3]);if(!((z-B)*(K-W)>((F[2]-F[0])*(F[3]-F[1])+P)*1.1)){F[0]=B,F[1]=W,F[2]=z,F[3]=K;return}}u.push(I)}function v(){t.setTransform(c,0,0,c,0,0);for(let[y,C,U,I]of u)t.clearRect(y-1,C-1,U-y+2,I-C+2);u=[]}function R(y,C,U,I,P,F,B){let W=Math.max(I,P)*.71;if(C+W<0||C-W>innerWidth||U+W<0||U-W>innerHeight||C-W>f.left&&C+W<f.right&&U-W>f.top&&U+W<f.bottom)return;let z=C+W>f.left&&C-W<f.right&&U+W>f.top&&U-W<f.bottom+8;M(C,U,W),t.setTransform(c,0,0,c,0,0),z&&(t.save(),t.clip(d,"evenodd")),t.translate(C,U),F&&t.rotate(F),t.globalAlpha=B,typeof y=="string"?Sc(t,y,-I/2,-P/2,I,P):t.drawImage(y,-I/2,-P/2,I,P),z&&t.restore()}function S(y){dt||r.length>260&&!y.to||(r.push({age:0,delay:0,life:1.4,size:8,turn:_t(0,6.3),roll:0,vx:0,vy:0,drag:2.4,fall:0,sway:0,beat:_t(0,6.3),...y}),p())}function A(y,C,U,I,P,F,B,W=1){if(B<=0||I<-40||I>innerHeight+40)return;let z=Math.cos(F)*P*c,K=Math.sin(F)*P*c;M(U,I,P*1.8),t.setTransform(z*W,K*W,-K,z,U*c,I*c),t.globalAlpha=B,y?Sc(t,y,-1.22,-1.22,2.44,2.44):t.drawImage(yx(C),-1.5,-1.5,3,3)}function L(y){if(!(r.length>0||!!l)&&y-a<13)return!0;let U=Math.max(0,Math.min(.05,(y-o)/1e3));o=a=y,v(),dt||s.step(U),s.paint(dt);for(let I of r){if(I.delay>0){I.delay-=U;continue}I.age+=U;let P=I.age/I.life;if(P>=1){I.done?.();continue}if(I.to){let z=P*P*(3-2*P),K=1-z;I.x=K*K*I.from[0]+2*K*z*I.over[0]+z*z*I.to[0],I.y=K*K*I.from[1]+2*K*z*I.over[1]+z*z*I.to[1],I.dust=(I.dust||0)+U,I.dust>.035&&(I.dust=0,S({color:I.color,x:I.x+_t(-3,3),y:I.y+_t(-3,3),size:_t(2,4.5),life:.5,vy:12,twinkle:!0})),A(null,I.color,I.x,I.y,I.size*(1+.2*Math.sin(I.age*20)),I.age*4,1);continue}let F=Math.exp(-U*I.drag);I.vx*=F,I.vy=(I.vy-I.fall)*F+I.fall,I.x+=(I.vx+Math.sin(I.age*2.6+I.beat)*I.sway)*U,I.y+=I.vy*U,I.turn+=I.roll*U;let B=Math.min(1,I.age/.14),W=I.twinkle?Math.sin(Math.PI*P):Math.min(1,(1-P)*3);A(I.name,I.color,I.x,I.y,I.size*(I.twinkle?W:B*(1+.35*(1-B))),I.turn,I.twinkle?1:W,I.flip?Math.max(.2,Math.abs(Math.cos(I.age*I.flip+I.beat))):1)}if(r=r.filter(I=>I.delay>0||I.age<I.life),l){let I=Math.min(1,(y-l.at)/l.ms);I>0&&(M(l.x,l.y,l.r+4),t.setTransform(c,0,0,c,l.x*c,l.y*c),t.lineCap="round",t.lineWidth=5,t.globalAlpha=Math.min(1,I*5)*.45,t.strokeStyle="#4b2f1c",t.beginPath(),t.arc(0,0,l.r,0,2*Math.PI),t.stroke(),t.globalAlpha=Math.min(1,I*5),t.strokeStyle="#fff3c4",t.beginPath(),t.arc(0,0,l.r,-Math.PI/2,-Math.PI/2+I*2*Math.PI),t.stroke())}return!dt||r.length>0||!!l}let b=(y,C,U)=>{let I=oh(h.slice(1));S({name:I,x:y,y:C,flip:vx.includes(I)?0:_t(1.5,3.5),roll:_t(-2.4,2.4),...U})};return{theme(y){h=md[y-5],s.theme(y),m(),p()},gust(y){s.gust(y)},petals(y,C,U,I){for(let P=0;P<U;P++){let F=_t(0,2*Math.PI),B=I*_t(1.4,4.2);b(y,C,{size:I*_t(.075,.15),vx:Math.cos(F)*B,vy:Math.sin(F)*B-I*1.6,fall:I*.95,sway:I*.35,life:_t(1.1,2.1)})}},sparks(y,C,U,I,P=["#fff8d6","#ffd23e","#ffffff"]){for(let F=0;F<U;F++){let B=2*Math.PI*(F+Math.random()*.6)/U,W=I*_t(2,3.6);S({color:oh(P),x:y,y:C,size:I*_t(.1,.19),vx:Math.cos(B)*W,vy:Math.sin(B)*W,drag:4,life:_t(.45,.8),twinkle:!0,delay:Math.random()*.05})}},hearts(y,C,U,I){for(let P=0;P<U;P++)S({name:oh(["heart-0","heart-1","heart-2"]),x:y+_t(-.28,.28)*I,y:C-I*.2,size:I*_t(.09,.16),turn:_t(-.3,.3),vx:_t(-.3,.3)*I,vy:-I*_t(1.3,2.1),fall:-I*.5,sway:I*.4,life:_t(1,1.6),delay:P*.07})},seed(y,C,U,I){if(dt){I();return}let P=Math.hypot(C[0]-y[0],C[1]-y[1]);S({color:h[0],from:y,to:C,over:[(y[0]+C[0])/2,Math.min(y[1],C[1])-60-P*.16],size:8,life:.75+P/1500,delay:U,done:I})},shower(y,C=2.6){let U=Math.min(innerWidth,700)/11;for(let I=0;I<y;I++)b(_t(0,innerWidth),-20,{size:U*_t(.13,.27),fall:U*_t(1.9,3.2),vy:U*2.4,sway:U*.8,life:_t(3.6,6),delay:Math.random()*C})},hold(y,C,U,I,P){l={x:y,y:C,r:U,ms:P,at:performance.now()+I},p()},release(){l=null}}}function _d(i){let e="http://www.w3.org/2000/svg",t=[],n=1,s=0;return{reset(r){i.replaceChildren(),n=Math.max(1,Math.round(100/r));let o=document.createElementNS(e,"path"),a=4.6,c=1.36,l=100-c,h=r*n,u=(g,_)=>"A"+a+" "+a+" 0 0 1 "+g+" "+_;o.setAttribute("d","M50 "+c+"H"+(l-a)+u(l,c+a)+"V"+(l-a)+u(l-a,l)+"H"+(c+a)+u(c,l-a)+"V"+(c+a)+u(c+a,c)+"Z");let f=o.getTotalLength()/h,d=f*.36;s=0,t=Array.from({length:h},(g,_)=>{let m=document.createElementNS(e,"polyline");return m.setAttribute("points",[0,1/3,2/3,1].map(p=>{let{x:w,y:M}=o.getPointAtLength(_*f+d/2+(f-d)*p);return w.toFixed(2)+","+M.toFixed(2)}).join(" ")),i.append(m),m})},sew(r,o=!1){let a=s;return s=Math.min(r*n,t.length),t.forEach((c,l)=>{c.style.transitionDelay=!o&&l>=a&&l<s?(l-a)*26+"ms":"",c.classList.toggle("on",l<s)}),s-a},tip(){let r=i.getBoundingClientRect(),o=t[Math.max(0,s-1)]?.points.getItem(3);return o?[r.left+o.x*r.width/100,r.top+o.y*r.height/100]:[r.left,r.top]}}}var fc=i=>i-Math.floor(i);function xd(i){let e,t=0,n;function s(o){let a=3+94*fc(.21+o*.618034),c=fc(.37+o*.414214);return e===11?{x:a,y:9+c*17,sky:!0,big:.55+fc(o*.73)*.6}:{x:a,y:.6+c*6.6,big:1.1-c*.42}}function r(o){let a=s(o),c=document.createElement("i");return c.style.cssText="background-image:url(art/plants-"+e+".webp"+Bs+");background-position:"+o%3*50+"% 0;left:"+a.x+"%;"+(a.sky?"top:":"bottom:")+a.y+"svh;z-index:"+(a.sky?1:Math.round(100-a.y*10))+";--big:"+a.big+";--lean:"+((fc(o*.37)-.5)*14).toFixed(1)+"deg",i.append(c),c}return{set(o,a,c){let l=n===c+":"+o&&a>=t;for(e=o,l||(i.replaceChildren(),t=0),n=c+":"+o;t<a;)r(t++).classList.add("up")},next(){let o=r(t++);return{up(){o.classList.add("up")},get at(){let a=o.getBoundingClientRect();return[a.left+a.width/2,e===11?a.top+a.height/2:a.bottom-6]}}}}}var vd=[["\u5E74\u7CD5","Mochi"],["\u5E03\u4E01","Pudding"],["\u6A58\u5B50","Clementine"],["\u829D\u9EBB","Sesame"],["\u6817\u5B50","Chestnut"],["\u5976\u8336","Latte"],["\u997C\u5E72","Biscuit"],["\u53EF\u53EF","Cocoa"],["\u8C46\u5305","Dumpling"],["\u9EBB\u85AF","Taro"],["\u56E2\u5B50","Button"],["\u7C73\u7C92","Pebble"],["\u82B1\u5377","Pretzel"],["\u5C0F\u6EE1","Clover"],["\u67DA\u5B50","Yuzu"],["\u68C9\u82B1","Cotton"],["\u6C64\u5706","Marble"],["\u6BDB\u8C46","Peapod"],["\u679C\u51BB","Jelly"],["\u6843\u9165","Shortbread"],["\u4E38\u5B50","Pippin"],["\u677E\u997C","Waffle"],["\u6838\u6843","Walnut"],["\u4E91\u6735","Cloudy"],["\u85AF\u6761","Chip"],["\u86CB\u631E","Custard"],["\u82B1\u751F","Peanut"],["\u6728\u74DC","Papaya"],["\u5357\u74DC","Pumpkin"]],yd=(i,e,t)=>t(...vd[(i*11+e)%vd.length]),Mx={found:[["\u627E\u5230{0}\u5566","Found {0}!"],["{0}\u4F38\u4E86\u4E2A\u61D2\u8170\uFF0C\u65E9\u5440","{0} stretches. Good morning!"],["\u539F\u6765{0}\u5728\u8FD9\u91CC\u6253\u76F9","{0} was napping right here"],["{0}\u8E6D\u4E86\u8E6D\u4F60\u7684\u624B","{0} bumps your hand"]],row:[["{0}\u8FD9\u4E00\u884C{1}","{0}\u2019s row {2}"]],column:[["{0}\u8FD9\u4E00\u5217{1}","{0}\u2019s column {2}"]],ring:[["{0}\u8EAB\u8FB9{1}","{0}\u2019s surroundings {2}"]],patch:[["{0}\u7684\u5C0F\u6BEF\u5B50\u94FA\u597D\u4E86","{0}\u2019s blanket is ready"]],many:[["{0}\u5904\u4E00\u8D77{1}","All at once, {0} places {2}"]],one:[["\u521A\u624D\u90A3\u4E2A\u68D5\u53C9\u6807\u5BF9\u4E86","That brown mark was right"],["\u76F4\u89C9\u771F\u51C6\uFF0C\u68D5\u53C9\u53D8\u7EFF\u4E86","Good instinct. It turned green"]],right:[["\u521A\u624D\u7684{0}\u4E2A\u68D5\u53C9\u90FD\u6807\u5BF9\u4E86","All {0} brown marks were right"],["\u76F4\u89C9\u771F\u51C6\uFF0C{0}\u4E2A\u68D5\u53C9\u53D8\u7EFF\u4E86","Good instinct. {0} brown marks turned green"]],purr:[["\u547C\u565C\u547C\u565C\u2026\u2026","Purr, purr\u2026"],["\u732B\u54AA\u4EEC\u90FD\u5F88\u8212\u670D","Everyone is purring"],["\u6162\u6162\u6765\uFF0C\u8FD9\u6837\u5C31\u5F88\u597D","No rush. This is lovely"],["\u624B\u611F\u771F\u597D\uFF0C\u518D\u6478\u6478","What a gentle hand"]],none:[["\u8FD9\u683C\u7A7A\u7740\uFF0C\u5148\u66FF\u4F60\u505A\u4E2A\u8BB0\u53F7","Nobody here. Marked it for you"],["\u732B\u54AA\u5728\u522B\u5904\uFF0C\u7EE7\u7EED\u627E\u627E\u770B","The cat is somewhere else"]],won:[["\u732B\u54AA\u5230\u9F50\u5566","Everyone is here"],["\u8FD9\u5757\u62FC\u5E03\u5B8C\u6210\u4E86","This quilt is finished"],["\u4ECA\u5929\u4E5F\u5F88\u68D2","Lovely work"]]},bx=[["\u5F00\u6EE1\u4E86\u96CF\u83CA","filled with daisies"],["\u5F00\u6EE1\u4E86\u6A31\u82B1","filled with blossoms"],["\u722C\u6EE1\u4E86\u6D77\u661F","filled with starfish"],["\u957F\u6EE1\u4E86\u8611\u83C7","filled with mushrooms"],["\u94FA\u6EE1\u4E86\u67AB\u53F6","filled with maple leaves"],["\u843D\u6EE1\u4E86\u96EA\u82B1","filled with snowflakes"],["\u4EAE\u8D77\u4E86\u661F\u661F","lit up with stars"]],ch={},lh=(i,e,t,n)=>$n(i,t,n,...bx[e-5]);function $n(i,e,...t){let n=Mx[i];return ch[i]=((ch[i]??Math.floor(Math.random()*n.length))+1)%n.length,e(...n[ch[i]]).replace(/\{(\d)\}/g,(s,r)=>t[r])}var Is=[{grid:[[1,2,2,2,3],[1,1,2,2,3],[1,2,2,2,2],[1,4,0,0,0],[1,4,0,0,0]],given:[1],cats:[4,2,0,3,1]},{grid:[[0,0,0,0,0],[0,0,0,2,0],[3,3,1,1,0],[1,1,1,1,4],[1,1,1,1,4]],given:[2],cats:[0,3,1,4,2]},{grid:[[3,3,3,3,3],[4,4,1,3,2],[4,1,1,2,2],[0,0,2,2,2],[0,0,0,2,2]],given:[1],cats:[3,0,2,4,1]},{grid:[[3,3,3,3,3],[3,3,3,3,4],[3,2,2,2,4],[0,2,2,2,4],[2,2,2,1,4]],given:[],cats:[1,4,2,0,3]},{grid:[[4,4,4,4,1],[4,4,4,4,4],[2,4,4,3,3],[2,2,0,0,3],[2,2,0,0,3]],given:[],cats:[4,1,3,0,2]},{grid:[[2,2,4,4,4],[2,3,4,4,4],[2,2,4,4,0],[2,1,1,1,1],[1,1,1,1,1]],given:[],cats:[3,1,4,0,2]},{grid:[[2,2,2,2,2],[2,2,0,1,1],[3,3,0,0,1],[3,3,0,0,0],[3,4,0,0,0]],given:[],cats:[2,4,0,3,1]},{grid:[[0,1,1,1,1],[0,1,3,1,4],[0,1,3,3,4],[2,2,4,4,4],[2,4,4,4,4]],given:[],cats:[2,0,3,1,4]},{grid:[[5,5,5,5,1,1],[5,5,5,5,5,1],[4,5,5,5,5,3],[4,4,5,5,3,3],[4,2,2,3,3,3],[2,2,2,0,3,3]],given:[0],cats:[2,5,0,4,1,3]},{grid:[[3,3,3,3,3,3],[4,0,2,3,3,3],[0,0,2,3,3,5],[0,0,5,5,5,5],[0,0,0,1,5,5],[0,0,1,1,1,5]],given:[0],cats:[5,0,2,4,1,3]},{grid:[[0,0,4,4,4,4],[0,4,4,4,4,2],[3,4,4,4,4,5],[3,4,4,5,5,5],[3,3,4,1,5,5],[3,3,1,1,5,5]],given:[0],cats:[0,5,2,4,1,3]},{grid:[[2,2,2,2,2,2],[2,1,2,5,2,2],[1,1,1,5,2,2],[1,1,1,3,3,3],[0,0,4,3,3,3],[4,4,4,4,4,3]],given:[1],cats:[5,3,1,4,0,2]},{grid:[[1,5,4,2,2,2],[1,5,4,2,2,2],[1,5,4,1,0,0],[1,1,1,1,0,0],[3,3,0,0,0,0],[0,0,0,0,0,0]],given:[1],cats:[2,4,1,3,0,5]},{grid:[[5,0,0,0,0,0],[5,0,0,0,0,0],[3,3,0,0,0,4],[3,0,0,2,4,4],[2,2,2,2,1,1],[2,1,1,1,1,1]],given:[5],cats:[0,3,1,4,2,5]},{grid:[[3,3,3,3,3,3],[3,3,3,5,5,2],[0,3,3,5,5,2],[0,0,5,5,4,4],[4,4,4,4,4,1],[4,4,4,1,1,1]],given:[2],cats:[2,5,0,3,1,4]},{grid:[[1,1,2,0,3,3],[1,1,2,2,3,3],[1,1,2,2,3,3],[1,1,2,3,3,3],[1,4,2,5,5,5],[1,5,5,5,5,5]],given:[3],cats:[3,0,2,4,1,5]},{grid:[[5,2,5,3,3,3],[5,2,5,3,3,1],[5,5,5,4,3,1],[5,5,5,1,1,1],[0,5,5,5,1,1],[0,5,5,5,5,1]],given:[4],cats:[4,1,3,5,0,2]},{grid:[[4,2,2,3,3,3],[4,2,2,2,3,3],[4,4,5,3,3,3],[4,4,5,3,3,1],[4,4,4,0,1,1],[4,4,4,4,1,1]],given:[5],cats:[1,4,2,5,3,0]},{grid:[[0,0,0,0,2,2],[0,0,0,0,2,2],[0,0,0,0,2,4],[0,1,1,3,2,1],[1,1,1,1,1,1],[1,1,5,1,1,1]],given:[],cats:[4,1,5,3,0,2]},{grid:[[2,5,0,0,0,0],[2,5,0,4,0,0],[4,5,5,4,0,0],[4,4,4,4,0,0],[4,4,4,4,1,1],[4,4,3,4,1,1]],given:[],cats:[0,4,1,3,5,2]},{grid:[[5,5,5,5,6,6,6],[5,5,4,5,6,6,6],[5,4,4,6,6,3,3],[4,4,4,2,3,3,3],[1,4,4,4,4,3,3],[4,4,4,4,4,0,4],[4,4,4,4,4,4,4]],given:[0],cats:[1,4,6,3,0,5,2]},{grid:[[0,0,3,3,3,6,6],[0,5,3,3,3,3,3],[0,0,4,4,3,3,3],[0,0,4,4,2,3,3],[0,0,4,0,2,3,3],[0,0,0,0,1,1,1],[0,1,1,1,1,1,1]],given:[2],cats:[6,1,5,2,4,0,3]},{grid:[[5,0,0,0,4,4,4],[5,0,4,4,4,4,4],[5,5,4,4,4,4,4],[1,6,6,4,4,4,4],[1,1,1,1,2,2,2],[1,1,1,3,3,2,2],[3,3,3,3,3,3,2]],given:[4],cats:[2,0,5,1,3,6,4]},{grid:[[5,4,0,0,6,6,6],[5,4,0,0,0,6,6],[5,5,0,0,2,2,2],[5,0,0,0,2,3,2],[5,5,5,0,2,3,2],[5,5,1,2,2,2,2],[5,5,1,2,2,2,2]],given:[2],cats:[1,6,0,3,5,2,4]},{grid:[[3,3,3,5,5,5,5],[3,3,3,5,5,5,5],[3,3,1,1,1,5,5],[2,3,1,1,1,0,5],[2,2,1,1,1,0,5],[1,1,1,6,6,6,6],[1,1,1,4,6,6,6]],given:[4],cats:[1,4,2,5,0,6,3]},{grid:[[1,1,6,2,2,2,2],[1,1,1,2,2,2,2],[1,1,1,2,2,2,2],[0,1,1,3,3,3,2],[0,0,0,0,0,0,0],[5,0,0,4,4,0,0],[4,4,4,4,4,4,4]],given:[6],cats:[2,5,1,4,6,0,3]},{grid:[[0,4,4,4,4,4,4],[0,3,5,4,4,4,4],[0,0,5,5,5,1,4],[0,0,1,1,1,1,4],[0,0,1,1,1,4,4],[0,0,2,2,6,6,6],[2,2,2,6,6,6,6]],given:[6],cats:[6,1,3,5,0,2,4]},{grid:[[1,1,1,1,1,1,1],[1,1,1,3,3,6,1],[1,3,3,3,3,6,1],[5,5,3,3,6,6,1],[5,5,4,2,6,6,1],[2,2,2,2,2,2,2],[0,0,2,2,2,2,2]],given:[],cats:[6,3,5,0,2,4,1]},{grid:[[3,3,3,3,3,3,3],[3,3,1,3,3,6,3],[4,3,1,3,3,6,6],[4,1,1,1,1,1,0],[4,1,1,1,1,1,1],[4,2,1,1,1,1,1],[4,2,1,5,1,1,1]],given:[],cats:[2,5,0,6,4,1,3]},{grid:[[4,4,4,4,4,4,4],[2,4,4,4,4,4,5],[4,3,3,4,5,5,5],[4,4,4,4,5,5,5],[1,1,0,0,0,5,5],[1,1,1,1,5,5,5],[1,1,1,6,5,5,5]],given:[],cats:[5,0,2,6,4,1,3]},{grid:[[1,1,1,1,2,2,0],[1,1,6,2,2,2,0],[1,1,6,6,2,5,4],[1,1,6,2,2,5,4],[1,1,6,6,4,4,4],[3,1,6,4,4,4,4],[1,1,6,4,4,4,4]],given:[6],cats:[6,3,1,5,2,0,4]},{grid:[[4,4,2,2,2,2,2],[4,6,2,2,2,5,5],[6,6,6,1,1,5,5],[6,6,1,1,1,5,5],[6,3,1,5,5,5,5],[6,6,5,5,5,5,5],[6,5,5,0,0,0,5]],given:[5],cats:[5,0,2,4,1,6,3]},{grid:[[2,2,1,1,1,1,1],[6,2,3,3,1,1,1],[6,6,6,6,0,0,1],[6,6,6,6,6,1,1],[6,6,6,6,6,6,4],[5,6,6,6,6,4,4],[5,5,5,6,4,4,4]],given:[],cats:[0,2,4,6,3,5,1]},{grid:[[0,0,2,2,2,3,3],[0,0,0,2,3,3,3],[6,0,0,3,3,3,3],[6,6,0,3,3,3,5],[6,6,0,3,5,5,5],[6,6,6,3,4,6,5],[1,6,6,6,6,6,5]],given:[],cats:[3,5,2,6,1,4,0]},{grid:[[2,2,0,6,6,5,5],[2,0,0,0,0,5,5],[2,2,0,0,3,3,5],[2,4,4,4,3,3,3],[2,1,2,4,3,3,3],[2,2,2,3,3,3,3],[2,2,2,3,3,3,3]],given:[],cats:[4,2,6,3,1,5,0]},{grid:[[4,4,4,4,0,2,2,2],[4,4,4,4,0,2,2,2],[4,4,4,6,2,2,2,2],[5,5,5,6,6,2,2,2],[5,7,7,6,6,6,6,2],[3,3,7,6,6,6,6,2],[3,3,3,6,3,1,6,6],[3,3,3,3,3,3,6,6]],given:[0],cats:[0,4,7,1,6,2,5,3]},{grid:[[4,4,4,1,1,1,7,7],[4,4,4,1,1,1,7,7],[4,4,4,4,7,7,7,7],[4,3,3,3,3,3,7,7],[4,4,3,3,3,7,7,0],[4,6,3,3,3,3,0,0],[4,4,4,5,4,3,3,0],[4,4,4,4,4,2,0,0]],given:[0],cats:[0,4,6,2,7,1,3,5]},{grid:[[3,3,3,1,3,3,3,3],[3,3,3,3,3,3,3,3],[4,2,0,0,3,5,3,3],[4,2,3,3,3,5,5,5],[4,2,2,7,5,5,5,5],[4,2,7,7,7,5,5,5],[4,4,5,5,7,6,6,5],[4,4,4,5,5,5,5,5]],given:[1],cats:[3,7,2,5,1,4,6,0]},{grid:[[1,1,1,1,1,3,0,0],[1,1,1,3,3,3,0,0],[1,1,1,4,4,4,4,0],[1,1,1,4,4,4,4,0],[1,1,1,4,4,4,5,0],[1,1,1,6,4,5,5,0],[7,1,1,1,1,0,0,0],[7,2,2,2,1,1,0,0]],given:[0],cats:[7,5,1,4,6,3,0,2]},{grid:[[7,7,7,7,7,7,7,7],[7,7,7,7,7,0,0,5],[7,7,2,2,7,0,0,0],[7,7,7,7,0,0,0,0],[7,7,1,1,0,0,0,0],[7,6,6,4,4,0,0,3],[7,6,4,4,4,4,3,3],[4,4,4,4,4,4,4,3]],given:[7],cats:[0,7,2,5,3,1,6,4]},{grid:[[0,3,3,3,3,3,0,0],[0,7,0,0,0,3,0,0],[0,0,0,0,0,0,0,0],[0,0,5,0,0,6,0,0],[0,2,5,5,0,2,1,0],[4,2,2,2,2,2,1,1],[2,2,2,2,2,2,1,1],[2,2,2,2,2,2,1,1]],given:[7],cats:[4,1,7,5,3,0,6,2]},{grid:[[3,3,6,6,2,2,2,2],[3,3,6,6,6,7,2,2],[3,3,6,6,6,2,2,2],[6,6,6,6,6,5,5,5],[6,6,6,4,4,5,5,5],[6,6,4,4,4,4,5,5],[4,1,4,4,0,4,5,5],[4,4,4,4,0,4,5,5]],given:[2],cats:[7,5,0,2,6,3,1,4]},{grid:[[7,7,7,5,5,5,5,5],[7,7,7,6,5,5,5,5],[7,3,3,3,3,5,5,5],[4,3,3,3,3,5,5,5],[4,4,3,3,1,5,1,5],[1,1,3,1,1,1,1,2],[1,1,1,1,1,0,1,2],[1,1,1,1,1,1,1,1]],given:[4],cats:[1,3,6,4,0,7,5,2]},{grid:[[0,0,0,0,0,0,0,0],[2,2,2,0,0,0,0,0],[1,1,1,0,0,0,0,7],[1,1,1,5,0,4,7,7],[1,4,4,4,4,4,7,7],[1,3,3,4,4,4,4,7],[6,3,3,6,4,4,4,7],[6,6,6,6,6,4,7,7]],given:[5],cats:[6,2,0,3,5,7,1,4]},{grid:[[0,4,4,4,4,4,4,4],[0,4,7,5,4,4,4,4],[0,4,7,5,5,3,4,4],[1,6,7,7,7,4,4,4],[1,6,7,7,7,7,7,7],[1,1,2,7,7,7,7,7],[1,2,2,1,7,1,1,1],[1,1,1,1,1,1,1,1]],given:[5],cats:[0,3,5,7,1,4,2,6]},{grid:[[5,4,4,4,1,1,1,3],[5,7,7,1,1,1,1,3],[5,5,7,1,1,1,1,1],[5,5,7,1,1,1,1,1],[5,5,1,1,1,2,1,1],[5,5,5,5,1,1,1,1],[5,5,5,1,1,1,0,1],[6,5,5,5,5,0,0,0]],given:[5],cats:[3,7,4,2,5,1,6,0]},{grid:[[7,7,7,7,7,7,7,7],[7,7,7,3,3,7,7,7],[5,5,4,3,3,3,3,7],[5,5,1,1,6,6,6,6],[2,2,1,1,6,6,6,6],[2,2,1,1,1,6,6,6],[2,2,1,1,1,6,6,6],[2,1,1,1,1,6,0,6]],given:[5],cats:[7,4,2,0,5,3,1,6]},{grid:[[7,3,4,4,2,2,5,5],[7,4,4,4,2,2,5,5],[7,7,7,4,5,5,5,5],[7,4,4,4,4,5,5,5],[4,4,4,4,4,4,4,4],[4,4,4,4,1,4,1,6],[4,4,0,4,1,1,1,1],[4,4,0,0,1,1,1,1]],given:[7],cats:[1,4,0,5,3,7,2,6]},{grid:[[3,3,3,3,1,1,4,4],[3,3,3,3,6,1,4,4],[3,3,3,3,3,1,1,4],[3,3,7,3,3,3,4,4],[3,2,7,7,3,5,4,4],[0,2,2,7,7,5,5,5],[0,0,2,0,7,7,7,7],[0,0,0,0,0,0,0,0]],given:[],cats:[7,4,6,1,3,5,2,0]},{grid:[[7,7,2,2,2,2,6,6],[3,7,7,7,2,2,2,6],[3,7,7,7,2,2,2,6],[3,3,3,3,2,2,6,6],[3,3,3,2,2,5,6,6],[3,3,1,2,2,6,6,6],[3,3,3,2,4,6,0,6],[3,3,2,2,4,6,6,6]],given:[],cats:[3,1,7,0,5,2,6,4]},{grid:[[7,7,4,5,5,5,3,3],[7,4,4,1,5,5,5,3],[7,4,4,1,5,5,3,3],[6,6,4,1,3,0,0,3],[6,6,1,1,3,3,0,3],[6,6,6,6,6,3,3,3],[6,6,6,6,6,2,3,3],[6,6,6,6,6,2,3,3]],given:[6],cats:[0,4,1,6,2,7,3,5]},{grid:[[5,5,5,0,5,5,5,5,5],[5,5,5,5,5,2,2,5,8],[5,5,5,2,2,2,8,8,8],[5,2,2,2,2,2,2,8,8],[5,2,2,2,2,2,4,8,2],[5,5,2,1,1,2,4,8,2],[5,3,1,1,1,2,2,2,2],[1,1,1,1,1,6,2,7,2],[1,1,1,1,1,6,6,6,6]],given:[2],cats:[3,0,8,2,6,4,1,7,5]},{grid:[[8,8,8,8,8,2,8,8,8],[8,8,8,8,8,8,8,8,8],[8,8,7,5,5,8,8,8,8],[6,8,7,7,3,8,8,8,8],[6,6,7,3,3,3,8,8,8],[6,0,3,3,3,3,3,8,8],[0,0,3,3,3,3,3,4,8],[3,3,3,3,3,3,4,4,4],[3,3,3,3,3,1,1,4,4]],given:[5],cats:[5,7,4,2,0,3,1,8,6]},{grid:[[3,3,3,3,3,3,5,5,5],[3,3,7,7,3,3,5,5,5],[2,3,3,3,3,5,5,5,5],[2,4,1,3,5,5,5,5,5],[2,4,4,3,3,5,3,5,8],[4,4,4,4,3,3,3,5,8],[4,4,4,4,4,3,3,5,8],[4,4,4,4,4,4,6,5,8],[4,4,4,4,0,4,6,5,5]],given:[2],cats:[5,3,7,2,0,8,1,6,4]},{grid:[[0,0,0,0,0,5,1,1,1],[0,0,3,0,1,1,1,1,1],[0,0,0,0,1,6,1,1,1],[0,0,1,1,1,6,7,7,7],[0,8,1,1,1,6,6,7,7],[8,8,8,8,8,8,8,7,7],[8,8,8,8,8,8,8,8,2],[8,8,8,8,8,4,2,2,2],[8,8,8,4,4,4,2,2,2]],given:[3],cats:[5,2,0,3,6,8,1,7,4]},{grid:[[3,2,3,3,3,3,3,3,3],[3,3,3,3,3,3,3,3,3],[3,8,8,8,3,5,3,3,3],[7,7,7,8,3,5,4,3,3],[7,7,0,0,0,5,5,5,5],[7,7,7,5,5,5,5,5,1],[7,7,5,5,5,5,6,5,1],[7,7,7,7,5,5,6,5,1],[7,7,7,7,5,6,6,6,6]],given:[5],cats:[1,4,2,6,3,5,8,0,7]},{grid:[[6,6,6,4,4,4,4,4,4],[6,6,6,4,4,4,4,4,2],[7,6,4,4,4,4,0,4,2],[7,7,4,4,0,0,0,2,2],[7,7,7,4,4,3,0,2,2],[7,7,7,7,4,0,0,2,5],[7,2,1,0,0,0,2,2,2],[7,2,2,2,2,2,2,2,2],[7,2,8,8,2,2,2,2,2]],given:[0],cats:[1,4,6,0,5,8,2,7,3]},{grid:[[4,4,4,4,4,4,4,6,6],[4,4,4,4,4,4,6,6,4],[4,4,4,3,2,4,4,4,4],[5,4,3,3,2,7,7,7,4],[5,4,3,7,2,7,7,4,4],[3,3,3,7,7,7,7,7,7],[3,8,8,7,7,7,7,7,7],[3,8,0,0,7,7,7,7,7],[3,8,8,7,7,7,7,7,1]],given:[4],cats:[5,7,4,2,0,6,1,3,8]},{grid:[[6,8,6,4,4,4,4,4,4],[6,6,6,6,1,1,4,0,4],[6,6,6,1,1,5,5,0,4],[6,6,6,1,1,0,0,0,4],[6,6,6,6,1,1,1,0,4],[6,6,6,3,1,1,1,0,0],[6,6,6,1,1,1,1,1,1],[6,6,2,7,7,7,1,1,1],[2,2,2,2,2,2,1,1,1]],given:[3],cats:[1,8,5,7,0,3,6,4,2]},{grid:[[8,8,8,8,8,5,5,2,2],[8,8,8,8,8,5,2,2,2],[8,7,8,8,4,4,4,2,2],[8,7,8,8,2,4,4,2,2],[8,8,8,8,2,2,2,2,2],[1,1,8,8,8,0,2,2,2],[1,8,8,8,8,0,2,2,2],[1,8,8,8,2,2,2,2,3],[1,1,8,6,6,2,2,2,3]],given:[6],cats:[6,2,4,1,7,0,5,8,3]},{grid:[[2,2,2,8,0,0,0,0,0],[2,2,2,8,0,0,7,7,0],[2,2,8,8,8,7,7,3,0],[2,2,5,5,5,5,7,7,7],[2,5,5,5,4,1,1,1,7],[2,2,7,7,4,7,7,1,7],[2,7,7,7,7,7,7,7,7],[2,7,7,6,6,6,6,6,6],[7,7,7,7,6,6,6,6,6]],given:[0],cats:[8,3,7,2,6,4,0,5,1]},{grid:[[6,6,6,8,8,8,8,2,2],[6,6,6,6,8,8,8,2,2],[6,6,6,6,8,8,0,2,2],[6,6,6,6,8,8,0,0,0],[6,6,6,3,8,0,0,1,0],[6,7,3,3,8,8,0,0,0],[6,6,3,3,3,8,8,8,8],[5,6,3,3,4,4,4,4,4],[5,6,3,4,4,4,4,4,4]],given:[8],cats:[5,8,6,2,7,1,4,0,3]},{grid:[[8,5,5,5,0,0,0,0,0],[8,5,5,0,0,6,6,0,0],[5,5,5,0,0,0,0,0,0],[5,5,5,0,0,0,0,4,4],[5,5,3,3,0,3,4,4,2],[5,5,1,3,3,3,4,4,2],[5,5,1,1,3,4,4,4,2],[1,1,1,1,4,4,7,7,7],[1,1,1,1,1,1,7,7,7]],given:[6],cats:[0,6,1,4,2,8,3,5,7]},{grid:[[0,4,4,0,3,3,3,3,3],[0,0,0,0,6,3,3,1,3],[0,0,0,0,6,3,3,3,3],[0,0,0,6,6,3,3,3,3],[0,6,6,6,6,6,3,3,3],[2,6,6,6,6,3,3,3,3],[5,5,5,6,6,3,3,3,3],[5,3,5,3,6,8,3,7,7],[3,3,3,3,3,3,3,7,7]],given:[],cats:[1,7,3,6,4,0,2,5,8]},{grid:[[3,3,3,3,3,5,5,5,5],[3,7,3,5,5,5,5,5,5],[7,7,5,5,4,4,4,5,5],[7,7,5,8,8,4,4,4,4],[7,7,5,8,4,4,1,1,4],[7,7,5,5,4,2,2,4,4],[2,2,2,6,2,2,2,4,4],[2,2,2,2,2,2,2,4,4],[0,2,2,2,2,2,2,4,4]],given:[5],cats:[2,7,1,4,6,8,3,5,0]},{grid:[[0,0,4,4,1,5,5,7,7],[6,0,4,1,1,1,5,7,7],[6,0,0,0,0,1,7,7,7],[6,0,0,0,0,7,7,7,7],[6,0,0,0,0,7,7,7,7],[3,3,0,0,0,0,0,7,7],[3,3,2,2,0,0,7,7,7],[3,3,2,2,0,7,7,7,7],[3,3,2,2,7,7,7,8,7]],given:[5],cats:[6,2,5,0,4,1,8,3,7]},{grid:[[2,2,2,7,7,8,8,8,8],[2,5,3,7,7,7,8,8,8],[2,3,3,3,3,8,8,8,8],[2,2,0,0,3,6,8,8,8],[2,2,2,0,8,8,8,8,8],[2,2,2,0,0,8,8,8,8],[2,2,0,0,4,4,4,8,8],[2,2,0,0,0,8,8,8,8],[2,2,0,0,8,8,8,8,1]],given:[],cats:[4,1,3,5,7,0,6,2,8]},{grid:[[8,8,8,8,8,8,4,0,0],[5,5,8,8,8,8,3,0,0],[5,5,5,8,8,8,3,3,0],[5,5,5,8,7,7,3,3,3],[5,5,5,8,8,7,7,7,7],[5,5,5,8,2,7,7,7,7],[5,5,5,5,2,7,7,7,7],[6,5,5,1,1,1,7,7,7],[6,5,1,1,1,1,7,7,7]],given:[],cats:[6,8,3,7,5,1,4,0,2]},{grid:[[0,0,0,0,0,0,0,0,7,7],[0,0,0,0,0,0,0,7,7,7],[0,9,0,0,0,0,2,7,8,7],[5,9,9,9,0,9,7,7,8,7],[5,9,9,9,9,9,9,7,8,7],[5,5,9,9,9,9,9,6,7,7],[5,4,9,9,9,9,3,6,3,7],[5,5,5,5,1,9,3,3,3,7],[5,5,5,3,1,3,3,3,3,3],[5,3,3,3,3,3,3,3,3,3]],given:[0,4],cats:[5,9,6,8,2,7,1,4,0,3]},{grid:[[1,1,2,2,2,2,2,9,9,9],[1,1,1,1,1,2,2,9,9,9],[0,0,1,1,1,3,5,9,9,9],[0,0,1,0,1,3,5,5,9,9],[0,0,0,0,0,5,5,5,9,9],[0,0,0,0,5,5,5,9,9,9],[0,0,4,0,5,5,5,9,9,9],[0,0,4,0,0,8,8,7,7,9],[0,0,4,8,8,8,8,8,8,9],[0,0,0,6,6,6,8,8,8,8]],given:[3,0],cats:[3,1,9,5,7,0,2,8,6,4]},{grid:[[3,1,1,1,0,0,9,0,0,0],[3,1,3,0,0,9,9,0,0,0],[3,3,3,3,0,0,0,0,0,0],[3,3,3,3,0,0,0,0,0,0],[3,3,3,0,0,0,7,7,7,8],[4,3,4,0,0,6,6,7,7,5],[4,4,4,2,7,7,7,7,5,5],[4,4,4,4,4,7,7,7,5,5],[4,4,4,4,4,4,7,5,5,5],[4,4,4,4,4,4,7,5,5,5]],given:[2,5],cats:[1,5,2,4,9,6,3,7,0,8]},{grid:[[2,2,2,2,2,2,2,2,2,2],[3,2,2,2,2,2,2,2,2,2],[2,2,2,2,2,2,2,2,2,5],[2,2,4,4,4,9,9,9,2,2],[2,4,4,7,7,0,0,0,0,0],[4,4,4,7,7,7,0,0,0,0],[7,7,7,7,7,7,7,0,0,0],[7,1,7,7,7,7,7,7,0,0],[7,7,7,7,7,7,6,7,7,0],[7,7,7,7,7,7,7,8,8,0]],given:[6,5],cats:[3,0,9,5,2,7,4,1,6,8]},{grid:[[0,0,0,0,0,0,0,8,0,0],[0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,1,1],[4,5,2,0,0,0,0,1,0,1],[4,5,5,5,5,0,0,0,0,0],[3,3,3,5,5,0,0,0,7,0],[3,3,3,5,5,5,7,7,7,0],[3,3,3,3,5,7,7,6,7,0],[3,3,3,6,6,6,6,6,6,9],[3,3,3,6,6,6,6,6,6,9]],given:[8,7],cats:[7,5,8,2,0,3,1,6,4,9]},{grid:[[7,7,7,7,7,7,7,7,8,8],[7,7,7,7,7,7,4,8,8,8],[7,7,7,5,5,7,4,8,8,8],[9,1,8,5,5,7,8,8,8,8],[9,9,8,8,8,8,8,8,8,8],[9,8,8,8,8,8,8,8,8,8],[9,9,9,2,2,8,8,8,2,2],[9,2,2,2,2,3,3,8,2,2],[2,2,2,2,2,2,2,2,2,6],[0,0,0,2,2,2,2,2,6,6]],given:[2],cats:[4,6,3,1,7,0,8,5,9,2]},{grid:[[4,0,2,2,3,6,6,6,6,6],[4,0,2,2,6,6,6,6,6,6],[4,0,2,2,2,6,6,6,6,6],[0,0,2,2,2,2,2,2,2,6],[0,2,2,2,2,2,2,2,2,6],[9,9,9,9,9,9,2,2,2,2],[1,1,9,9,9,1,2,2,5,5],[1,1,9,9,1,1,2,2,2,5],[1,1,1,1,1,1,1,8,2,5],[1,7,7,1,1,1,1,1,2,2]],given:[6,4],cats:[4,0,8,1,6,3,9,5,7,2]},{grid:[[5,4,4,4,4,9,9,9,9,9],[5,8,4,4,4,9,9,9,9,9],[5,5,5,4,4,9,9,9,9,9],[5,5,5,5,5,5,5,9,9,9],[5,5,5,5,7,3,3,9,9,9],[5,5,5,5,7,3,3,2,9,6],[5,5,1,1,1,3,3,2,2,2],[0,0,1,1,1,1,2,2,2,2],[1,1,1,1,1,1,1,2,2,2],[1,1,1,1,1,1,1,1,1,1]],given:[6,9],cats:[3,1,7,2,4,9,5,0,8,6]},{grid:[[5,5,5,5,5,5,5,5,5,5],[5,5,5,5,5,6,6,8,6,6],[4,1,1,3,6,6,6,6,6,6],[4,4,1,1,1,6,6,6,6,6],[4,4,4,1,1,1,1,1,6,6],[4,0,0,9,1,1,9,1,6,6],[4,7,0,9,9,9,9,1,9,6],[4,7,4,4,9,2,9,9,9,6],[4,4,4,4,2,2,2,2,9,9],[4,4,4,4,4,2,9,9,9,9]],given:[6,4],cats:[9,7,3,8,4,2,5,1,6,0]},{grid:[[3,3,6,6,6,2,2,2,2,2],[9,9,9,6,6,1,2,2,2,2],[9,9,9,6,6,1,1,1,8,2],[9,9,9,8,0,0,1,8,8,2],[9,9,5,8,0,1,1,8,8,2],[9,9,5,8,8,8,1,1,8,8],[9,5,5,5,8,8,8,8,8,8],[9,7,7,7,7,7,8,8,4,4],[9,7,7,7,7,7,8,8,8,8],[7,7,7,7,7,7,8,8,8,8]],given:[3,4],cats:[1,3,9,4,0,6,2,8,5,7]},{grid:[[6,6,6,8,8,8,0,0,0,0],[6,6,7,7,7,0,0,0,0,1],[6,7,7,7,7,0,0,0,0,0],[6,6,6,6,7,0,5,0,0,0],[6,6,3,3,5,5,5,0,0,0],[6,6,5,5,5,5,5,5,0,0],[6,4,5,5,5,9,5,9,2,2],[6,6,6,6,6,9,5,9,2,2],[6,6,6,6,6,9,9,9,2,2],[6,6,6,6,9,9,9,9,9,9]],given:[9,2],cats:[3,9,4,7,2,5,1,8,0,6]},{grid:[[6,3,3,3,3,3,3,3,3,3],[6,7,7,7,7,2,3,3,3,3],[6,6,6,6,7,2,2,3,3,0],[8,6,4,6,7,7,7,7,0,0],[8,8,4,7,7,7,0,0,0,0],[8,4,4,7,4,4,1,0,0,0],[8,5,4,4,4,0,0,0,0,0],[8,4,4,4,4,4,4,0,0,0],[8,4,4,4,4,0,0,0,0,9],[8,4,4,4,4,4,0,0,0,0]],given:[3,7],cats:[7,5,2,8,3,6,1,4,9,0]},{grid:[[9,9,9,9,8,8,8,8,4,7],[9,9,9,9,9,9,8,8,4,7],[9,9,9,9,9,9,0,8,0,7],[6,9,9,9,9,9,0,0,0,7],[1,1,1,1,1,0,0,7,7,7],[1,1,1,1,1,1,1,7,7,5],[1,1,1,1,1,7,1,7,7,5],[1,3,3,1,7,7,7,7,5,5],[1,1,3,1,5,5,5,7,5,5],[1,5,5,5,5,2,5,5,5,5]],given:[8,5],cats:[4,8,2,0,6,3,7,1,9,5]},{grid:[[8,8,8,8,8,8,8,8,8,8],[8,8,8,6,8,8,9,9,5,8],[8,8,6,6,8,9,9,5,5,7],[8,8,3,6,6,9,9,5,7,7],[8,8,3,9,9,9,9,9,9,7],[8,1,1,9,9,9,9,9,2,7],[8,9,9,9,0,0,9,9,2,7],[8,9,9,9,0,4,4,9,2,2],[8,9,0,0,0,0,4,4,2,2],[8,8,0,0,0,4,4,4,4,2]],given:[9],cats:[0,3,7,2,5,1,9,4,8,6]},{grid:[[4,8,8,8,8,8,8,8,6,6],[4,4,8,4,8,8,3,6,6,6],[0,4,4,4,7,7,3,2,2,6],[0,1,4,4,4,7,7,7,2,6],[0,1,4,4,4,4,4,2,2,2],[0,0,4,4,4,4,2,2,2,2],[0,0,4,4,4,4,4,2,2,2],[0,0,4,5,4,5,5,5,5,2],[0,0,9,5,5,5,5,5,5,5],[0,0,0,5,5,5,5,5,5,5]],given:[9,5],cats:[4,6,9,5,1,3,7,0,2,8]},{grid:[[0,0,0,9,9,9,9,9,6,6],[0,0,1,1,9,9,9,6,6,6],[7,7,7,7,9,9,9,6,6,6],[7,7,7,9,9,9,8,8,8,8],[2,7,7,9,8,8,8,8,8,8],[2,2,5,5,5,5,5,8,8,8],[3,3,5,5,3,5,5,8,8,8],[3,3,3,5,3,5,5,8,8,4],[3,3,3,3,3,3,5,8,8,4],[3,3,3,3,3,3,3,8,4,4]],given:[6,9],cats:[1,3,7,5,2,0,8,6,9,4]},{grid:[[2,2,2,2,4,4,4,4,1,1,1],[2,2,2,2,4,4,4,1,1,1,1],[2,2,2,2,2,2,4,4,1,1,1],[3,6,2,2,8,2,2,4,1,1,1],[3,6,2,2,8,2,2,2,1,1,1],[3,3,2,2,8,8,2,2,2,1,1],[3,3,3,2,2,7,2,1,1,1,1],[3,3,3,3,2,7,2,1,1,5,5],[3,3,3,3,3,3,10,10,5,5,5],[3,3,3,3,3,3,9,9,9,9,9],[3,0,0,3,3,3,3,9,9,9,9]],given:[7,2,0],cats:[6,8,3,1,4,0,5,10,7,9,2]},{grid:[[9,9,9,9,9,4,4,4,4,4,6],[9,9,9,8,4,4,4,4,4,4,6],[9,9,3,8,8,8,8,8,6,6,6],[9,9,3,8,8,8,8,8,6,6,6],[9,9,8,8,8,8,8,8,6,6,6],[9,8,8,6,8,5,8,0,0,0,6],[9,9,6,6,6,5,5,0,0,6,6],[9,9,9,6,6,6,6,2,0,6,6],[9,9,10,10,7,7,6,6,6,6,6],[9,1,10,10,10,10,10,10,6,6,6],[9,9,9,10,10,10,6,6,6,6,6]],given:[2,1,5],cats:[9,0,10,2,6,8,5,7,4,1,3]},{grid:[[7,6,6,6,10,6,1,1,1,1,1],[7,6,6,6,6,6,6,1,1,1,1],[7,7,6,6,6,6,1,1,1,1,1],[7,2,6,2,2,2,0,1,1,1,1],[2,2,2,2,2,2,0,0,1,1,1],[2,2,2,2,0,0,0,0,1,1,1],[2,2,5,5,0,0,0,9,4,3,1],[5,2,5,5,5,5,0,9,9,3,3],[5,5,5,5,5,9,9,9,9,3,3],[5,3,5,5,3,8,8,3,3,3,3],[3,3,3,3,3,3,3,3,3,3,3]],given:[5,3,2],cats:[4,2,0,9,1,6,8,3,7,5,10]},{grid:[[1,1,1,1,1,1,1,7,7,7,7],[1,1,1,1,1,1,0,0,0,7,7],[1,1,0,0,0,0,0,0,7,7,7],[1,10,0,0,0,0,0,0,0,0,7],[10,10,10,0,0,6,0,0,0,0,7],[10,10,3,3,0,0,9,9,0,0,0],[10,10,3,2,2,9,9,9,0,5,0],[10,10,3,3,2,9,9,9,9,9,0],[10,10,2,2,2,9,9,9,9,9,0],[10,10,2,9,9,9,8,8,8,0,0],[10,10,10,9,9,9,4,8,8,0,0]],given:[5,8,1],cats:[10,0,4,1,5,2,9,7,3,8,6]},{grid:[[5,1,1,5,5,4,8,8,8,8,8],[5,5,5,5,5,4,4,8,8,8,8],[5,5,5,8,8,8,8,8,8,8,8],[5,5,5,8,5,10,8,8,10,8,8],[5,5,5,5,5,10,10,10,10,10,7],[5,5,10,10,10,10,10,10,7,7,7],[9,9,10,6,10,3,10,10,10,7,7],[9,6,6,6,2,10,10,10,0,7,7],[9,9,6,6,2,2,0,0,0,7,7],[9,9,6,6,6,6,6,0,0,7,7],[9,9,9,6,6,6,6,7,7,7,7]],given:[9,3,0],cats:[2,6,1,9,7,10,5,8,4,0,3]},{grid:[[4,4,9,9,9,10,10,10,10,8,8],[4,4,10,10,10,10,10,10,10,8,8],[4,4,10,10,10,4,4,8,8,8,8],[3,4,4,4,4,4,4,8,8,8,8],[3,0,4,3,4,4,4,8,8,8,8],[3,3,3,3,4,4,4,8,8,8,8],[1,3,3,3,4,4,4,4,8,8,8],[1,5,5,5,5,4,6,6,6,8,8],[1,5,5,5,6,2,6,6,6,6,6],[1,5,6,6,6,2,6,6,6,6,6],[1,6,6,6,6,6,6,6,6,7,7]],given:[2,7,9],cats:[4,7,9,6,1,3,0,2,8,5,10]},{grid:[[2,2,2,2,2,7,7,7,9,9,9],[2,2,5,2,2,2,2,7,9,9,9],[2,2,2,2,8,8,2,7,9,9,9],[2,2,2,2,2,2,2,9,9,9,9],[2,2,2,2,2,9,9,9,9,9,4],[2,2,2,2,2,6,6,9,9,9,4],[2,2,2,3,3,3,1,9,4,4,4],[2,2,3,3,3,1,1,9,9,1,4],[2,2,3,0,1,1,1,1,1,1,4],[2,2,0,0,1,1,1,1,1,1,4],[2,10,1,1,1,1,1,1,1,1,4]],given:[7,9,4],cats:[7,2,5,0,8,6,4,10,3,9,1]},{grid:[[7,7,7,7,9,5,5,5,5,5,5],[7,7,7,7,5,5,5,5,5,5,5],[7,7,7,7,5,5,5,8,1,1,1],[7,7,7,7,7,5,5,8,8,3,3],[0,0,7,7,7,5,5,8,8,8,3],[0,0,7,7,2,2,2,8,8,3,3],[0,0,0,2,2,2,2,2,8,8,3],[0,0,0,2,2,2,2,8,8,3,3],[0,6,0,2,2,2,4,4,8,4,4],[10,10,0,0,2,4,4,4,4,4,4],[10,2,2,2,2,2,2,4,4,4,4]],given:[9,2,5],cats:[4,6,9,3,8,10,2,5,1,7,0]},{grid:[[0,0,5,5,5,5,2,2,2,2,2],[0,0,5,0,0,5,2,2,2,2,2],[0,0,0,0,0,2,2,4,3,3,3],[0,0,0,0,0,0,0,4,10,10,10],[0,0,0,0,0,0,8,4,10,10,10],[0,6,0,0,0,8,8,4,10,10,10],[0,0,0,8,8,8,8,8,8,10,10],[9,9,9,8,8,8,8,8,8,10,10],[9,9,9,8,8,8,8,8,8,7,10],[1,1,9,8,8,8,8,8,10,10,10],[9,9,9,9,8,8,8,8,10,10,10]],given:[3,6,10],cats:[4,6,8,3,7,1,10,5,9,0,2]},{grid:[[10,0,0,0,0,0,0,0,0,0,0],[10,10,0,0,0,4,0,0,0,3,0],[10,0,0,0,4,4,0,0,9,3,3],[0,0,0,0,6,6,6,9,9,9,1],[7,0,0,0,6,6,6,6,9,1,1],[7,7,7,6,6,6,6,1,1,1,1],[7,7,7,6,6,6,1,1,1,1,1],[7,7,7,5,1,1,1,1,1,1,1],[7,7,7,5,5,1,1,1,8,1,1],[7,7,7,7,7,1,1,1,8,1,1],[7,7,7,7,7,2,2,8,8,1,1]],given:[8,6,2],cats:[0,5,9,7,2,4,1,10,3,8,6]},{grid:[[7,7,7,2,7,7,7,7,7,7,7],[7,7,7,7,7,7,7,7,7,7,7],[7,7,5,7,7,7,7,8,8,8,7],[7,5,5,5,5,5,5,8,10,10,10],[7,5,5,5,0,0,5,8,8,10,10],[7,1,1,1,1,1,10,10,10,10,10],[7,7,1,1,1,10,10,10,10,3,3],[7,7,1,1,1,10,10,10,10,10,3],[7,7,1,1,9,6,9,9,9,9,9],[1,1,1,9,9,6,9,9,9,9,4],[9,9,9,9,9,9,9,9,9,9,9]],given:[10,5],cats:[3,0,8,2,4,1,9,7,5,10,6]},{grid:[[5,3,3,3,3,3,10,10,9,9,9],[5,5,3,3,3,3,3,3,9,9,9],[5,5,3,3,3,6,3,9,9,9,9],[5,5,3,3,3,6,6,9,9,9,9],[5,5,5,3,3,3,6,9,9,9,9],[5,2,8,8,3,3,9,9,9,9,0],[5,2,8,8,3,1,9,9,9,9,9],[5,8,8,8,1,1,1,1,1,9,9],[5,1,1,1,1,1,1,1,4,9,9],[1,1,7,1,1,1,1,1,4,9,9],[1,1,7,1,1,1,1,1,1,9,9]],given:[3,10],cats:[6,4,9,5,0,10,1,3,8,2,7]},{grid:[[8,8,8,8,8,8,1,1,6,6,1],[8,8,8,8,8,8,1,1,1,1,1],[8,8,8,0,9,9,1,1,1,9,1],[8,0,8,0,9,9,9,9,9,9,1],[8,0,0,0,5,5,5,5,5,5,5],[8,0,5,5,5,5,5,10,10,10,5],[8,0,5,5,3,7,7,10,10,10,10],[0,0,0,3,3,3,3,10,10,2,2],[0,0,3,3,3,3,3,10,10,10,10],[3,4,4,3,3,3,3,3,10,10,10],[3,3,3,3,3,10,10,10,10,10,10]],given:[8,2,10],cats:[8,0,7,5,1,3,6,9,4,2,10]},{grid:[[7,7,7,7,10,10,10,10,10,10,6],[7,3,7,10,10,10,10,9,10,10,6],[2,3,3,3,10,10,10,10,10,10,6],[2,3,3,3,10,10,10,10,0,0,6],[2,3,8,8,10,10,10,10,6,6,6],[2,3,8,8,10,10,10,10,4,6,6],[3,3,8,8,8,8,5,6,6,6,6],[3,3,5,8,5,5,5,6,6,6,6],[5,5,5,5,5,5,1,1,6,6,6],[5,5,5,5,5,1,1,1,6,6,6],[5,5,5,5,5,5,1,1,6,6,6]],given:[8,9,4],cats:[2,7,5,9,0,8,3,1,4,6,10]},{grid:[[6,9,1,1,8,8,8,8,8,3,3],[6,6,1,1,1,8,8,8,3,3,3],[6,6,6,4,4,8,8,8,8,3,3],[6,6,6,6,4,8,8,8,3,3,3],[6,6,6,6,4,4,4,8,10,10,3],[6,6,6,6,7,5,0,0,10,10,3],[6,6,6,6,7,5,0,0,10,3,3],[6,6,6,6,7,2,0,0,0,0,0],[6,6,7,7,7,2,2,0,0,0,0],[6,7,7,7,7,2,2,2,2,2,2],[7,7,7,7,7,2,2,2,2,2,2]],given:[10,8,5],cats:[1,3,8,10,4,9,5,0,7,2,6]},{grid:[[2,2,7,7,7,7,1,1,1,1,1],[0,2,7,7,7,7,1,1,1,1,1],[2,2,7,7,7,5,5,1,1,1,1],[2,2,2,2,5,5,5,5,4,4,10],[2,2,2,2,5,5,5,10,10,10,10],[2,2,2,5,5,10,10,10,10,8,8],[2,2,9,9,9,10,10,10,8,8,3],[2,2,9,9,6,10,10,10,10,8,3],[6,6,6,6,6,10,10,10,10,8,3],[6,6,6,6,6,10,10,10,3,3,3],[6,6,6,6,10,10,10,10,3,3,3]],given:[8,9,7],cats:[6,0,2,8,5,1,3,7,9,4,10]}];var Le=i=>document.querySelector(i),dn=Le("#board"),je=ud(dn),Td=Le("section"),Ns=Le("dialog"),Ed="pawpatch.v1",St=gd(Le("#fx"),Le(".shell")),uh=_d(Le("#thread")),_h=xd(Le("#garden")),Ke={};try{Ke=JSON.parse(localStorage.getItem(Ed))||{}}catch{}typeof Ke!="object"&&(Ke={});Ke.games??={};Ke.zh??=navigator.language.startsWith("zh");Ke.bgm??=75;Ke.sfx??=100;Ke.nature??=60;function Nn(){try{localStorage.setItem(Ed,JSON.stringify(Ke))}catch{}}var Ne=(i,e)=>Ke.zh?i:e;function xh(i,e,t=320){dt||i.animate([{transform:"none"},{transform:e},{transform:"none"}],{duration:t,easing:"ease-out"})}var Qt=i=>{Ke.muted||navigator.vibrate?.(i)},gc,it=ru(Ke,()=>gc?.position()||0);gc=kh(Le("#music"),Ke,Nn,Ne,it.musicGain,Ad);function Ad(i,e){let t=Le("#"+i);t.value=e?Ke[i]:0,Le('output[for="'+i+'"]').value=t.value+"%"}function Wr(){for(let[i,e,t,n,s]of[["sound","sfx",!Ke.muted,"\u97F3\u6548","effects"],["wild","nature",!Ke.quiet,"\u81EA\u7136\u58F0","nature sounds"]]){Ad(e,t);let r=Le("#"+i);r.setAttribute("aria-pressed",String(t)),r.ariaLabel=Ne(n,s),r.title=t?Ne("\u5173\u95ED"+n,"Mute "+s):Ne("\u5F00\u542F"+n,"Play "+s)}}Le("#sound").onclick=()=>{Ke.muted=!Ke.muted,it.volume(),Wr(),Nn(),Ke.muted?it.stop():it.touch(0)};Le("#wild").onclick=()=>{Ke.quiet=!Ke.quiet,it.unlock(),it.volume(),Wr(),Nn()};Le("#bgm").oninput=i=>{let e=i.target.valueAsNumber;e&&(Ke.bgm=e),Ke.music=e>0,gc.sync(),Nn()};Le("#sfx").oninput=i=>{let e=i.target.valueAsNumber;e&&(Ke.sfx=e),Ke.muted=!e,Ke.muted&&it.stop(),it.volume(),Wr(),Nn()};Le("#sfx").onchange=()=>it.touch(0);Le("#nature").oninput=i=>{let e=i.target.valueAsNumber;e&&(Ke.nature=e),Ke.quiet=!e,it.volume(),Wr(),Nn()};var Ln=Wh.map(i=>i.id),fh=i=>Ln.indexOf(i)+1;function dh(i){let e=Math.floor(Ln.indexOf(i)/20);return Ne(["\u5165\u95E8","\u8F7B\u677E","\u8FDB\u9636","\u6311\u6218","\u9AD8\u624B"][e],["Starter","Easy","Medium","Hard","Expert"][e])}var Un,Rt,Be,$e,pi,Ge,Vr,Jn=[],It=!1,Pt=!1,Hr=[],Ds=new Set,ph=[],pc,hh=0,be,Xt,Xr,Hi=-1,Ft=-1,mi,Ls,di,Us,qr=i=>pi[Math.floor(i/Be)]===i,kt=i=>i%Be/(Be-1)*2-1,vh=(i,e)=>Math.hypot(i%Be-e%Be,Math.floor(i/Be)-Math.floor(e/Be)),yh=i=>yd(Un,Math.floor(i/Be),Ne),Mh=()=>Object.keys(Ge.red).length;function Wi(i){let e=dn.getBoundingClientRect(),t=e.width/Be;return[e.left+(i%Be+.5)*t,e.top+(Math.floor(i/Be)+.5)*t,t]}function Dn(i,e){dt?e():ph.push(setTimeout(e,i))}var mc=new Set;function Gr(i,e,t){e?mc.add(i):mc.delete(i),it.purr(mc.size>0,t)}function Cd(){let i=performance.now();!It&&!Pt&&!Ns.open&&!document.hidden&&(Ge.time+=(i-Vr)/1e3),Vr=i}function Yr(i,e=!1,t=!1){Xi(),gi(),ph.forEach(clearTimeout),ph=[],xc(),mc.clear(),it.purr(!1),Hi=-1,Ns.close(),Pt=It=!1,Un=Ke.index=i,Rt=Is[i],Be=Rt.grid.length,pi=Rt.cats.map((s,r)=>r*Be+s);let n=Rt.given.map(s=>pi[s]);Ge=Ke.games[i]??={},(e||!Ge.cells)&&Object.assign(Ge,{cells:Rt.grid.flat().map((s,r)=>n.includes(r)?2:0),time:0,gold:{},completed:{},red:{},peak:0}),Ge.red??={},$e=Ge.cells,$e.forEach((s,r)=>{s===1&&qr(r)&&(Ge.red[r]=!0)}),Id(),Ge.gold||(Ge.gold={},Qr(Rt.grid,$e,Ge.red).forEach((s,r)=>{s===Tt.gold&&(Ge.gold[r]=!0)})),Ge.completed??={},Yi($e,Rt.grid,Ge.completed),It=$e.filter(s=>s===2).length===Be,It&&Ld(),Jn=[],Xt=be=null,Ft=-1,Vr=performance.now(),Us=null,Td.classList.remove("over"),je.reset(Rt.grid,Object.fromEntries(pi.map((s,r)=>[s,n.includes(s)?0:1+(r*3+i)%4]))),uh.reset(Be*Be),Rd(),_h.set(Be,Object.keys(Ge.completed).length,Un),pn(void 0,!0),t||it.unfold(),It?Nd():Mh()>=2&&Fd()}function Rd(){gi(),Bh(Be,Ne),St.theme(Be),it.theme(Be),Le("#mixer").title=Le("#mixer").ariaLabel=Ne("\u8C03\u8282\u97F3\u91CF","Volume"),Le("#bgmLabel").textContent=Ne("\u80CC\u666F\u97F3\u4E50","Music"),Le("#sfxLabel").textContent=Ne("\u97F3\u6548","Sound effects"),Le("#natureLabel").textContent=Ne("\u81EA\u7136\u58F0","Nature"),gc.musicTheme(Be),Wr(),document.documentElement.lang=Ke.zh?"zh-CN":"en",Le("#rule").textContent=Ne("\u6BCF\u884C\u3001\u6BCF\u5217\u3001\u6BCF\u79CD\u989C\u8272\u5404\u4E00\u53EA\u732B\uFF0C\u659C\u89D2\u4E5F\u8981\u9694\u5F00","One cat per row, column and color. No touching, even diagonally."),Le("#lang").textContent=Ne("EN","\u4E2D\u6587"),Le("#level").textContent=Ne("\u7B2C "+fh(Un)+" \u5173","Level "+fh(Un)),Le("#levels").title=dh(Un),Le("#purr").title=Ne("\u6BCF 8 \u6B21\u597D\u64CD\u4F5C\uFF0C\u732B\u54AA\u5C31\u547C\u565C\u4E00\u6B21","Every 8 good moves earn a purr"),Le("#undo span").textContent=Ne("\u64A4\u9500","Undo"),Le("#reset span").textContent=Ne("\u91CD\u6765","Reset"),Le("#hint span").textContent=Ne("\u63D0\u793A","Hint"),Le("#help").ariaLabel=Ne("\u73A9\u6CD5\u8BF4\u660E","How to play"),Le("#close").ariaLabel=Ne("\u5173\u95ED","Close"),jt(),Us?.()}function jt(i,e=!1){clearTimeout(pc);let t=performance.now();if(i&&!e&&t-hh<1200){pc=setTimeout(()=>jt(i),hh+1200-t);return}hh=i?t:0;let n=Le("#note"),s=i||(Mh()?Ne("\u518D\u9047\u5230\u4E00\u4E2A\u7EA2\u53C9\uFF0C\u8FD9\u5757\u62FC\u5E03\u5C31\u8981\u91CD\u65B0\u94FA","One more red \xD7 and this quilt starts over"):Ne("\u5355\u51FB\u6216\u6ED1\u52A8\u6253\u53C9 \xB7 \u53CC\u51FB\u6216\u957F\u6309\u627E\u732B","Tap or drag to cross out \xB7 Double-tap or hold for a cat"));n.textContent!==s&&!dt&&n.animate([{opacity:0,transform:"translateY(5px)"},{opacity:1,transform:"none"}],{duration:260,easing:"ease-out"}),n.textContent=s,i&&(pc=setTimeout(()=>jt(),3e3))}function Id(){for(let i of Object.keys(Ge.red))$e[i]!==2&&($e[i]=1)}var bh=()=>Hi<0?$e:$e.map((i,e)=>e===Hi?1:i);function Pd(){return Qr(Rt.grid,bh(),Ge.red,Ge.gold).map((i,e)=>i===Tt.gold&&!Ge.gold[e]?Tt.pencil:i)}var Sh=i=>Hr[i]===Tt.green||Hr[i]===Tt.gold;function Fs(i,e=!1){Hr=Pd(),Ds=It?new Set($e.flatMap((t,n)=>t===2?[]:[n])):Xh($e,Rt.grid,Ge.completed),je.paint(bh(),Hr,Ds,i,e),wx(e)}function pn(i,e){Le("#score").textContent=$e.filter(t=>t===2).length+" / "+Be,Le("#undo").disabled=It||!Jn.length,Fs(i,e),Nn()}var Ps=8;function wx(i){let e=It?Be*Be:$e.filter((a,c)=>a===2||Sh(c)).length,t=uh.sew(e,i),n=Ge.peak||0;Ge.peak=Math.max(n,e-Rt.given.length);let s=Math.floor(Ge.peak/Ps),r=Le("#purr"),o=()=>r.style.setProperty("--fill",It?1:Ge.peak%Ps/Ps);if(i||s===Math.floor(n/Ps)?o():(r.style.setProperty("--fill",1),Dn(640,o)),r.lastElementChild.textContent=s?"\xD7"+s:"",r.setAttribute("aria-label",Ne("\u547C\u565C ","Purrs ")+s),!(i||dt)){if(t>0){let[a,c]=uh.tip();St.sparks(a,c,4,26)}Ge.peak>n&&xh(r.firstElementChild,"scale(1.28)"),!It&&s>Math.floor(n/Ps)&&Tx(s)}}function Tx(i){let e=Le("#purr").getBoundingClientRect();it.flow(.32),Dn(320,()=>{St.hearts(e.left+e.width/2,e.top,5,46),St.shower(14,1.4),St.gust(2.6),pi.filter(t=>$e[t]===2).forEach((t,n)=>je.hop(t,n*70,.2,1700)),Gr("all",!0),Dn(1500,()=>Gr("all",!1)),mi||jt($n("purr",Ne)+" \xD7"+i)})}function Gi(){Jn.length===150&&Jn.shift(),Jn.push($e.slice())}function wh(i,e=110){let t=new Map;return i.forEach(({name:n,cat:s,cells:r},o)=>{let a=e+o*260,[c,l]=Wi(s);it.cue(n,kt(s),a/1e3);for(let f of r){let d=a+vh(s,f)*62;Ds.has(f)?Dn(d,()=>je.twirl(f)):t.has(f)||t.set(f,d)}let h=_h.next(),u=h.at;St.seed([c,l],u,(a+140)/1e3,()=>{h.up(),it.sprout(u[0]/innerWidth*2-1)})}),i.length&&(Qt([12,46,12,46,16]),Dn(e,()=>{!mi&&!It&&jt(i.length>1?lh("many",Be,Ne,i.length):lh(i[0].name,Be,Ne,yh(i[0].cat)))})),t}function Ld(){return Yi($e.map(i=>i===2?2:1),Rt.grid,Ge.completed)}var dc=0,Md=-1/0;function Dd(i,e=0){let[t,n,s]=Wi(i),r=Qr(Rt.grid,bh(),Ge.red,Ge.gold)[i],o=performance.now();if(dc=o-Md<2600?dc+1:0,Md=o,r===Tt.gold)if(Ge.gold[i])it.mark(kt(i),dc,e),je.pop(i,.24);else{let a=ks(Rt.grid,$e,Ge.red,Ge.gold).proofs[i];Ge.gold[i]=!0,a&&jt("\u2726 "+Vh(a.kind,Ne)),it.gold(kt(i)),Qt([14,30,22]),je.pop(i,.4,2.2),St.gust(2),St.sparks(t,n,10,s),St.petals(t,n,4,s)}else r===Tt.green?(it.mark(kt(i),dc,e),Qt(9),je.pop(i,.26),St.petals(t,n,e?2:3,s)):(it.guess(kt(i),e),Qt(6),je.pop(i,.17))}function Th(i,e){$e[i]=1,Dd(i,e);let t=wh(Yi($e,Rt.grid,Ge.completed));Fs((n,s)=>s==="open"&&t.get(n)||0)}function Eh(i){$e[i]=0,it.erase(kt(i)),Qt(5),je.pop(i,.1),Fs()}function Ex(i){let[e,t,n]=Wi(i),s=Hr,r=Math.floor(i/Be);if(Gi(),$e[i]=2,it.cat(r%3,kt(i)),Qt([20,40,30]),je.pop(i,.46,2.7),St.gust(2.3),je.beam(i,[...new Set(Object.values(jr(Rt.grid,i)).flat())],90),St.hearts(e,t,5,n),St.petals(e,t,9,n),xh(Le("#score").parentElement,"scale(1.16) rotate(-2deg)",420),$e.filter(l=>l===2).length===Be){Ax(i);return}let o=Pd(),a=$e.flatMap((l,h)=>s[h]===Tt.pencil&&o[h]===Tt.green?[h]:[]);jt($n("found",Ne,yh(i))),a.length&&(it.confirm(a.length,kt(i),.42),Dn(900,()=>{!mi&&!It&&jt(a.length>1?$n("right",Ne,a.length):$n("one",Ne))}));let c=wh(Yi($e,Rt.grid,Ge.completed),a.length?620:260);pn((l,h)=>h==="open"?c.get(l)||0:a.includes(l)?340+vh(i,l)*72:0)}function mh(i){if(Hi=-1,Pt||It||i<0||$e[i]===2)return;if(qr(i)){Ex(i);return}if(it.miss(kt(i)),Qt([8,60,8]),je.pop(i,.12),jt($n("none",Ne)),$e[i]===1){pn();return}Gi(),$e[i]=1;let e=wh(Yi($e,Rt.grid,Ge.completed),240);pn((t,n)=>n==="open"&&e.get(t)||0)}function Ax(i){Cd(),It=!0,Ge.best=Math.min(Ge.best??1/0,Ge.time);let e=Ld(),t=.15;jt($n("found",Ne,yh(i))),pn((n,s)=>s==="open"?430+vh(i,n)*88:0),e.forEach((n,s)=>{let r=_h.next();Dn(500+s*45,r.up)}),Dn(520,()=>{it.finale(pi.map(kt),t),pi.forEach((n,s)=>je.hop(n,s*t*1e3,.5,5200)),St.shower(54,3.4),St.gust(3.5),je.breeze()}),pi.forEach((n,s)=>Dn(520+s*t*1e3,()=>{let[r,o,a]=Wi(n);St.hearts(r,o,2,a)})),Qt([20,60,20,60,20,60,40]),Dn(1150,Nd)}function Ud(i,e,t,n){Le("#card").innerHTML="<h2>"+i+"</h2><p>"+e+'</p><button class="go">'+t+"</button>",Le("#card .go").onclick=n,Td.classList.add("over")}function Nd(){Us=()=>{let i=Object.values(Ke.games).filter(s=>s.best!=null).length===100,e=fh(Un),t=[...Ln.slice(e),...Ln.slice(0,e-1)].find(s=>Ke.games[s]?.best==null)??Ln[e]??-1,n=Object.keys(Ge.gold).length;Ud(i?Ne("\u767E\u5757\u62FC\u5E03\u5168\u90E8\u5B8C\u6210","All 100 quilts complete"):$n("won",Ne),[Ne("\u7B2C "+e+" \u5173","Level "+e),n?Ne("\u91D1\u53C9","Gold")+" \xD7"+n:"",Ne("\u547C\u565C","Purrs")+" \xD7"+Math.floor(Ge.peak/Ps)].filter(Boolean).join(" \xB7 "),t<0?Ne("\u9009\u5173","Levels"):Ne("\u4E0B\u4E00\u5757\u62FC\u5E03","Next quilt"),()=>t<0?kd():Yr(t,Ke.games[t]?.best!=null))},Us()}function Fd(){Pt=!0,clearTimeout(Xr),xc(),Xt=null,je.focus(-1,-1),je.nap(),pn(void 0,!0),Us=()=>Ud(Ne("\u8FD9\u4E00\u5C40\u5148\u5230\u8FD9\u91CC","Let\u2019s pause here"),Ne("\u4E24\u53EA\u732B\u88AB\u6253\u4E86\u53C9\uFF0C\u91CD\u65B0\u94FA\u4E00\u5757\u5C31\u597D","Two cats got crossed out. Lay it out afresh"),Ne("\u91CD\u65B0\u94FA\u597D","Start afresh"),()=>Yr(Un,!0)),Us()}function _c(i){if(Hi=-1,Ge.red[i]=!0,$e[i]=1,it.oops(kt(i)),Qt(28),je.pop(i,.14),Mh()>=2){it.rest(.55),Fd();return}jt(Ne("\u8FD9\u683C\u6709\u53EA\u732B\u5728\u7761\uFF0C\u53CC\u51FB\u62B1\u51FA\u6765\u5C31\u597D","A cat is asleep here. Double-tap to pick it up"),!0)}function zr(i){let e=dn.getBoundingClientRect();return[(i.clientX-e.left)*Be/e.width,(i.clientY-e.top)*Be/e.height]}var Od=([i,e])=>i<0||i>=Be||e<0||e>=Be?-1:Math.floor(e)*Be+Math.floor(i);function Xi(){clearTimeout(Xr),Xt?.candidate&&(_c(Xt.i),Pt||pn()),Xt=null}function xc(){be&&(clearTimeout(be.timer),clearInterval(be.beat),St.release(),je.pet(-1),je.focus(-1,-1),be.purring&&(Gr("hand",!1),Qt(0)),be=null)}function Bd(i){let[e,t,n]=Wi(i);je.pet(i),je.pop(i,.2),it.mew(Math.floor(i/Be)%3,kt(i)),Qt(12),St.hearts(e,t,2,n),be.pet=!0,be.timer=setTimeout(()=>{be.purring=!0,Gr("hand",!0,kt(i));let s=0,r=()=>{St.hearts(e,t,1,n),s++%4===0&&Qt(Array.from({length:52},(o,a)=>a%2?25:13))};r(),be.beat=setInterval(r,300)},260)}function gh(i,e){if($e[i]===2){e?je.hop(i):Bd(i);return}let[t,n,s]=Wi(i);je.twirl(i),St.petals(t,n,3,s),Qt(7),e?it.mark(kt(i),0,e):it.touch(kt(i))}dn.oncontextmenu=i=>i.preventDefault();dn.onpointerdown=i=>{if(Le("#volume:popover-open")||be||!i.isPrimary)return;let e=zr(i),t=Od(e);if(t<0)return;if(Pt){je.pop(t,.1),xh(Le("#card .go"),"scale(1.05)",360);return}let n=Xt?.i===t,s=Xt;if(Xt&&!n&&Xi(),Pt)return;if(gi(),dn.setPointerCapture(i.pointerId),Ft=t,be={id:i.pointerId,i:t,prev:t,at:e},je.focus(t,t),je.look(e[0]/Be,e[1]/Be),It||$e[t]===2){Xt=null,It&&(be.toy=!0),It?gh(t,0):Bd(t);return}if(Ds.has(t)){Xt=null,be.flower=!0,be.mode=1,gh(t,0);return}if(n||i.button===2){clearTimeout(Xr),s?.erased&&n&&($e[t]=1,Jn.pop()),Xt=null,be.done=!0,mh(t);return}be.had=$e[t]===1,be.mode=be.had&&!Sh(t)&&!Ge.red[t]?0:1,be.had||(qr(t)?(be.candidate=!0,Hi=t,Dd(t),Fs()):(be.saved=!0,Gi(),Th(t,0)));let[r,o,a]=Wi(t);St.hold(r,o,Math.max(38,a*.64),170,330),be.timer=setTimeout(()=>{St.release(),be.done=!0,mh(t)},500)};function bd(i,e){if(!(i<0||$e[i]===2||Ge.red[i])){if(be.mode===0){if($e[i]!==1||Sh(i))return}else{if($e[i]===1){Ds.has(i)&&je.twirl(i);return}if(qr(i)){be.saved||(Gi(),be.saved=!0),_c(i),Pt||Fs();return}}be.saved||(Gi(),be.saved=!0),be.mode?Th(i,e):Eh(i)}}function Cx([i,e]){let t=be.prev%Be,n=Math.floor(be.prev/Be),s=be.axis==="y"?.32:.1,r=be.axis==="x"?.32:.1,o=(d,g,_)=>d<g-_||d>g+1+_?Math.max(0,Math.min(Be-1,Math.floor(d))):g,a=o(i,t,s),c=o(e,n,r);if(a===t&&c===n||!be.drag&&Math.hypot(i-be.at[0],e-be.at[1])<.34)return;let l=a-t,h=c-n,u=Math.max(Math.abs(l),Math.abs(h)),f=l>0||!l&&h<0?1:-1;if(!(!be.drag&&(be.drag=!0,clearTimeout(be.timer),St.release(),Xt=null,clearTimeout(Xr),be.toy?Rx():be.candidate?(_c(be.i),Pt||Fs()):be.had&&!be.mode&&bd(be.i,f),Pt))){be.axis=l&&h?null:l?"x":"y";for(let d=1;d<=u&&!Pt;d++){let g=n*Be+t+Math.round(l*d/u)+Be*Math.round(h*d/u);be.toy?gh(g,f):bd(g,f)}Pt||(be.prev=c*Be+a,je.focus(be.prev,be.prev))}}function Rx(){clearInterval(be.beat),je.pet(-1),be.purring&&(Gr("hand",!1),Qt(0),be.purring=!1)}dn.onpointermove=i=>{if(!be){i.pointerType==="mouse"&&je.focus(Od(zr(i)),-1);return}if(be.id!==i.pointerId)return;let e=zr(i);if(je.look(e[0]/Be,e[1]/Be),be.done||be.pet&&!be.toy)return;let t=i.getCoalescedEvents?.()||[];for(let n of t.length?t:[i]){if(Pt||!be)return;Cx(zr(n))}};dn.onpointerleave=()=>{be||je.focus(-1,-1)};dn.onpointercancel=()=>{be&&(xc(),Hi=-1,pn())};dn.onpointerup=i=>{if(!be||i.pointerId!==be.id)return;let{i:e,drag:t,done:n,pet:s,toy:r,flower:o,had:a,candidate:c}=be;xc(),i.pointerType!=="mouse"&&setTimeout(()=>{be||je.look()},900),!(s||r||o&&!t)&&(!t&&!n&&(a?Ge.red[e]?(je.pop(e,.12),it.guess(kt(e)),jt(Ne("\u732B\u54AA\u5C31\u5728\u8FD9\u91CC\uFF0C\u53CC\u51FB\u6216\u957F\u6309\u62B1\u51FA\u6765","The cat is right here. Double-tap or hold"),!0),Xt={i:e}):(Gi(),Eh(e),Xt={i:e,erased:!0}):Xt={i:e,candidate:c},Xr=setTimeout(Xi,c?650:480)),pn())};dn.onkeydown=i=>{let e={ArrowRight:1,ArrowLeft:-1,ArrowUp:-Be,ArrowDown:Be};if(!(It||be)&&(Xi(),!Pt)){if(gi(),Ft<0&&(Ft=0),i.key in e)Ft=Math.min(Be*Be-1,Math.max(0,Ft+e[i.key]));else if(i.key==="Enter")mh(Ft);else if(i.key===" "&&$e[Ft]!==2){if(Ge.red[Ft])return;qr(Ft)?(_c(Ft),Pt||pn()):Ds.has(Ft)?(je.twirl(Ft),it.touch(kt(Ft))):(Gi(),$e[Ft]?Eh(Ft):Th(Ft,0),pn())}else return;i.preventDefault(),je.focus(Ft,-1)}};function Ah(i,e,t,n){Xi(),gi(),Le("dialog h2").textContent=i,Le("article").innerHTML=e+(t?'<button class="go">'+t+"</button>":""),t&&(Le("article .go").onclick=n),Ns.showModal()}function Ix(i,e){let t=i.width=i.height=e.length,n=i.getContext("2d");e.flat().forEach((s,r)=>{n.fillStyle="#"+hc[s].toString(16).padStart(6,"0"),n.fillRect(r%t,Math.floor(r/t),1,1)})}function kd(){let i=s=>Ke.games[s]?.best!=null,e=Ln.filter(i).length,t=Ln.map((s,r)=>{let o=Is[s].grid.length,a=[i(s)?"done":Ke.games[s]?.peak?"begun":"",Un===s?"current":""].join(" ");return'<button title="'+dh(s)+" \xB7 "+o+"\xD7"+o+'" class="'+a+'">'+(i(s)?"<canvas></canvas>":"")+"<span>"+(r+1)+"</span></button>"}),n=Array.from({length:5},(s,r)=>{let o=Ln.slice(r*20,r*20+20);return"<h3>"+dh(o[0])+"<small>"+o.filter(i).length+' / 20</small></h3><div class="list">'+t.slice(r*20,r*20+20).join("")+"</div>"});Ah(Ne("\u767E\u5757\u62FC\u5E03","A hundred quilts")+" \xB7 "+e+"/100",n.join("")),document.querySelectorAll(".list button").forEach((s,r)=>{let o=Ln[r],a=s.querySelector("canvas");a&&Ix(a,Is[o].grid),s.onclick=()=>Yr(o,Ke.games[o]?.cells?.filter(c=>c===2).length===Is[o].grid.length)}),Le(".current").scrollIntoView({block:"nearest"})}Le("#levels").onclick=kd;Le("#lang").onclick=()=>{Ke.zh=!Ke.zh,Rd(),Nn()};Le("#help").onclick=()=>Ah(Ne("\u600E\u4E48\u73A9\uFF1F","How to play"),Ne("<p>\u6BCF\u884C\u3001\u6BCF\u5217\u3001\u6BCF\u79CD\u989C\u8272\u5404\u85CF\u7740\u4E00\u53EA\u732B\u3002\u732B\u54AA\u4E4B\u95F4\u8981\u9694\u5F00\uFF0C\u659C\u89D2\u4E5F\u7B97\u76F8\u90BB\u3002</p><p>\u5355\u51FB\u683C\u5B50\u6253\u53C9\uFF0C\u518D\u70B9\u4E00\u6B21\u64E6\u6389\uFF0C\u6309\u4F4F\u6ED1\u52A8\u53EF\u4EE5\u8FDE\u7740\u6253\u3002\u53CC\u51FB\u6216\u957F\u6309\u5C31\u80FD\u62B1\u51FA\u732B\u54AA\u3002\u5976\u6CB9\u8272\u7684\u732B\u662F\u5DF2\u77E5\u7EBF\u7D22\u3002</p><p><b>\u7EFF\u53C9</b>\u7531\u627E\u5230\u7684\u732B\u76F4\u63A5\u6392\u9664\u3002<b>\u91D1\u53C9</b>\u6765\u81EA\u4F60\u81EA\u5DF1\u7684\u63A8\u7406\uFF1A\u5148\u4EB2\u624B\u6807\u51FA\u6392\u9664\u9879\uFF0C\u518D\u7528\u7EFF\u53C9\u548C\u91D1\u53C9\u5F80\u4E0B\u63A8\u3002<b>\u68D5\u53C9</b>\u662F\u731C\u6D4B\uFF0C\u731C\u5BF9\u4E86\u4F1A\u81EA\u5DF1\u53D8\u7EFF\u3002</p><p>\u4E00\u53EA\u732B\u7684\u6574\u884C\u3001\u6574\u5217\u3001\u8EAB\u8FB9\u4E00\u5708\u6216\u6574\u5757\u989C\u8272\u90FD\u6807\u597D\uFF0C\u5C31\u4F1A\u5F00\u82B1\uFF0C\u91D1\u53C9\u4F1A\u5F00\u6210\u91D1\u82B1\u3002\u6BCF 8 \u6B21\u597D\u64CD\u4F5C\uFF0C\u732B\u54AA\u547C\u565C\u4E00\u6B21\u3002\u732B\u54AA\u53EF\u4EE5\u968F\u65F6\u6478\u3002</p><p><b>\u7EA2\u53C9</b>\u8BF4\u660E\u90A3\u683C\u85CF\u7740\u732B\uFF0C\u53CC\u51FB\u62B1\u51FA\u6765\u5C31\u597D\u3002\u4E00\u5C40\u91CC\u51FA\u73B0\u4E24\u4E2A\u7EA2\u53C9\uFF0C\u5C31\u91CD\u65B0\u94FA\u8FD9\u5757\u62FC\u5E03\u3002</p>","<p>One cat hides in each row, column and color. Cats never touch, even diagonally.</p><p>Tap to cross a square out, tap again to erase, drag to cross out several. Double-tap or hold to pick up a cat. Cream cats are clues.</p><p><b>Green</b> crosses follow from cats you know. <b>Gold</b> ones come from your own reasoning: mark the exclusions first, then build on green and gold. <b>Brown</b> ones are guesses, and turn green when they prove right.</p><p>Finish a cat\u2019s row, column, surroundings or patch and it blooms. Gold crosses become golden flowers. Every 8 good moves earn a purr. Pet the cats whenever you like.</p><p>A <b>red</b> cross means a cat is hiding there. Double-tap to pick it up. Two red crosses in one round, and the quilt starts over.</p>"),Ne("\u5F00\u59CB\u5427","Let\u2019s play"),()=>Ns.close());Le("#undo").onclick=()=>{if(!Jn.length||It||Pt||be||(gi(),Xi(),Pt||!Jn.length))return;let i=Jn.pop();it.erase(0),i.forEach((e,t)=>{e!==$e[t]&&je.pop(t,.12)}),$e=Ge.cells=i,Id(),pn()};Le("#reset").onclick=()=>Ah(Ne("\u91CD\u65B0\u94FA\u4E00\u5757\uFF1F","Lay it out again?"),"<p>"+Ne("\u8FD9\u4E00\u5C40\u7684\u6807\u8BB0\u90FD\u4F1A\u6E05\u7A7A\uFF0C\u7EA2\u53C9\u4E5F\u4E00\u8D77\u6E05\u6389\u3002","All marks in this round are cleared, red ones too.")+"</p>",Ne("\u91CD\u6765","Reset"),()=>Yr(Un,!0));function gi(){mi&&(di.remove(),mi=null,Le("#hint span").textContent=Ne("\u63D0\u793A","Hint"),Le("#note").classList.remove("coaching"),jt())}function Sd(){let{text:i,glow:e,point:t}=mi[Ls],n=new Set(e);di.replaceChildren();for(let s=0;s<Be*Be;s++){let r=document.createElement("i");s===t?r.className="target":n.has(s)&&(r.className="source"),di.append(r)}clearTimeout(pc),Le("#note").classList.add("coaching"),Le("#note").textContent=Ls+1+"/4 \xB7 "+i,Le("#hint span").textContent=Ls===3?Ne("\u6536\u8D77","Close"):Ne("\u7EE7\u7EED","More")}Le("#hint").onclick=()=>{if(Pt||It||be||(Xi(),Pt))return;if(it.click(),mi){Ls===3?gi():(Ls++,Sd());return}let i=Hh(Rt.grid,$e,Ge.red,Ge.gold,Ft);if(!i){jt(Ne("\u68C0\u67E5\u4E00\u4E0B\u68D5\u53C9\uFF0C\u8BD5\u7740\u64E6\u6389\u63A8\u6D4B\u3002","Try erasing a pencil mark."));return}mi=Gh(Rt.grid,$e,i,Ne),Ls=0,di=document.createElement("div"),di.className="overlay",di.style.gridTemplateColumns="repeat("+Be+",1fr)",di.setAttribute("aria-hidden","true"),dn.append(di),Sd()};document.addEventListener("keydown",i=>{i.key==="Escape"&&gi()});Le("#close").onclick=()=>Ns.close();Ns.onclose=()=>{Vr=performance.now()};var wd=-1/0;function zd(){let i=performance.now();Pt||i-wd<900||(wd=i,je.stir())}for(let i of["pointerdown","pointermove","keydown","wheel"])document.addEventListener(i,zd,{passive:!0});document.addEventListener("pointermove",i=>{if(be||i.pointerType!=="mouse")return;let e=zr(i);je.look(e[0]/Be,e[1]/Be)},{passive:!0});document.documentElement.addEventListener("pointerleave",()=>je.look());document.addEventListener("visibilitychange",()=>{Vr=performance.now(),Nn()});window.onpagehide=Nn;Yr(Is[Ke.index]?Ke.index:Ln[0],!1,!0);zd();setInterval(Cd,1e3);(window.requestIdleCallback||(i=>setTimeout(i,500)))(()=>it.prepare(),{timeout:1500});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
