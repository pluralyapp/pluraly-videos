const K='stroke="#2E2433" stroke-width="3.4" stroke-linejoin="round"';
const {bg:mercadoBg}=require('./scene2d');
function sala(t,shot){
 const leaf=(x,y,a,l,w,c)=>`<path d="M0 0Q${w} ${-l*.5} 0 ${-l}Q${-w} ${-l*.5} 0 0Z" transform="translate(${x} ${y}) rotate(${a})" fill="${c}" ${K}/>`;
 let planks='';for(let i=0;i<7;i++)planks+=`<line x1="${i*95-20}" y1="720" x2="${i*95-60}" y2="960" stroke="#D6C29B" stroke-width="3"/>`;
 const curtain=(x,sd)=>`<path d="M${x} 40Q${x+sd*34} 200 ${x+sd*16} 470L${x+sd*74} 470Q${x+sd*86} 240 ${x+sd*56} 40Z" fill="#F4EEDD" ${K}/><path d="M${x+sd*24} 60Q${x+sd*34} 250 ${x+sd*36} 460" fill="none" stroke="#D9CFB4" stroke-width="3"/>`;
 const noise=shot==0?[0,1,2].map(i=>`<path d="M${470+i*18} ${380-i*30}q16 ${14} 0 ${34}" fill="none" stroke="#8E74D8" stroke-width="5" stroke-linecap="round" opacity="${.35+.25*Math.sin(t*9+i)}" stroke-dasharray="3 9"/>`).join(''):'';
 return `<rect width="540" height="960" fill="#E7DFF4"/><rect y="560" width="540" height="170" fill="#DCD1EE"/>
 <rect x="268" y="70" width="176" height="300" rx="6" fill="#D6E7E6" ${K}/><line x1="356" y1="70" x2="356" y2="370" ${K}/><line x1="268" y1="210" x2="444" y2="210" ${K}/>
 <ellipse cx="320" cy="150" rx="34" ry="16" fill="#fff" opacity=".6"/>${curtain(252,-1)}${curtain(462,1)}
 <circle cx="170" cy="120" r="32" fill="#F7F3EA" ${K}/><line x1="170" y1="120" x2="170" y2="98" ${K}/><line x1="170" y1="120" x2="184" y2="128" ${K}/><circle cx="170" cy="120" r="3" fill="#8E74D8"/>
 <rect x="22" y="170" width="104" height="104" rx="6" fill="#F7F3EA" ${K}/><path d="M74 248C34 220 40 190 60 188C68 188 74 194 74 198C74 194 80 188 88 188C108 190 114 220 74 248Z" fill="#F2A7B8" ${K}/>
 <rect x="0" y="336" width="150" height="14" fill="#E3C99A" ${K}/><path d="M50 336L56 296L98 296L104 336Z" fill="#fff" ${K}/>${leaf(77,298,-28,46,12,'#7FB89A')}${leaf(77,298,0,56,13,'#8CC4A4')}${leaf(77,298,28,46,12,'#7FB89A')}
 <path d="M-20 470Q-30 420 20 420L170 424Q196 430 196 470L196 680L-20 680Z" fill="#B9A3E0" ${K}/><rect x="14" y="470" width="86" height="64" rx="14" fill="#F7F3EA" ${K}/><rect x="-20" y="680" width="216" height="40" fill="#A48DD2" ${K}/>
 <rect x="0" y="720" width="540" height="240" fill="#EEDDBE"/><line x1="0" y1="720" x2="540" y2="720" ${K}/>${planks}
 ${leaf(500,720,-18,230,40,'#8CC4A4')}${leaf(500,720,14,200,36,'#7FB89A')}${leaf(500,720,32,160,30,'#9BCDAE')}<path d="M468 700L532 700L524 760L476 760Z" fill="#E7A47E" ${K}/>
 <ellipse cx="270" cy="842" rx="262" ry="64" fill="#D9CCF0" stroke="#B3A0DA" stroke-width="4" stroke-dasharray="16 11"/><ellipse cx="270" cy="842" rx="215" ry="46" fill="#CBBCEA" opacity=".6"/>${noise}`;}

function cozinha(t,shot){
 let tiles='';for(let i=0;i<14;i++)for(let j=0;j<4;j++)tiles+=`<rect x="${i*40-10}" y="${400+j*40}" width="40" height="40" fill="#FBF6E9" stroke="#E4D8BC" stroke-width="2.5"/>`;
 let floor='';for(let i=0;i<10;i++)for(let j=0;j<5;j++)if((i+j)%2==0)floor+=`<rect x="${i*60-30}" y="${720+j*50}" width="60" height="50" fill="#E3D6F0" opacity=".7"/>`;
 const noise=shot==0?[0,1,2].map(i=>`<path d="M${60+i*16} ${430-i*28}q-14 ${14} 0 ${34}" fill="none" stroke="#8E74D8" stroke-width="5" stroke-linecap="round" opacity="${.35+.25*Math.sin(t*9+i)}" stroke-dasharray="3 9"/>`).join(''):'';
 return `<rect width="540" height="960" fill="#F6EBCB"/>${tiles}<rect y="560" width="540" height="12" fill="#D9C79A" ${K}/>
 <rect x="20" y="60" width="150" height="150" rx="6" fill="#D6E7E6" ${K}/><line x1="95" y1="60" x2="95" y2="210" ${K}/><line x1="20" y1="135" x2="170" y2="135" ${K}/>
 <rect x="230" y="70" width="130" height="150" rx="8" fill="#F2B880" ${K}/><rect x="378" y="70" width="140" height="150" rx="8" fill="#F2B880" ${K}/><circle cx="345" cy="150" r="5" fill="#7a4a2e"/><circle cx="395" cy="150" r="5" fill="#7a4a2e"/>
 <circle cx="290" cy="300" r="34" fill="#F7F3EA" ${K}/><line x1="290" y1="300" x2="290" y2="278" ${K}/><line x1="290" y1="300" x2="304" y2="308" ${K}/>
 <rect x="360" y="260" width="90" height="12" fill="#E3C99A" ${K}/><path d="M380 260L384 232L426 232L430 260Z" fill="#fff" ${K}/><path d="M405 232q-18 -34 0 -50q18 16 0 50Z" fill="#8CC4A4" ${K}/>
 <rect x="-10" y="560" width="560" height="170" fill="#C9B5E8" ${K}/><rect x="-10" y="545" width="560" height="22" rx="6" fill="#F2EEE6" ${K}/>
 ${[0,1,2,3,4].map(i=>`<rect x="${i*112+8}" y="580" width="100" height="136" rx="6" fill="#B8A2DC" ${K}/><circle cx="${i*112+86}" cy="600" r="5" fill="#5b4a82"/>`).join('')}
 <rect x="410" y="468" width="100" height="78" rx="10" fill="#DDE7E4" ${K}/><rect x="418" y="476" width="84" height="60" rx="6" fill="#B7C9C4"/>
 <rect x="0" y="720" width="540" height="240" fill="#F1E4C6" opacity=".0"/>${floor}<line x1="0" y1="720" x2="540" y2="720" ${K}/>
 <ellipse cx="270" cy="850" rx="240" ry="56" fill="#F5C9A8" stroke="#E0A67F" stroke-width="4" stroke-dasharray="16 11"/>${noise}`;}
function quarto(t,shot){
 let stars='';for(let i=0;i<7;i++)stars+=`<path d="M0 -12L3.5 -4L12 -3.4L5.5 2.5L7.4 11L0 6.5L-7.4 11L-5.5 2.5L-12 -3.4L-3.5 -4Z" transform="translate(${40+i*72} ${70+(i%3)*40}) scale(${.7+(i%2)*.4})" fill="#FFD23F" ${K}/>`;
 const noise=shot==0?[0,1,2].map(i=>`<path d="M${480+i*16} ${420-i*28}q16 ${14} 0 ${34}" fill="none" stroke="#8E74D8" stroke-width="5" stroke-linecap="round" opacity="${.35+.25*Math.sin(t*9+i)}" stroke-dasharray="3 9"/>`).join(''):'';
 let planks='';for(let i=0;i<7;i++)planks+=`<line x1="${i*95-20}" y1="720" x2="${i*95-60}" y2="960" stroke="#D6C29B" stroke-width="3"/>`;
 return `<rect width="540" height="960" fill="#DDE6F7"/><rect y="560" width="540" height="170" fill="#CBD8F0"/>${stars}
 <circle cx="110" cy="200" r="60" fill="#14224A" ${K}/><circle cx="125" cy="188" r="50" fill="#DDE6F7"/><path d="M60 140L60 262L160 262L160 140Z" fill="none"/><rect x="40" y="140" width="140" height="130" rx="6" fill="none" ${K}/><line x1="110" y1="140" x2="110" y2="270" ${K}/>
 <rect x="300" y="470" width="260" height="260" rx="14" fill="#F4A7B9" ${K}/><rect x="300" y="470" width="260" height="70" rx="14" fill="#8E74D8" ${K}/><rect x="316" y="500" width="110" height="56" rx="26" fill="#fff" ${K}/><rect x="300" y="540" width="260" height="120" fill="#B9A3E0" ${K}/><rect x="300" y="640" width="260" height="20" fill="#9C86CC"/>
 <rect x="206" y="560" width="70" height="150" rx="6" fill="#E7A47E" ${K}/><rect x="216" y="596" width="50" height="44" rx="4" fill="#C98B66" ${K}/><path d="M221 560L228 512L254 512L261 560Z" fill="#FFE8A8" ${K}/>
 <rect x="0" y="330" width="170" height="14" fill="#E3C99A" ${K}/><rect x="14" y="296" width="40" height="34" rx="5" fill="#F29AB8" ${K}/><circle cx="96" cy="312" r="18" fill="#8CC4A4" ${K}/><rect x="124" y="290" width="36" height="40" rx="5" fill="#F7CF4A" ${K}/>
 <rect x="0" y="720" width="540" height="240" fill="#EEDDBE"/><line x1="0" y1="720" x2="540" y2="720" ${K}/>${planks}
 <ellipse cx="270" cy="850" rx="250" ry="60" fill="#BFD0F2" stroke="#8FA8DC" stroke-width="4" stroke-dasharray="16 11"/>${noise}`;}
function mercado(t,shot){return mercadoBg(t);}
module.exports={sala,cozinha,quarto,mercado};
