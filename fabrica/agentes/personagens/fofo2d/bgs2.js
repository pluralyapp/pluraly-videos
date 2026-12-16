// Cenários novos do Fofo (03/12): quintal, banheiro, portao, consultorio, salaespera. Em 09/12: carro. Mesmo estilo de bgs.js.
const K='stroke="#2E2433" stroke-width="3.4" stroke-linejoin="round"';
const rug=(c1,c2)=>`<ellipse cx="270" cy="850" rx="245" ry="58" fill="${c1}" stroke="${c2}" stroke-width="4" stroke-dasharray="16 11"/>`;
function quintal(t,shot){
 let slats='';for(let i=0;i<10;i++)slats+=`<rect x="${i*58-10}" y="430" width="48" height="190" rx="6" fill="#F1D8A8" ${K}/><path d="M${i*58+14} 430l0 -18" stroke="#2E2433" stroke-width="3.4"/>`;
 let flowers='';[[60,640],[150,664],[430,650],[500,676],[300,622]].forEach(([x,y],i)=>flowers+=`<line x1="${x}" y1="${y}" x2="${x}" y2="${y+26}" stroke="#2E2433" stroke-width="3"/><circle cx="${x}" cy="${y}" r="9" fill="${['#F29AB8','#FFD23F','#fff','#F29AB8','#FFD23F'][i]}" ${K}/>`);
 const sun=`<circle cx="440" cy="130" r="48" fill="#FFE27A" ${K}/>`+[0,1,2,3,4,5,6,7].map(i=>`<line x1="${440+Math.cos(i*.785)*62}" y1="${130+Math.sin(i*.785)*62}" x2="${440+Math.cos(i*.785)*78}" y2="${130+Math.sin(i*.785)*78}" stroke="#E7B84A" stroke-width="5" stroke-linecap="round"/>`).join('');
 return `<rect width="540" height="960" fill="#CFE7F7"/><ellipse cx="150" cy="110" rx="70" ry="26" fill="#fff" opacity=".8"/><ellipse cx="210" cy="96" rx="50" ry="22" fill="#fff" opacity=".8"/>${sun}
 ${slats}<rect x="-10" y="470" width="560" height="14" fill="#E3C99A" ${K}/><rect x="-10" y="560" width="560" height="14" fill="#E3C99A" ${K}/>
 <rect x="-10" y="610" width="560" height="350" fill="#A9D8A0"/><line x1="0" y1="610" x2="540" y2="610" ${K}/>
 <rect x="52" y="250" width="34" height="250" rx="8" fill="#B98A5E" ${K}/><circle cx="70" cy="230" r="82" fill="#7FBF7A" ${K}/><circle cx="20" cy="270" r="54" fill="#8CCB86" ${K}/><circle cx="125" cy="262" r="52" fill="#8CCB86" ${K}/>
 ${flowers}<circle cx="452" cy="738" r="22" fill="#F2A7B8" ${K}/><path d="M432 738q20 -14 40 0" fill="none" stroke="#fff" stroke-width="4"/>
 <ellipse cx="270" cy="850" rx="245" ry="58" fill="#92C98A" stroke="#6FA96A" stroke-width="4" stroke-dasharray="16 11"/>`;}
function banheiro(t,shot){
 let tiles='';for(let i=0;i<14;i++)for(let j=0;j<12;j++)tiles+=`<rect x="${i*40-10}" y="${j*40}" width="40" height="40" fill="#E4F3F2" stroke="#C5E0DE" stroke-width="2.5"/>`;
 let floor='';for(let i=0;i<10;i++)for(let j=0;j<5;j++)if((i+j)%2==0)floor+=`<rect x="${i*60-30}" y="${720+j*50}" width="60" height="50" fill="#B7DAD7" opacity=".8"/>`;
 return `<rect width="540" height="960" fill="#E4F3F2"/>${tiles}<rect y="548" width="540" height="12" fill="#9FC9C5" ${K}/>
 <rect x="160" y="110" width="170" height="210" rx="22" fill="#F7FBFB" ${K}/><rect x="174" y="124" width="142" height="182" rx="14" fill="#CFE6EE"/><path d="M190 150l50 -10M200 290l86 -110" stroke="#fff" stroke-width="7" opacity=".6" stroke-linecap="round"/>
 <rect x="104" y="360" width="62" height="14" rx="5" fill="#F29AB8" ${K}/><path d="M118 360l6 -52l22 0l6 52Z" fill="#fff" ${K}/><rect x="126" y="290" width="6" height="22" fill="#8E74D8"/>
 <rect x="372" y="150" width="8" height="40" fill="#8E74D8" ${K}/><path d="M360 188L420 188L414 330L366 330Z" fill="#F7CF4A" ${K}/><line x1="366" y1="230" x2="414" y2="230" stroke="#E0B232" stroke-width="3"/>
 <rect x="70" y="520" width="250" height="40" rx="10" fill="#fff" ${K}/><path d="M90 560L110 720L280 720L300 560Z" fill="#F2B880" ${K}/><rect x="98" y="580" width="82" height="110" rx="6" fill="#E3A468" ${K}/><rect x="190" y="580" width="82" height="110" rx="6" fill="#E3A468" ${K}/><circle cx="170" cy="640" r="4" fill="#7a4a2e"/><circle cx="198" cy="640" r="4" fill="#7a4a2e"/>
 <path d="M218 520Q218 470 240 470L260 470L260 520Z" fill="#B8C8D4" ${K}/><rect x="410" y="450" width="140" height="270" rx="20" fill="#fff" ${K}/><rect x="424" y="468" width="112" height="60" rx="10" fill="#CFE6EE"/>
 <rect x="0" y="720" width="540" height="240" fill="#D3EAE7"/>${floor}<line x1="0" y1="720" x2="540" y2="720" ${K}/>${rug('#F4B4C6','#E08FA6')}`;}
function portao(t,shot){
 let bars='';for(let i=0;i<9;i++)bars+=`<rect x="${i*66-20}" y="390" width="16" height="360" rx="8" fill="#6C7FB8" ${K}/><circle cx="${i*66-12}" cy="390" r="9" fill="#FFD23F" ${K}/>`;
 let win='';for(let i=0;i<3;i++)win+=`<rect x="${40+i*160}" y="120" width="100" height="120" rx="8" fill="#D6E7E6" ${K}/><line x1="${90+i*160}" y1="120" x2="${90+i*160}" y2="240" ${K}/>`;
 let stripes='';for(let i=0;i<8;i++)stripes+=`<rect x="${i*72-10}" y="800" width="46" height="130" rx="6" fill="#fff" opacity=".85"/>`;
 return `<rect width="540" height="960" fill="#CFE3F7"/><ellipse cx="420" cy="70" rx="80" ry="26" fill="#fff" opacity=".8"/>
 <rect x="-10" y="90" width="560" height="360" fill="#F3C98B" ${K}/>${win}<rect x="206" y="270" width="128" height="180" rx="10" fill="#B85C4A" ${K}/><circle cx="228" cy="370" r="6" fill="#FFD23F"/><path d="M190 270L270 214L350 270Z" fill="#8E74D8" ${K}/>
 <rect x="20" y="40" width="190" height="34" rx="10" fill="#fff" ${K}/><path d="M36 58l22 -8l22 8" fill="none" stroke="#8E74D8" stroke-width="5"/>
 <rect x="-10" y="720" width="560" height="240" fill="#C9C4D6"/>${stripes}<line x1="0" y1="720" x2="540" y2="720" ${K}/>
 <rect x="-10" y="440" width="560" height="14" fill="#6C7FB8" ${K}/><rect x="-10" y="720" width="560" height="14" fill="#6C7FB8" ${K}/>${bars}
 <ellipse cx="270" cy="850" rx="245" ry="58" fill="#B5B0C6" stroke="#9893AE" stroke-width="4" stroke-dasharray="16 11"/>`;}
function consultorio(t,shot){
 return `<rect width="540" height="960" fill="#DDF0E6"/><rect y="560" width="540" height="170" fill="#CBE5D8"/>
 <rect x="30" y="80" width="150" height="190" rx="8" fill="#fff" ${K}/><circle cx="105" cy="150" r="34" fill="#F7F3EA" ${K}/><path d="M85 140q10 -20 20 -4q10 -16 20 4q-2 30 -10 44q-4 -12 -10 0q-6 -12 -10 0q-8 -14 -10 -44Z" fill="#fff" stroke="#2E2433" stroke-width="3"/><rect x="58" y="206" width="94" height="12" rx="6" fill="#8CC4A4" ${K}/><rect x="58" y="230" width="60" height="10" rx="5" fill="#C9DFD3"/>
 <rect x="268" y="70" width="176" height="230" rx="8" fill="#D6E7E6" ${K}/><line x1="356" y1="70" x2="356" y2="300" ${K}/><line x1="268" y1="185" x2="444" y2="185" ${K}/>
 <rect x="400" y="320" width="150" height="14" fill="#E3C99A" ${K}/><rect x="420" y="560" width="110" height="160" rx="8" fill="#F7F3EA" ${K}/><rect x="432" y="574" width="86" height="66" rx="6" fill="#B7C9C4" ${K}/><circle cx="476" cy="672" r="6" fill="#8E74D8"/>
 <path d="M120 520Q120 470 160 470Q200 470 200 520L200 600L120 600Z" fill="#6C9BD8" ${K}/><rect x="108" y="590" width="104" height="70" rx="18" fill="#5C89C5" ${K}/><rect x="146" y="660" width="28" height="62" fill="#9AA3B5" ${K}/><rect x="100" y="716" width="120" height="14" rx="6" fill="#9AA3B5" ${K}/>
 <path d="M230 330Q300 300 330 360" fill="none" stroke="#2E2433" stroke-width="6" stroke-linecap="round"/><ellipse cx="344" cy="384" rx="40" ry="18" fill="#F7CF4A" ${K}/>
 <rect x="0" y="720" width="540" height="240" fill="#EAF2D8"/><line x1="0" y1="720" x2="540" y2="720" ${K}/>${rug('#BFE0D0','#8FBFAA')}`;}
function salaespera(t,shot){
 let chairs='';for(let i=0;i<3;i++)chairs+=`<rect x="${30+i*130}" y="500" width="112" height="120" rx="14" fill="#B9A3E0" ${K}/><rect x="${22+i*130}" y="580" width="128" height="70" rx="14" fill="#A48DD2" ${K}/><rect x="${44+i*130}" y="650" width="10" height="70" fill="#7C689E"/><rect x="${118+i*130}" y="650" width="10" height="70" fill="#7C689E"/>`;
 return `<rect width="540" height="960" fill="#F8E4D2"/><rect y="560" width="540" height="170" fill="#F1D5BC"/>
 <rect x="268" y="80" width="190" height="210" rx="8" fill="#D6E7E6" ${K}/><line x1="363" y1="80" x2="363" y2="290" ${K}/>
 <circle cx="130" cy="150" r="46" fill="#F7F3EA" ${K}/><line x1="130" y1="150" x2="130" y2="118" ${K}/><line x1="130" y1="150" x2="152" y2="160" ${K}/><circle cx="130" cy="150" r="4" fill="#8E74D8"/>
 <rect x="40" y="250" width="86" height="104" rx="6" fill="#fff" ${K}/><path d="M60 330l24 -46l22 30l10 -14l8 30Z" fill="#8CC4A4" ${K}/>
 ${chairs}<path d="M468 650L468 520" stroke="#2E2433" stroke-width="3.4"/><path d="M450 700L486 700L480 640L456 640Z" fill="#E7A47E" ${K}/><path d="M468 640q-36 -34 -30 -90q26 18 30 90Zm0 0q38 -30 34 -92q-26 16 -34 92Z" fill="#8CC4A4" ${K}/>
 <rect x="0" y="720" width="540" height="240" fill="#EBD0B4"/><line x1="0" y1="720" x2="540" y2="720" ${K}/>${rug('#EFC9B0','#D6A98A')}`;}
function carro(t,shot){
 // interior do carro: janela com paisagem passando, banco ao fundo, porta e tapete. t = tempo (s) move o cenário lá fora.
 const off=-((t||0)*70)%180;
 let scen='';
 for(let k=-1;k<5;k++){const x=k*180+off;
  scen+=`<rect x="${x+10}" y="190" width="64" height="86" rx="4" fill="${['#F3C98B','#F2A7B8','#C7B7EC'][((k%3)+3)%3]}" ${K}/><rect x="${x+24}" y="206" width="14" height="18" fill="#D6E7E6" stroke="#2E2433" stroke-width="2.5"/><rect x="${x+46}" y="206" width="14" height="18" fill="#D6E7E6" stroke="#2E2433" stroke-width="2.5"/>`;
  scen+=`<rect x="${x+112}" y="240" width="12" height="40" fill="#B98A5E" ${K}/><circle cx="${x+118}" cy="226" r="32" fill="#7FBF7A" ${K}/>`;}
 return `<rect width="540" height="960" fill="#DCE6F2"/>
 <rect x="26" y="86" width="488" height="250" rx="22" fill="#CFE7F7" ${K}/>
 <ellipse cx="120" cy="130" rx="54" ry="18" fill="#fff" opacity=".85"/><ellipse cx="170" cy="120" rx="36" ry="15" fill="#fff" opacity=".85"/><circle cx="440" cy="132" r="26" fill="#FFE27A" ${K}/>
 <clipPath id="jan"><rect x="30" y="90" width="480" height="242" rx="20"/></clipPath>
 <g clip-path="url(#jan)"><rect x="26" y="276" width="500" height="60" fill="#8F96A8"/><rect x="26" y="276" width="500" height="6" fill="#6F768A"/>${scen}<rect x="26" y="304" width="500" height="5" fill="#fff" opacity=".7" stroke-dasharray="26 22" stroke="#fff"/></g>
 <rect x="26" y="86" width="488" height="250" rx="22" fill="none" ${K}/><rect x="262" y="86" width="16" height="250" fill="#B7C0D3" ${K}/>
 <rect x="-10" y="336" width="560" height="384" fill="#B3BED3"/><line x1="0" y1="336" x2="540" y2="336" ${K}/>
 <rect x="52" y="402" width="436" height="318" rx="36" fill="#B9A3E0" ${K}/><rect x="52" y="402" width="436" height="64" rx="30" fill="#A48DD2" ${K}/>
 <rect x="112" y="350" width="86" height="64" rx="14" fill="#A48DD2" ${K}/><rect x="342" y="350" width="86" height="64" rx="14" fill="#A48DD2" ${K}/>
 <path d="M40 402L180 720" stroke="#4A4358" stroke-width="22" stroke-linecap="round" opacity=".9"/><rect x="224" y="560" width="30" height="22" rx="6" fill="#FFD23F" ${K}/>
 <rect x="440" y="520" width="90" height="26" rx="12" fill="#9AA3B5" ${K}/>
 <rect x="0" y="720" width="540" height="240" fill="#9AA3B5"/><line x1="0" y1="720" x2="540" y2="720" ${K}/>${rug('#C9CFDD','#7F889C')}`;}
module.exports={quintal,banheiro,portao,consultorio,salaespera,carro};
