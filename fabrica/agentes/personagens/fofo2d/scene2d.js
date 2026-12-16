const {mae,crianca,LOOKS}=require('./chars2d');
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
const lerp=(a,b,t)=>a+(b-a)*t, lp=(A,B,t)=>[lerp(A[0],B[0],t),lerp(A[1],B[1],t)], seg=(t,a,b)=>ease((t-a)/(b-a));
const INK='#2E2433';
function bg(t){
 const prod=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}" stroke="${INK}" stroke-width="3"/><rect x="${x+w*.18}" y="${y+h*.3}" width="${w*.64}" height="${h*.28}" rx="3" fill="#fff" opacity=".7"/>`;
 const cols=['#F2A7C3','#9CC4F0','#F5D27A','#A9DDB9','#C5B2F0','#F5B79A'];
 const shelf=(x0,x1,sd)=>{let s=`<rect x="${x0-6}" y="215" width="${x1-x0+12}" height="500" rx="8" fill="#D9CDEB" stroke="${INK}" stroke-width="3.5"/>`;
  for(let r=0;r<5;r++){const y=232+r*96;s+=`<rect x="${x0}" y="${y+78}" width="${x1-x0}" height="12" fill="#B9A6D8" stroke="${INK}" stroke-width="3"/>`;
   for(let i=0;i<4;i++){const w=(x1-x0)/4-8;s+=prod(x0+i*(w+8)+4,y+18+((i+r)%2)*8,w,60-((i+r)%2)*8,cols[(i*2+r+sd)%6]);}}return s;};
 const waves=[0,1,2].map(i=>{const k=((t*0.9+i/3)%1);return `<circle cx="270" cy="150" r="${30+k*250}" fill="none" stroke="#8E74D8" stroke-width="${5*(1-k)}" stroke-dasharray="10 9" opacity="${(.6*(1-k))*(t<4.4?1:Math.max(0,1-(t-4.4)*.9))}"/>`;}).join('');
 return `<rect width="540" height="960" fill="#EEE8F7"/><rect y="0" width="540" height="215" fill="#E3DAF2"/>
 <rect x="0" y="700" width="540" height="260" fill="#EADFC9"/><line x1="0" y1="700" x2="540" y2="700" stroke="${INK}" stroke-width="3.5"/>
 ${[0,1,2,3,4,5].map(i=>`<line x1="${i*100}" y1="700" x2="${i*100-40}" y2="960" stroke="#CDBDA0" stroke-width="3"/>`).join('')}
 <ellipse cx="270" cy="800" rx="230" ry="46" fill="#D9CCF0" stroke="#B3A0DA" stroke-width="3" stroke-dasharray="14 10"/>
 ${shelf(24,170,0)}${shelf(372,516,1)}
 <rect x="200" y="120" width="140" height="48" rx="16" fill="#fff" stroke="${INK}" stroke-width="3.5"/><path d="M262 134 l-16 12 h9 v8 h14 v-8 h9z" fill="#8E74D8" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
 <circle cx="460" cy="120" r="34" fill="#fff" stroke="${INK}" stroke-width="3.5"/><line x1="460" y1="120" x2="460" y2="98" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><line x1="460" y1="120" x2="476" y2="128" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
 <path d="M60 150 q25 -40 50 0 q-25 30 -50 0z" fill="#A9DDB9" stroke="${INK}" stroke-width="3"/><rect x="72" y="150" width="26" height="30" rx="4" fill="#fff" stroke="${INK}" stroke-width="3"/>${waves}`;}
function frame(t){
 const look=LOOKS;const cov=seg(t,0.4,1.1)*(1-seg(t,5.4,6.2)),cr=seg(t,2.0,3.2)*(1-seg(t,6.4,7.2)),hug=seg(t,3.4,4.4)*(1-seg(t,6.6,7.4)),ph=seg(t,4.6,5.5),calm=seg(t,5.2,6.2);
 const shake=(1-calm)*Math.sin(t*38)*1.4*cov,breath=Math.sin(t*2.2)*2,blinkK=((t+0.7)%3.1)<0.12?1:0;
 const kmood=calm>.5?'feliz':(cov>.3?'aflita':'calma'),mmood=calm>.6?'feliz':(t>0.5?'aflita':'calma');
 const kx=lerp(385,380,hug),mx=lerp(150,190,seg(t,2.0,3.4));
 const kc={look:look.crianca.c,x:kx+shake,y:800,scale:1.15,flip:true,mood:kmood,crouch:0,bob:breath*.6,blink:blinkK,tilt:lerp(0,-4,hug)+Math.sin(t*1.4)*1.2,phones:ph,armL:lp([-58,-80],[-88,-210],cov),armR:lp([58,-80],[86,-208],cov)};
 kc.armL=lp(kc.armL,[-60,-90],calm);kc.armR=lp(kc.armR,[60,-92],calm);
 const mc={look:look.mae.c,x:mx,y:800,scale:1.15,flip:false,mood:mmood,crouch:cr,bob:breath*.8,blink:blinkK,tilt:lerp(Math.sin(t*1.3)*2,6,cr),lookX:lerp(0,1,seg(t,.5,1.5)),armL:[-72,-68],armR:[72,-68]};
 const toL=(wx,wy)=>[(wx-mx)/1.15,(wy-800)/1.15];
 const near=toL(kx-52,800-1.15*190);
 mc.armR=lp([72,-68],near,hug);mc.armL=lp([-72,-68],[-50,-170],Math.min(1,cr)*(1-hug)*.8);mc.armL=lp(mc.armL,toL(kx+8,800-1.15*160),hug);
 const M=mae(mc),K=crianca(kc);
 const sc=1+t*0.004,cam=`translate(${270-270*sc} ${480-480*sc}) scale(${sc})`;
 const hook=t<3.2?`<g opacity="${Math.min(1,t*4)*(t>2.8?(3.2-t)*2.5:1)}"><text x="270" y="262" text-anchor="middle" font-family="Inter,Arial" font-weight="900" font-size="34" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round" paint-order="stroke">Não é birra.</text><text x="270" y="304" text-anchor="middle" font-family="Inter,Arial" font-weight="900" font-size="34" fill="#FFE27A" stroke="${INK}" stroke-width="7" stroke-linejoin="round" paint-order="stroke">E não é culpa sua.</text></g>`:'';
 const words=[[0.4,'No autismo,'],[1.6,'o barulho'],[2.6,'pode doer.'],[3.6,'Ele precisa'],[4.6,'de abafador'],[5.6,'e de colo.'],[6.6,'Aos poucos,'],[7.2,'ele relaxa.']];
 let cur='';for(const [ts,w] of words)if(t>=ts)cur=w;
 const cap=`<text x="270" y="850" text-anchor="middle" font-family="Inter,Arial" font-weight="900" font-size="36" fill="#fff" stroke="${INK}" stroke-width="8" stroke-linejoin="round" paint-order="stroke">${cur}</text>`;
 const filt=`<filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="${Math.floor(t*8)%4}" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2"/></filter>
 <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .25  0 0 0 0 .4  0 0 0 .09 0"/></filter>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="960" viewBox="0 0 540 960"><defs>${filt}${M.defs}${K.defs}</defs><g transform="${cam}"><g filter="url(#rough)">${bg(t)}${M.body}${K.svg}${M.arms}</g></g><rect width="540" height="960" filter="url(#grain)"/>${hook}${cap}</svg>`;}
module.exports={frame,bg};
