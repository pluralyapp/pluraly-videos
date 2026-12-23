const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, lerp=(a,b,u)=>a+(b-a)*u, P=(t,a,b)=>clamp((t-a)/(b-a));
const ss=u=>{u=clamp(u);return u*u*(3-2*u)}, eo=u=>1-Math.pow(1-clamp(u),3), eo5=u=>1-Math.pow(1-clamp(u),5), ei=u=>Math.pow(clamp(u),3), eio=u=>{u=clamp(u);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2};
const back=(u,s=1.7)=>{u=clamp(u)-1;return 1+u*u*((s+1)*u+s)};
const spring=(t,f=2.4,d=5.5)=>t<=0?0:1-Math.exp(-d*t)*Math.cos(2*Math.PI*f*t);
const wob=(t,f=3,d=5)=>t<=0?0:Math.exp(-d*t)*Math.sin(2*Math.PI*f*t);
const bump=(t,a,b,c,d)=>ss(P(t,a,b))*(1-ss(P(t,c,d)));
const rnd=i=>{let x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const mix=(a,b,u)=>{const p=hex(a),q=hex(b);return '#'+p.map((v,i)=>Math.round(lerp(v,q[i],clamp(u))).toString(16).padStart(2,'0')).join('')};
const rgba=(h,a)=>{const c=hex(h);return `rgba(${c[0]},${c[1]},${c[2]},${a})`};
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
// -------- Lumi: esqueleto sobre o contorno original do app (STARP)
const SEG=[[95,22],[104,22,108,46,116,54],[124,62,150,60,154,70],[158,80,136,94,133,104],[130,114,144,138,136,146],[128,154,106,138,95,138],[84,138,62,154,54,146],[46,138,60,114,57,104],[54,94,32,80,36,70],[40,60,66,62,74,54],[82,46,86,22,95,22]];
const CX=95,CY=97, TIPS=[[95,22],[154,70],[136,146],[54,146],[36,70]];
const COL={lilas:['#F8F3FF','#CDB9FF','#A678EE','#7C4FD0'],rosa:['#FFF3F8','#FFB8D6','#EF7DB0','#C64C86'],azul:['#F0F7FF','#A9CDFF','#6C9CF4','#3E6CCB'],verde:['#F0FFF6','#A8E8C4','#58C68E','#2C9464'],amarelo:['#FFFBE8','#FFE07A','#F5B62E','#C98410']};
function deform(p,tips){let x=p[0],y=p[1],dx=0,dy=0;
  for(let i=0;i<5;i++){const T=TIPS[i],d=Math.hypot(p[0]-T[0],p[1]-T[1]),w=Math.exp(-(d*d)/(26*26)); if(w<.002)continue; const [a,e]=tips[i]; if(!a&&!e)continue;
    const px=lerp(CX,T[0],.42),py=lerp(CY,T[1],.42),rx=p[0]-px,ry=p[1]-py,ca=Math.cos(a),sa=Math.sin(a); const dl=Math.hypot(T[0]-CX,T[1]-CY);
    dx+=w*((rx*ca-ry*sa)-rx+e*(T[0]-CX)/dl*28); dy+=w*((rx*sa+ry*ca)-ry+e*(T[1]-CY)/dl*28);}
  return [x+dx,y+dy]}
function starPath(tips){const q=new Path2D();let m=deform(SEG[0],tips);q.moveTo(m[0],m[1]);for(let i=1;i<SEG.length;i++){const s=SEG[i],a=deform([s[0],s[1]],tips),b=deform([s[2],s[3]],tips),c=deform([s[4],s[5]],tips);q.bezierCurveTo(a[0],a[1],b[0],b[1],c[0],c[1])}q.closePath();return q}
const RB=['#F2332E','#FF8A1E','#FFD21F','#39B54A','#1E9BE8','#3B4CE0','#8E3BD6'];
function rbCol(u){u=((u%1)+1)%1*RB.length;const i=Math.floor(u);return mix(RB[i],RB[(i+1)%RB.length],u-i)}
function cordBand(c,front,sway,lx){ // faixa do cordão com peças de quebra-cabeça
  const cx=95+lx*3,cy=108,Rx=43,Ry=front?20:9,h=6.2,N=11; const pt=(u,o)=>{const a=Math.PI*(1-u);const s=front?1:-1;return [cx+Math.cos(a)*(Rx+o*.25*Math.abs(Math.cos(a))),cy+s*Math.sin(a)*Ry+o+(front?sway*Math.sin(a)*1.5:0)]};
  const band=(a,b,h0)=>{c.beginPath();for(let k=0;k<=6;k++){const p=pt(lerp(a,b,k/6),-h0);k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}for(let k=6;k>=0;k--){const p=pt(lerp(a,b,k/6),h0);c.lineTo(p[0],p[1])}c.closePath()};
  c.save(); c.lineJoin='round'; band(0,1,h+1.1);c.fillStyle='rgba(60,30,110,.35)';c.fill();
  for(let i=0;i<N;i++){band(i/N,(i+1)/N+.004,h);const base=front?rbCol(i/7+.02):mix(rbCol(i/7+.5),'#2A1760',.35);c.fillStyle=base;c.fill()}
  if(front){for(let i=1;i<N;i++){const p=pt(i/N,0),q=pt(i/N+.001,0),dir=i%2?1:-1,an=Math.atan2(q[1]-p[1],q[0]-p[0]);c.fillStyle=rbCol((dir>0?i-1:i)/7+.02);c.beginPath();c.arc(p[0]+Math.cos(an)*dir*2.6,p[1]+Math.sin(an)*dir*2.6,2.5,0,7);c.fill();c.strokeStyle='rgba(40,10,80,.28)';c.lineWidth=.6;c.beginPath();const a1=pt(i/N,-h),a2=pt(i/N,-2),b1=pt(i/N,2),b2=pt(i/N,h);c.moveTo(a1[0],a1[1]);c.lineTo(a2[0],a2[1]);c.arc(p[0]+Math.cos(an)*dir*2.6,p[1]+Math.sin(an)*dir*2.6,2.6,an-Math.PI/2-(dir>0?.3:-.3),an+Math.PI/2+(dir>0?.3:-.3),dir<0);c.lineTo(b2[0],b2[1]);c.stroke()}
    c.lineCap='round';c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1.5;c.beginPath();for(let k=2;k<=24;k++){const p=pt(k/28,-h+2);k>2?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke();
    c.strokeStyle='rgba(40,0,80,.22)';c.lineWidth=1.6;c.beginPath();for(let k=0;k<=28;k++){const p=pt(k/28,h-.8);k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke();
    // pingente infinito
    const p0=pt(.5,h-1);c.translate(p0[0],p0[1]);c.rotate(sway*.32);
    c.strokeStyle='#C9CFE0';c.lineWidth=2.1;c.beginPath();c.arc(0,3.2,3.1,0,7);c.stroke();c.strokeStyle='#fff';c.lineWidth=.7;c.beginPath();c.arc(-.4,2.9,3.1,2.6,4.6);c.stroke();
    const inf=()=>{c.beginPath();c.moveTo(0,12.5);c.bezierCurveTo(5,5.5,14,6.5,14,12.5);c.bezierCurveTo(14,18.5,5,19.5,0,12.5);c.bezierCurveTo(-5,5.5,-14,6.5,-14,12.5);c.bezierCurveTo(-14,18.5,-5,19.5,0,12.5)};
    c.lineCap='round';inf();c.strokeStyle='#E9EDF7';c.lineWidth=7;c.stroke();inf();c.strokeStyle='#8D93AD';c.lineWidth=5.6;c.stroke();const g=c.createLinearGradient(-14,0,14,0);['#F2332E','#FF9A1E','#FFD21F','#39B54A','#1E9BE8','#8E3BD6'].forEach((k,i)=>g.addColorStop(i/5,k));inf();c.strokeStyle=g;c.lineWidth=4.6;c.stroke();c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1;c.beginPath();c.arc(8.6,10.6,4.4,3.5,5.2);c.stroke();c.beginPath();c.arc(-8.6,10.6,4.4,3.5,5.2);c.stroke();
  } c.restore();}
/* s: {x,y,s,rot,sx,sy,tips,lx,ly,blink,eye:'open|happy|calm|tight',brow,open,wide,smile,col,glow,rim,alpha,cord,sway,spin} */
function drawLumi(c,s){const col=COL[s.col||'lilas'],lx=s.lx||0,ly=s.ly||0,tips=s.tips||[[0,0],[0,0],[0,0],[0,0],[0,0]],cord=s.cord!==0;
  c.save();c.globalAlpha=(s.alpha??1);c.translate(s.x,s.y);
  if(s.glow){const g=c.createRadialGradient(0,0,10*s.s,0,0,118*s.s);g.addColorStop(0,rgba(s.glowc||'#E9DBFF',.6*s.glow));g.addColorStop(.5,rgba(s.glowc||'#D9C4FF',.24*s.glow));g.addColorStop(1,rgba(s.glowc||'#D9C4FF',0));c.fillStyle=g;c.beginPath();c.arc(0,0,118*s.s,0,7);c.fill()}
  c.rotate(s.rot||0);c.scale(s.s*(s.sx||1)*(s.spin!==undefined?Math.max(.08,Math.abs(Math.cos(s.spin))):1),s.s*(s.sy||1));c.translate(-CX,-CY);
  const body=starPath(tips), back_=s.spin!==undefined&&Math.cos(s.spin)<0;
  if(cord)cordBand(c,false,s.sway||0,lx);
  // corpo
  let g=c.createRadialGradient(78-lx*8,62-ly*6,4,95,100,92);g.addColorStop(0,col[0]);g.addColorStop(.42,col[1]);g.addColorStop(1,col[2]);c.fillStyle=g;c.fill(body);
  c.save();c.clip(body);
  g=c.createRadialGradient(95-lx*6,86,30,95,92,78);g.addColorStop(.55,rgba(col[3],0));g.addColorStop(1,rgba(col[3],.42));c.fillStyle=g;c.fillRect(0,0,190,190); // volume
  g=c.createRadialGradient(95-lx*10,104,4,95-lx*10,100,44);g.addColorStop(0,'rgba(255,255,255,.34)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,190,190);
  if(s.rim){c.lineWidth=7;c.strokeStyle=rgba(s.rim,.55);c.save();c.translate(3.4,3.4);c.stroke(body);c.restore()}
  c.lineWidth=5;c.strokeStyle=rgba(col[3],.3);c.save();c.translate(-2,-2.6);c.stroke(body);c.restore();
  // brilhos
  const gl=(x,y,rx,ry,r,a)=>{c.save();c.translate(x-lx*9,y-ly*5);c.rotate(r);c.fillStyle=`rgba(255,255,255,${a})`;c.beginPath();c.ellipse(0,0,rx,ry,0,0,7);c.fill();c.restore()};
  gl(77,58,14,6.6,-.55,.78);gl(60,71,3,3,0,.62);const tp=deform([95,30],tips);gl(tp[0]-3,tp[1]+1,3.2,7.5,.18,.6);const tr=deform([143,70],tips);gl(tr[0]+2,tr[1]-1,7,2.6,.12,.5);const tl=deform([46,72],tips);gl(tl[0],tl[1]-1,6,2.6,-.22,.5);
  c.restore();
  if(!back_){ // rosto
    const fx=lx*11,fy=-9+ly*7,K='#17103A';const ink=c.lineCap='round';c.lineJoin='round';
    const sq=e=>1-Math.max(0,e*lx)*.26; // olho que vira encolhe
    c.fillStyle='rgba(255,120,170,.5)';[[-1,67],[1,123]].forEach(([e,x])=>{c.beginPath();c.ellipse(x+fx*1.05,113+fy,9.4*sq(e),6.2,0,0,7);c.fill()});
    const eye=s.eye||'open',bl=clamp(1-(s.blink||0),.06,1);
    [[-1,80],[1,110]].forEach(([e,x0])=>{const x=x0+fx,y=98+fy,k=sq(e);
      if(eye==='happy'){c.strokeStyle=K;c.lineWidth=4;c.beginPath();c.moveTo(x-7.5*k,y+3);c.quadraticCurveTo(x,y-8,x+7.5*k,y+3);c.stroke()}
      else if(eye==='calm'){c.strokeStyle=K;c.lineWidth=4;c.beginPath();c.moveTo(x-7.5*k,y-1);c.quadraticCurveTo(x,y+7,x+7.5*k,y-1);c.stroke()}
      else if(eye==='tight'){c.strokeStyle=K;c.lineWidth=4;c.beginPath();c.moveTo(x-6*e*k,y-5);c.lineTo(x+5*e*k,y);c.lineTo(x-6*e*k,y+5);c.stroke()}
      else{const w=8.4*k*(s.big||1),h=11.4*bl*(s.big||1);c.fillStyle=K;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill();if(bl>.35){c.save();c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.clip();c.fillStyle='rgba(125,88,220,.55)';c.beginPath();c.ellipse(x+lx*2,y+7+ly*2,w*.72,5,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(x+2.6+lx*2.2,y-4.6+ly*2,3.4,3.9,.3,0,7);c.fill();c.globalAlpha*=.85;c.beginPath();c.arc(x-2.6+lx*2,y+4.4+ly*2,1.7,0,7);c.fill();c.restore()}}
      const b=s.brow||0;if(b){c.strokeStyle=K;c.lineWidth=3;c.globalAlpha=(s.alpha??1)*Math.min(1,Math.abs(b)*1.4);const by=y-17-Math.max(0,-b)*2;c.beginPath();c.moveTo(x-6*k,by+(-e*b*3.2));c.lineTo(x+6*k,by+(e*b*3.2));c.stroke();c.globalAlpha=(s.alpha??1)}
    });
    // boca
    const o=clamp(s.open||0,0,1.2),sm=s.smile??1,wd=s.wide??.5,mx=95+fx*1.02,my=113+fy+ly*1.5;const w=(o>.06?lerp(5.6,9.2,wd)+(o>.7?1:0):6.8)*(1-Math.abs(lx)*.12);
    if(o>.06){const hgt=2+o*12.5;c.fillStyle='#2A0F3F';const mp=new Path2D();const cu=sm*1.6;mp.moveTo(mx-w,my-cu*.4);mp.quadraticCurveTo(mx,my+cu*.5-1,mx+w,my-cu*.4);mp.bezierCurveTo(mx+w*1.06,my+hgt*.75,mx+w*.55,my+hgt,mx,my+hgt);mp.bezierCurveTo(mx-w*.55,my+hgt,mx-w*1.06,my+hgt*.75,mx-w,my-cu*.4);mp.closePath();c.fill(mp);c.save();c.clip(mp);c.fillStyle='#FF7FA6';c.beginPath();c.ellipse(mx,my+hgt*.98,w*.72,hgt*.42,0,0,7);c.fill();if(o>.45){c.fillStyle='#fff';c.beginPath();c.roundRect(mx-w*.6,my-1.5,w*1.2,2.6+o,1.6);c.fill()}c.restore();c.strokeStyle='#17103A';c.lineWidth=2.1;c.stroke(mp)}
    else{c.strokeStyle=K;c.lineWidth=3.7;c.beginPath();c.moveTo(mx-w,my+1);c.quadraticCurveTo(mx,my+1+sm*6.4,mx+w,my+1);c.stroke()}
  }
  if(cord)cordBand(c,true,s.sway||0,lx);
  c.restore();}
function star5(c,x,y,r,rot,fill,a=1,inner=.5){c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(rot);c.beginPath();for(let i=0;i<10;i++){const q=i*Math.PI/5-Math.PI/2,R=i%2?r*inner:r;i?c.lineTo(Math.cos(q)*R,Math.sin(q)*R):c.moveTo(Math.cos(q)*R,Math.sin(q)*R)}c.closePath();c.lineJoin='round';c.fillStyle=fill;c.strokeStyle=fill;c.lineWidth=r*.34;c.stroke();c.fill();c.restore()}
function goldStar(c,x,y,r,rot,a=1,glow=1){c.save();c.globalAlpha*=a;if(glow){const g=c.createRadialGradient(x,y,r*.2,x,y,r*3.1);g.addColorStop(0,`rgba(255,226,130,${.75*glow})`);g.addColorStop(.35,`rgba(255,205,90,${.28*glow})`);g.addColorStop(1,'rgba(255,205,90,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*3.1,0,7);c.fill()}const g=c.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'#FFEFA0');g.addColorStop(.45,'#FFCF45');g.addColorStop(1,'#F2951A');star5(c,x,y,r,rot,g,1,.56);c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(x-r*.26,y-r*.36,r*.2,r*.1,-.6,0,7);c.fill();c.restore()}
function spark(c,x,y,r,a,col='#FFE07A'){c.save();c.globalAlpha*=a;c.translate(x,y);c.fillStyle=col;c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(r*.16,-r*.16,r,0);c.quadraticCurveTo(r*.16,r*.16,0,r);c.quadraticCurveTo(-r*.16,r*.16,-r,0);c.quadraticCurveTo(-r*.16,-r*.16,0,-r);c.fill();c.restore()}
