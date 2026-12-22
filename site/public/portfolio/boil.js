// Ilustração da home em traço vivo: 3 versões do mesmo contorno, e uma vira a outra sem corte.
(() => {
const svg=document.getElementById('boil');if(!svg)return;
const R=(sd=>()=>((sd=Math.imul(sd^sd>>>15,1|sd)+0x6D2B79F5|0)>>>0)/4294967296);
const sub=(pts,closed)=>{const o=[];const n=pts.length;for(let i=0;i<(closed?n:n-1);i++){const[a,b]=[pts[i],pts[(i+1)%n]];const k=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/38));for(let j=0;j<k;j++)o.push([a[0]+(b[0]-a[0])*j/k,a[1]+(b[1]-a[1])*j/k])}if(!closed)o.push(pts[n-1]);return o};
const path=(pts,closed,rnd,amp)=>{const q=sub(pts,closed).map(([x,y])=>[x+(rnd()-.5)*amp,y+(rnd()-.5)*amp]);const n=q.length;const g=i=>closed?q[(i+n)%n]:q[Math.max(0,Math.min(n-1,i))];let d=`M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`;for(let i=0;i<(closed?n:n-1);i++){const[p0,p1,p2,p3]=[g(i-1),g(i),g(i+1),g(i+2)];d+=`C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`}return d+(closed?'Z':'')};
const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
const circ=(cx,cy,r)=>Array.from({length:10},(_,i)=>[cx+r*Math.cos(i*Math.PI/5),cy+r*Math.sin(i*Math.PI/5)]);
const S=[
 {p:rect(40,48,320,236).map(([x,y])=>[x+9,y+9]),c:1,f:'var(--shadow-ink)',s:'none'},
 {p:rect(40,48,320,236),c:1,f:'var(--card)',s:'var(--ink)',w:2.6},
 {p:[[40,80],[360,80]],s:'var(--ink)',w:2.2},
 ...[60,76,92].map(x=>({p:circ(x,64,4),c:1,f:'var(--ink)',s:'none'})),
 {p:rect(64,102,248,36),c:1,f:'var(--page)',s:'var(--ink)',w:2.2},
 {p:circ(86,119,7),c:1,s:'var(--ink)',w:2.2},
 {p:[[91,125],[98,132]],s:'var(--ink)',w:2.4},
 {p:[[112,120],[196,120]],s:'var(--muted)',w:2},
 {p:[[66,168],[238,168]],s:'var(--accent)',w:12,o:.85,r:'mark'},
 {p:[[66,168],[238,168]],s:'var(--ink)',w:2.4},
 {p:rect(250,214,140,100).map(([x,y])=>[x+8,y+8]),c:1,f:'var(--shadow-ink)',s:'none',r:'vid'},
 {p:rect(250,214,140,100),c:1,f:'#2A6041',s:'var(--line-strong)',w:2.6,r:'vid'},
 {p:[[306,238],[306,278],[340,258]],c:1,f:'#F4F1EA',s:'#F4F1EA',w:2,r:'vid play'},
 {p:[[264,298],[376,298]],s:'#9FC3A8',w:2,r:'vid'},
 {p:[[264,298],[376,298]],s:'#D48B60',w:3.4,r:'vid prog'},
 {p:[[240,150],[240,176],[247,170],[253,183],[258,181],[252,168],[261,167]],c:1,f:'var(--page)',s:'var(--ink)',w:2.2,r:'cur'},
 {p:[[384,40],[388,54],[402,58],[388,62],[384,76],[380,62],[366,58],[380,54]],c:1,f:'var(--accent)',s:'var(--line-strong)',w:2,r:'spark'},
];
const F=[1,2,3].map(k=>{const rnd=R(k*977);return S.map(e=>path(e.p,e.c,rnd,e.w>6?2.4:2.2))});
const AQ=['mark','spark','spark2','prog'];
const flow=v=>`<animate attributeName="d" dur="3.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.33;.66;1" keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1" values="${[...v,v[0]].join(';')}"/>`;
const one=(e,i)=>{const aq=e.r&&e.r.split(' ').some(x=>AQ.includes(x));return `<g class="el ${e.r?e.r.split(' ').map(x=>'r-'+x).join(' '):''}"${aq?' filter="url(#aq-ilus)"':''}>`+F.slice(0,1).map(fr=>`<path d="${fr[i]}" fill="${e.f||'none'}" stroke="${e.s}" stroke-width="${e.w||0}"${e.o?` stroke-opacity="${e.o}"`:''}>${aq?'':flow(F.map(x=>x[i]))}</path>`).join('')+'</g>'};
let h='',i=0;while(i<S.length){if(S[i].r&&S[i].r.startsWith('vid')){let g='';while(i<S.length&&S[i].r&&S[i].r.startsWith('vid')){g+=one(S[i],i);i++}h+=`<g class="r-vidbox">${g}</g>`}else{h+=one(S[i],i);i++}}
const DEFS='<defs><filter id="aq-ilus" x="-20%" y="-300%" width="140%" height="700%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.045 0.03" numOctaves="2" seed="4" result="n"><animate attributeName="baseFrequency" dur="5s" values="0.05 0.03;0.03 0.055;0.055 0.035;0.05 0.03" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" result="d"><animate attributeName="scale" dur="5s" values="5;7;3.5;5" repeatCount="indefinite"/></feDisplacementMap><feGaussianBlur in="d" stdDeviation=".5" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="1" seed="9" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -.55 1.05" result="ga"/><feComposite in="b" in2="ga" operator="in"/></filter></defs>';
svg.innerHTML=DEFS+h;
const calm=matchMedia('(prefers-reduced-motion: reduce)');
// Fora da tela, a ilustração para: poupa CPU e bateria no celular.
let visible=true;
const sync=()=>{const run=visible&&!calm.matches;svg.classList.toggle('is-paused',!run);run?svg.unpauseAnimations():svg.pauseAnimations()};
new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(svg);
calm.addEventListener('change',sync);sync();
})();
