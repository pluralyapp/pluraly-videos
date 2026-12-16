// Bonecos de UMA peça só: silhueta única (contorno por baixo, preenchimento por cima, sem emendas)
const INK='#2E2433';
const LOOK={
 mae:{
  a:{pele:'#F2C9A8',hair:'#D9AE5E',roupa:'#A98BEF',calca:'#34406E',sapato:'#3B2A47',estilo:'rabo'},
  b:{pele:'#F0C4A4',hair:'#4A3028',roupa:'#F0B429',calca:'#34406E',sapato:'#3B2A47',estilo:'liso'},
  c:{pele:'#7A4A33',hair:'#2A1E2E',roupa:'#F28A66',calca:'#34406E',sapato:'#3B2A47',estilo:'afro'},
  d:{pele:'#C58A5C',hair:'#3A2622',roupa:'#3DBE82',calca:'#34406E',sapato:'#3B2A47',estilo:'longo'}},
 crianca:{
  a:{pele:'#F0C4A4',hair:'#B98A5A',roupa:'#4CC38A',short:'#2E3A66',estilo:'curto'},
  b:{pele:'#F0C4A4',hair:'#4A3028',roupa:'#F7CF4A',short:'#8E74D8',estilo:'marias'},
  c:{pele:'#8A5638',hair:'#2A1E2E',roupa:'#5B8FF0',short:'#8E74D8',estilo:'cachos'},
  d:{pele:'#C58A5C',hair:'#3A2622',roupa:'#F59AB8',short:'#2E3A66',estilo:'coque'},
  a_g:{pele:'#F2C9A8',hair:'#D9AE5E',roupa:'#FFB04D',short:'#8E74D8',estilo:'marias'},
  b_b:{pele:'#F0C4A4',hair:'#4A3028',roupa:'#5BC0DE',short:'#2E3A66',estilo:'curto'},
  c_g:{pele:'#8A5638',hair:'#2A1E2E',roupa:'#F7CF4A',short:'#8E74D8',estilo:'coque'},
  d_b:{pele:'#C58A5C',hair:'#3A2622',roupa:'#4CC38A',short:'#2E3A66',estilo:'curto'}}};
function backHair(st,cx,cy,rx,ry,c){const o=[];
 if(st==='rabo'){o.push({d:ell(cx,cy-6,rx+8,ry+6),c});o.push({d:`M${cx+rx-4} ${cy-34}Q${cx+rx+62} ${cy-26} ${cx+rx+42} ${cy+74}Q${cx+rx+8} ${cy+42} ${cx+rx-6} ${cy+10}Z`,c});}
 else if(st==='liso')o.push({d:`M${cx-rx-12} ${cy-10}Q${cx-rx-14} ${cy-ry-18} ${cx} ${cy-ry-16}Q${cx+rx+14} ${cy-ry-18} ${cx+rx+12} ${cy-10}L${cx+rx+10} ${cy+ry*.8}Q${cx} ${cy+ry*1.0} ${cx-rx-10} ${cy+ry*.8}Z`,c});
 else if(st==='longo')o.push({d:ell(cx,cy-6,rx+10,ry+8),c});
 else if(st==='marias'){o.push({d:ell(cx,cy-4,rx+6,ry+4),c});for(const sd of[-1,1])o.push({d:circ(cx+sd*(rx+12),cy+26,27),c});}
 else if(st==='coque'){o.push({d:ell(cx,cy-4,rx+6,ry+4),c});o.push({d:circ(cx,cy-ry-22,28),c});}
 else if(st==='curto')o.push({d:ell(cx,cy-6,rx+5,ry+4),c});
 return o;}
function longBack(cx,cy,rx,ry,c){return {d:`M${cx-rx-12} ${cy-6}L${cx-rx-22} ${cy+ry*2.0}Q${cx-rx-18} ${cy+ry*2.45} ${cx-rx+16} ${cy+ry*2.4}L${cx+rx-16} ${cy+ry*2.4}Q${cx+rx+18} ${cy+ry*2.45} ${cx+rx+22} ${cy+ry*2.0}L${cx+rx+12} ${cy-6}Z`,c};}
function frontHair(cx,cy,rx,ry,c){return {d:`M${cx-rx+2} ${cy-4}Q${cx-rx-2} ${cy-ry-12} ${cx} ${cy-ry-10}Q${cx+rx+2} ${cy-ry-12} ${cx+rx-2} ${cy-4}Q${cx+rx*.55} ${cy-ry*.6} ${cx+rx*.08} ${cy-ry*.5}Q${cx-rx*.55} ${cy-ry*.46} ${cx-rx+2} ${cy-4}Z`,c};}
const f=n=>Math.round(n*10)/10;
function bez(P0,C,P1,t){const u=1-t;return [u*u*P0[0]+2*u*t*C[0]+t*t*P1[0],u*u*P0[1]+2*u*t*C[1]+t*t*P1[1]];}
function taper(P0,C,P1,w0,w1){const L=[],R=[];const N=14;
 for(let i=0;i<=N;i++){const t=i/N,p=bez(P0,C,P1,t),q=bez(P0,C,P1,Math.min(1,t+.02)),r=bez(P0,C,P1,Math.max(0,t-.02));
  let dx=q[0]-r[0],dy=q[1]-r[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const w=w0+(w1-w0)*t;
  L.push([p[0]-dy*w,p[1]+dx*w]);R.push([p[0]+dy*w,p[1]-dx*w]);}
 const pts=L.concat(R.reverse());return 'M'+pts.map(p=>f(p[0])+' '+f(p[1])).join('L')+'Z';}
function circ(x,y,r){return `M${f(x-r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2*r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2*r)} 0Z`;}
function ell(x,y,rx,ry){return `M${f(x-rx)} ${f(y)}a${f(rx)} ${f(ry)} 0 1 0 ${f(2*rx)} 0a${f(rx)} ${f(ry)} 0 1 0 ${f(-2*rx)} 0Z`;}
function layer(shapes,detail=''){let a='',b='';for(const s of shapes){a+=`<path d="${s.d}" fill="${INK}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`;b+=`<path d="${s.d}" fill="${s.c}"/>`;}return a+b+detail;}
function face(cx,cy,rx,ry,mood,blink,talk,look){
 let s='';const ex=rx*.38,ey=cy+ry*.12;
 for(const sd of[-1,1]){const x=cx+sd*ex;
  if(blink>.5||mood==='feliz'){s+=`<path d="M${f(x-9)} ${f(ey+3)}Q${f(x)} ${f(ey-9)} ${f(x+9)} ${f(ey+3)}" fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round"/>`;}
  else s+=`<ellipse cx="${f(x+look*2)}" cy="${f(ey)}" rx="10.5" ry="13" fill="#1c1420"/><circle cx="${f(x+look*2-3.5)}" cy="${f(ey-5)}" r="4" fill="#fff"/><circle cx="${f(x+look*2+3.5)}" cy="${f(ey+5)}" r="1.8" fill="#fff" opacity=".8"/><path d="M${f(x-13)} ${f(ey-6)}Q${f(x)} ${f(ey-19)} ${f(x+13)} ${f(ey-6)}" fill="none" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/>`;
  const by=ey-27,w=mood==='aflita';
  s+=`<path d="M${f(x-13)} ${f(by)}Q${f(x)} ${f(by-5)} ${f(x+13)} ${f(by)}" fill="none" stroke="${INK}" stroke-width="4.2" stroke-linecap="round" transform="rotate(${w?sd*13:0} ${f(x)} ${f(by)})"/>`;
  s+=`<ellipse cx="${f(cx+sd*rx*.6)}" cy="${f(cy+ry*.48)}" rx="13" ry="8" fill="#F28B82" opacity=".6"/>`;}
 s+=`<path d="M${f(cx-4)} ${f(cy+ry*.36)}Q${f(cx)} ${f(cy+ry*.43)} ${f(cx+4)} ${f(cy+ry*.36)}" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round" opacity=".55"/>`;
 const my=cy+ry*.6;
 if(talk>.05)s+=`<path d="M${f(cx-11)} ${f(my)}Q${f(cx)} ${f(my-2)} ${f(cx+11)} ${f(my)}Q${f(cx)} ${f(my+4+13*talk)} ${f(cx-11)} ${f(my)}Z" fill="#8a2f3c" stroke="#6b2230" stroke-width="3" stroke-linejoin="round"/>`;
 else if(mood==='feliz')s+=`<path d="M${f(cx-15)} ${f(my-2)}Q${f(cx)} ${f(my+18)} ${f(cx+15)} ${f(my-2)}Z" fill="#8a2f3c" stroke="#6b2230" stroke-width="3" stroke-linejoin="round"/>`;
 else if(mood==='aflita')s+=`<path d="M${f(cx-10)} ${f(my+3)}Q${f(cx)} ${f(my-5)} ${f(cx+10)} ${f(my+3)}" fill="none" stroke="#6b2230" stroke-width="3.6" stroke-linecap="round"/>`;
 else s+=`<path d="M${f(cx-11)} ${f(my)}Q${f(cx)} ${f(my+8)} ${f(cx+11)} ${f(my)}" fill="none" stroke="#6b2230" stroke-width="3.6" stroke-linecap="round"/>`;
 return s;}
function puffs(cx,cy,R,n,r,seed,c){const o=[];for(let i=0;i<n;i++){const a=Math.PI*(1.0+1.0*i/(n-1))+(seed%3)*.02;o.push({d:circ(cx+Math.cos(a)*R*1.0,cy+Math.sin(a)*R*.95,r),c});}return o;}
// ---- mae ----
function mae(p){const L=LOOK.mae[p.look||'c'];const body=[],detail=[];
 body.push({d:`M-48 -232L-6 -232L-6 -22Q-6 -12 -16 -12L-40 -12Q-50 -12 -50 -24Z`,c:L.calca});
 body.push({d:`M48 -232L6 -232L6 -22Q6 -12 16 -12L40 -12Q50 -12 50 -24Z`,c:L.calca});
 body.push({d:ell(-30,-14,35,16),c:'#F3F0F7'});body.push({d:ell(30,-14,35,16),c:'#F3F0F7'});
 body.push({d:`M-70 -372Q-80 -300 -66 -214Q0 -198 66 -214Q80 -300 70 -372Q0 -394 -70 -372Z`,c:L.roupa});
 body.push({d:`M-16 -402L16 -402L18 -362L-18 -362Z`,c:L.pele});
 for(const a of p.arms){body.push({d:taper(a.s,a.c,a.h,23,19),c:L.roupa});body.push({d:circ(a.h[0],a.h[1],17),c:L.pele});body.push({d:ell(a.h[0]+(a.h[0]>a.s[0]?-9:9),a.h[1]-9,7,11),c:L.pele});
  detail.push(`<path d="M${a.s[0]+7} ${a.s[1]+4}Q${a.c[0]+7} ${a.c[1]} ${a.h[0]+5} ${a.h[1]-12}" fill="none" stroke="#B85C3E" stroke-width="8" stroke-linecap="round" opacity=".22"/><path d="${taper(a.s,a.c,a.h,23,19)}" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round" opacity=".9"/>`);}
 const det=`<path d="M-27 -204L-27 -30M27 -204L27 -30" fill="none" stroke="#1d2547" stroke-width="3" opacity=".45"/><path d="M-58 -24Q-30 -18 -2 -24M2 -24Q30 -18 58 -24" fill="none" stroke="#8E74D8" stroke-width="4" stroke-linecap="round"/><path d="M-12 -372L-12 -330M12 -372L12 -330" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M-24 -380L0 -306L24 -380Z" fill="#fff" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/><path d="M-30 -372Q-34 -300 -30 -214M30 -372Q34 -300 30 -214" fill="none" stroke="${INK}" stroke-width="3.2" opacity=".55"/>`;
 const bodyS=layer(body,det+detail.join(''));
 const hs=[];const cx=0,cy=-452;let curls='';
 if(L.estilo==='afro'){for(const q of puffs(cx,cy-14,92,9,36,1,L.hair))hs.push(q);}
 else for(const q of backHair(L.estilo,cx,cy,76,72,L.hair))hs.push(q);
 hs.push({d:circ(-80,cy+4,15),c:L.pele});hs.push({d:circ(80,cy+4,15),c:L.pele});
 hs.push({d:ell(cx,cy,76,72),c:L.pele});
 if(L.estilo==='afro'){for(let i=0;i<6;i++)hs.push({d:circ(cx-58+i*23.2,cy-60+Math.abs(i-2.5)*4,27),c:L.hair});
  curls=[-60,-30,0,30,60].map((x,i)=>`<path d="M${x-8} ${cy-84+Math.abs(i-2)*6}q8 -9 16 0" fill="none" stroke="#5a4560" stroke-width="3.2" stroke-linecap="round"/>`).join('');}
 else hs.push(frontHair(cx,cy,76,72,L.hair));
 const hl=L.estilo==='afro'?'':`<path d="M${cx+4} ${cy-70}Q${cx-30} ${cy-56} ${cx-70} ${cy-14}" fill="none" stroke="#fff" stroke-width="3" opacity=".25"/>`;
 const headS=layer(hs,curls+`<circle cx="-80" cy="${cy+22}" r="6" fill="#F2C14E" stroke="${INK}" stroke-width="2.5"/><circle cx="80" cy="${cy+22}" r="6" fill="#F2C14E" stroke="${INK}" stroke-width="2.5"/>`+face(cx,cy,76,72,p.mood,p.blink,p.talk,p.lookX||0));
 const backS=L.estilo==='longo'?layer([longBack(0,-452,76,72,L.hair)]):'';
 return {back:backS,body:bodyS,head:headS,pivot:[0,-392]};}
// ---- crianca ----
function crianca(p){const L=LOOK.crianca[p.look||'c'];const body=[],detail=[];
 body.push({d:`M-34 -176L-6 -176L-6 -22L-34 -22Z`,c:L.pele});body.push({d:`M34 -176L6 -176L6 -22L34 -22Z`,c:L.pele});
 body.push({d:ell(-22,-14,29,13),c:'#FF8A5B'});body.push({d:ell(22,-14,29,13),c:'#FF8A5B'});
 body.push({d:`M-44 -192Q-50 -150 -42 -128L42 -128Q50 -150 44 -192Z`,c:L.short});
 body.push({d:`M-52 -262Q-58 -210 -46 -168L46 -168Q58 -210 52 -262Q0 -280 -52 -262Z`,c:L.roupa});
 body.push({d:`M-13 -284L13 -284L14 -258L-14 -258Z`,c:L.pele});
 for(const a of p.arms){body.push({d:taper(a.s,a.c,a.h,15,12),c:L.pele});body.push({d:circ(a.h[0],a.h[1],13),c:L.pele});body.push({d:circ(a.s[0],a.s[1],16),c:L.roupa});
  detail.push(`<path d="${taper(a.s,a.c,a.h,15,12)}" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round" opacity=".85"/>`);}
 const st=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?8:18;st.push(`${f(Math.cos(a)*r)} ${f(-212+Math.sin(a)*r)}`);}
 const cord=p.cordao?`<path d="M-15 -281L0 -232L15 -281" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M-15 -281L0 -232L15 -281" fill="none" stroke="#7B5CE0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="0" cy="-231" r="9" fill="#fff" stroke="${INK}" stroke-width="3"/>`:'';
 const det=`<path d="M${st.join('L')}Z" fill="#FFD23F" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`+cord;
 const bodyS=layer(body,det+detail.join(''));
 const hs=[];const cx=0,cy=-324;
 if(L.estilo==='cachos'){for(let i=0;i<9;i++){const a=Math.PI*(1+i/8);hs.push({d:circ(cx+Math.cos(a)*66,cy-6+Math.sin(a)*60,24),c:L.hair});}}
 else for(const q of backHair(L.estilo,cx,cy,64,60,L.hair))hs.push(q);
 hs.push({d:circ(-66,cy+4,13),c:L.pele});hs.push({d:circ(66,cy+4,13),c:L.pele});
 hs.push({d:ell(cx,cy,64,60),c:L.pele});
 if(L.estilo==='cachos'){for(let i=0;i<5;i++)hs.push({d:circ(cx-44+i*22,cy-50+Math.abs(i-2)*5,21),c:L.hair});}
 else hs.push(frontHair(cx,cy,64,60,L.hair));
 let extra='';
 if(p.phones>0.01){const o=p.phones;extra=`<path d="M-72 ${cy-6}Q-76 ${cy-96} 0 ${cy-100}Q76 ${cy-96} 72 ${cy-6}" fill="none" stroke="#7B5CE0" stroke-width="9" stroke-linecap="round" opacity="${o}"/><rect x="-86" y="${cy-30}" width="26" height="48" rx="13" fill="#8E74D8" stroke="${INK}" stroke-width="4" opacity="${o}"/><rect x="60" y="${cy-30}" width="26" height="48" rx="13" fill="#8E74D8" stroke="${INK}" stroke-width="4" opacity="${o}"/>`;}
 const headS=layer(hs,face(cx,cy,64,60,p.mood,p.blink,p.talk||0,p.lookX||0)+extra);
 return {body:bodyS,head:headS,pivot:[0,-266]};}
function place(o,p){const {x,y,s,flip,sway=0,breath=1,tilt=0,bob=0}=p;
 const sx=(flip?-1:1)*s;
 return `<g transform="translate(${f(x)} ${f(y)}) rotate(${sway.toFixed(3)}) scale(${sx.toFixed(4)} ${(s*breath).toFixed(4)})"><g>${o.back||''}</g><g>${o.body}</g><g transform="translate(0 ${bob.toFixed(2)}) rotate(${tilt.toFixed(3)} ${o.pivot[0]} ${o.pivot[1]})">${o.head}</g></g>`;}
module.exports={mae,crianca,place};
