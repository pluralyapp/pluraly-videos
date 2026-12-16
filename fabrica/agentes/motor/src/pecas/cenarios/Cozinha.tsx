import React from 'react';
import { COR } from '../../lib/tema';
import { BaseCenario, Recorte } from './Base';

// Cozinha de manhã: janela com céu, relógio nas 7h, armários, geladeira e bancada.
export const Cozinha: React.FC<{ hora?: number; minuto?: number }> = ({ hora = 7, minuto = 0 }) => {
  const aH = ((hora % 12) + minuto / 60) * 30;
  const aM = minuto * 6;
  const ponteiro = (ang: number, len: number, w: number) => (
    <line x1={0} y1={0} x2={Math.sin((ang * Math.PI) / 180) * len} y2={-Math.cos((ang * Math.PI) / 180) * len} stroke={COR.navy} strokeWidth={w} strokeLinecap="round" />
  );
  const linha = '#9FB4DA';
  return (
    <BaseCenario>
      <defs>
        <linearGradient id="vidro" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B9DAFF" />
          <stop offset="1" stopColor="#EEF6FF" />
        </linearGradient>
        <clipPath id="janelaClip">
          <rect x={104} y={324} width={352} height={392} rx={14} />
        </clipPath>
      </defs>

      {/* azulejos atrás da bancada */}
      <rect x={-40} y={800} width={940} height={260} fill="#EEF5FF" />
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={`ah${i}`} x1={-40} x2={900} y1={800 + i * 52} y2={800 + i * 52} stroke="#D9E6FA" strokeWidth={3} />
      ))}
      {Array.from({ length: 20 }).map((_, i) => (
        <line key={`av${i}`} x1={-40 + i * 52} x2={-40 + i * 52} y1={800} y2={1060} stroke="#D9E6FA" strokeWidth={3} />
      ))}

      {/* janela */}
      <Recorte>
        <rect x={80} y={300} width={400} height={440} rx={26} fill="#FFFFFF" stroke="#C9D6EE" strokeWidth={4} />
        <rect x={104} y={324} width={352} height={392} rx={14} fill="url(#vidro)" />
        <g clipPath="url(#janelaClip)">
          <circle cx={392} cy={404} r={50} fill={COR.estrelaAcesa} />
          <circle cx={392} cy={404} r={72} fill={COR.estrelaAcesa} opacity={0.25} />
          <g fill="#FFFFFF">
            <ellipse cx={180} cy={460} rx={60} ry={24} />
            <ellipse cx={214} cy={444} rx={40} ry={26} />
            <ellipse cx={330} cy={590} rx={70} ry={22} />
            <ellipse cx={300} cy={576} rx={38} ry={22} />
          </g>
          <path d="M 104 660 Q 200 610 300 650 T 470 640 L 470 720 L 104 720 Z" fill="#BFE8CF" />
        </g>
        <rect x={274} y={324} width={12} height={392} fill="#FFFFFF" />
        <rect x={104} y={514} width={352} height={12} fill="#FFFFFF" />
        <rect x={60} y={736} width={440} height={30} rx={12} fill="#FFFFFF" stroke="#C9D6EE" strokeWidth={4} />
        <path d="M 66 300 L 494 300 L 494 336 Q 467 360 440 336 Q 413 360 386 336 Q 359 360 332 336 Q 305 360 278 336 Q 251 360 224 336 Q 197 360 170 336 Q 143 360 116 336 Q 89 360 66 336 Z" fill={COR.emocoes.fundo} stroke="#B8A6F0" strokeWidth={3} />

        {/* plantinha no peitoril */}
        <path d="M 150 736 L 140 690 L 200 690 L 190 736 Z" fill={COR.cuidado.destaque} stroke="#B8522E" strokeWidth={3} />
        <g fill={COR.rotina.destaque} stroke={COR.rotina.linha} strokeWidth={3}>
          <ellipse cx={152} cy={660} rx={14} ry={30} transform="rotate(-28 152 660)" />
          <ellipse cx={188} cy={658} rx={14} ry={30} transform="rotate(28 188 658)" />
          <ellipse cx={170} cy={646} rx={13} ry={34} />
        </g>

        {/* relógio nas 7h */}
        <circle cx={660} cy={330} r={78} fill="#FFFFFF" stroke={COR.navy} strokeWidth={8} />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i * Math.PI) / 6;
          return <circle key={i} cx={660 + Math.sin(a) * 58} cy={330 - Math.cos(a) * 58} r={i % 3 === 0 ? 6 : 3.5} fill={COR.sec} />;
        })}
        <g transform="translate(660 330)">
          {ponteiro(aH, 36, 9)}
          {ponteiro(aM, 54, 6)}
          <circle r={8} fill={COR.estrela} />
        </g>

        {/* armários de cima */}
        <rect x={580} y={470} width={310} height={300} rx={18} fill="#CFE0F7" stroke={linha} strokeWidth={4} />
        <rect x={598} y={488} width={128} height={264} rx={12} fill="#DDEBFB" stroke={linha} strokeWidth={3} />
        <rect x={744} y={488} width={128} height={264} rx={12} fill="#DDEBFB" stroke={linha} strokeWidth={3} />
        <rect x={708} y={690} width={10} height={44} rx={5} fill={COR.sec} />
        <rect x={752} y={690} width={10} height={44} rx={5} fill={COR.sec} />

        {/* geladeira */}
        <rect x={912} y={500} width={220} height={920} rx={28} fill="#F3F8FF" stroke={linha} strokeWidth={4} />
        <line x1={912} x2={1132} y1={800} y2={800} stroke={linha} strokeWidth={4} />
        <rect x={938} y={690} width={14} height={80} rx={7} fill={COR.sec} />
        <rect x={938} y={830} width={14} height={120} rx={7} fill={COR.sec} />
        <rect x={980} y={860} width={74} height={78} rx={6} fill={COR.conquistas.fundo} stroke="#E0B84A" strokeWidth={3} transform="rotate(-6 1017 899)" />
        <path d="M 1018 878 l 6 12 13 2 -9 9 2 13 -12 -6 -12 6 2 -13 -9 -9 13 -2 Z" fill={COR.estrela} stroke="#D99A12" strokeWidth={2} transform="rotate(-6 1017 899)" />
        <rect x={990} y={980} width={60} height={60} rx={6} fill={COR.terapias.fundo} stroke="#8FB4F0" strokeWidth={3} transform="rotate(5 1020 1010)" />
        <circle cx={1016} cy={858} r={8} fill={COR.cuidado.destaque} />

        {/* bancada */}
        <rect x={-40} y={1076} width={940} height={334} fill="#BCD2F0" stroke={linha} strokeWidth={4} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={-20 + i * 228} y={1100} width={208} height={290} rx={14} fill="#CADDF5" stroke={linha} strokeWidth={3} />
            <circle cx={(i % 2 === 0 ? 166 : 0) + i * 228} cy={1150} r={9} fill={COR.sec} />
          </g>
        ))}
        <rect x={-50} y={1040} width={960} height={40} rx={12} fill="#FFFFFF" stroke="#C9D6EE" strokeWidth={4} />

        {/* coisas na bancada */}
        <circle cx={190} cy={1002} r={22} fill="#FF8A5C" stroke="#B8522E" strokeWidth={3} />
        <circle cx={232} cy={998} r={22} fill={COR.estrela} stroke="#D99A12" strokeWidth={3} />
        <circle cx={212} cy={980} r={20} fill="#FF8FB8" stroke="#B8456F" strokeWidth={3} />
        <path d="M 150 1006 L 274 1006 Q 268 1042 212 1042 Q 156 1042 150 1006 Z" fill="#FFFFFF" stroke="#C9D6EE" strokeWidth={4} />
        <path d="M 610 1040 Q 600 960 660 956 Q 720 960 712 1040 Z" fill="#BFA9FF" stroke="#5A3FC0" strokeWidth={4} />
        <path d="M 708 990 Q 744 980 746 948" fill="none" stroke="#5A3FC0" strokeWidth={10} strokeLinecap="round" />
        <path d="M 630 960 Q 660 920 690 960" fill="none" stroke="#5A3FC0" strokeWidth={8} strokeLinecap="round" />
        <circle cx={660} cy={950} r={8} fill="#5A3FC0" />
        <rect x={790} y={988} width={50} height={54} rx={10} fill={COR.estrela} stroke="#A8700E" strokeWidth={4} />
        <path d="M 840 1000 Q 862 1000 860 1016 Q 858 1030 840 1030" fill="none" stroke="#A8700E" strokeWidth={6} />
        <rect x={470} y={976} width={60} height={66} rx={12} fill="#E6F2FF" stroke={linha} strokeWidth={4} />
        <rect x={464} y={966} width={72} height={18} rx={8} fill={COR.rotina.destaque} stroke={COR.rotina.linha} strokeWidth={3} />
      </Recorte>
    </BaseCenario>
  );
};
