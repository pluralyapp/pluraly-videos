import React from 'react';
import { lumi } from '../../lib/chars';
import { ATK, COR, SORA } from '../../lib/tema';
import { TELA_A, TELA_L } from './TelaRotina';

const TopoTela: React.FC<{ subtitulo: string; titulo: string; id: string; hora?: number; minuto?: number }> = ({ subtitulo, titulo, id, hora = 7, minuto = 35 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-ceu`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={COR.ceu[0]} />
        <stop offset=".45" stopColor={COR.ceu[1]} />
        <stop offset="1" stopColor={COR.ceu[2]} />
      </linearGradient>
    </defs>
    <rect width={TELA_L} height={TELA_A} fill={`url(#${id}-ceu)`} />
    <text x={26} y={34} fontFamily={SORA} fontWeight={600} fontSize={15} fill={COR.navy}>
      {hora}:{String(minuto).padStart(2, '0')}
    </text>
    <rect x={300} y={23} width={30} height={13} rx={4} fill="none" stroke={COR.navy} strokeWidth={2} />
    <rect x={303} y={26} width={19} height={7} rx={2} fill={COR.navy} />
    <text x={26} y={80} fontFamily={ATK} fontSize={16} fill={COR.sec}>
      {subtitulo}
    </text>
    <text x={26} y={114} fontFamily={SORA} fontWeight={600} fontSize={27} fill={COR.navy} letterSpacing="-0.02em">
      {titulo}
    </text>
  </g>
);

// Modo criança: uma etapa por vez, imagens grandes e check amarelo.
// Sem texto do roteiro, mostra o exemplo da manhã (tênis); com texto, uma estrela grande.
export const TelaModoCrianca: React.FC<{ agora?: string; depois?: string }> = ({ agora, depois }) => (
  <g>
    <TopoTela id="mc" subtitulo="Modo criança · uma etapa por vez" titulo={`Agora: ${agora ?? 'Calçar o tênis'}`} />
    <rect x={24} y={148} width={312} height={370} rx={28} fill="#FFFFFF" />
    <rect x={68} y={184} width={224} height={200} rx={28} fill={COR.rotina.fundo} />
    {agora ? (
      <g transform="translate(180 284)">
        <path d={estrelaPath(0, 0, 70)} fill={COR.estrela} stroke="#FFFFFF" strokeWidth={6} strokeLinejoin="round" />
        <circle cx={-20} cy={-6} r={6} fill={COR.navy} />
        <circle cx={20} cy={-6} r={6} fill={COR.navy} />
        <path d="M -16 14 Q 0 28 16 14" fill="none" stroke={COR.navy} strokeWidth={5} strokeLinecap="round" />
      </g>
    ) : (
      <g transform="translate(180 288) scale(3.6)">
        <path d="M -19 10 L -19 -9 Q -19 -13 -15 -13 L -6 -13 Q -2 -3 9 -1 L 16 1 Q 20 3 20 8 L 20 10 Z" fill={COR.rotina.destaque} />
        <rect x={-21} y={9} width={43} height={6} rx={3} fill={COR.rotina.linha} />
      </g>
    )}
    <text x={180} y={442} textAnchor="middle" fontFamily={SORA} fontWeight={600} fontSize={28} fill={COR.navy}>
      {agora ?? 'Calçar o tênis'}
    </text>
    <text x={180} y={476} textAnchor="middle" fontFamily={ATK} fontSize={18} fill={COR.sec}>
      Depois: {depois ?? 'Ir para o carro'}
    </text>
    <rect x={44} y={556} width={272} height={68} rx={34} fill={COR.estrela} />
    <text x={180} y={598} textAnchor="middle" fontFamily={SORA} fontWeight={700} fontSize={22} fill={COR.navy}>
      Concluí esta etapa ✓
    </text>
  </g>
);

// Timer visual: círculo que mostra quanto tempo falta, com aviso antes do fim.
export const TelaTimer: React.FC<{ hora?: number; minuto?: number; rotulo?: string; tempo?: string }> = ({ hora, minuto, rotulo, tempo }) => (
  <g>
    <TopoTela id="tm" subtitulo="Tempo restante · som calmo" titulo="Timer visual" hora={hora} minuto={minuto} />
    <rect x={24} y={148} width={312} height={390} rx={28} fill="#FFFFFF" />
    <circle cx={180} cy={312} r={106} fill="none" stroke="#E6F2FF" strokeWidth={22} />
    <circle
      cx={180}
      cy={312}
      r={106}
      fill="none"
      stroke={COR.estrela}
      strokeWidth={22}
      strokeDasharray="460 666"
      strokeLinecap="round"
      transform="rotate(-90 180 312)"
    />
    <text x={180} y={322} textAnchor="middle" fontFamily={SORA} fontWeight={600} fontSize={44} fill={COR.navy}>
      {tempo ?? '05:00'}
    </text>
    <text x={180} y={356} textAnchor="middle" fontFamily={ATK} fontSize={16} fill={COR.sec}>
      avisa 1 min antes
    </text>
    <text x={180} y={488} textAnchor="middle" fontFamily={SORA} fontWeight={600} fontSize={21} fill={COR.navy}>
      {rotulo ?? 'Parquinho · faltam 5 min'}
    </text>
    <rect x={60} y={576} width={240} height={48} rx={24} fill={COR.navy} />
    <text x={180} y={606} textAnchor="middle" fontFamily={SORA} fontWeight={600} fontSize={17} fill="#FFFFFF">
      Pausar timer
    </text>
  </g>
);

const estrelaPath = (cx: number, cy: number, r: number) => {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.5;
    d += `${i === 0 ? 'M' : 'L'} ${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)} `;
  }
  return d + 'Z';
};

// Cores por função (BIBLIA seção 6).
const COR_FUNCAO: Record<string, { fundo: string; destaque: string }> = {
  gatilhos: COR.cuidado,
  escada: COR.rotina,
  lugares: COR.terapias,
  comunidade: COR.emocoes,
  conquistas: COR.conquistas,
  familia: COR.terapias,
};

// Tela genérica de lista (gatilhos, escada dos alimentos, lugares, comunidade, conquistas):
// título, um card de destaque e itens com check amarelo ou selo.
export const TelaLista: React.FC<{
  funcao: string;
  titulo?: string;
  subtitulo?: string;
  destaque?: string;
  itens?: { texto: string; feito?: boolean; selo?: string }[];
  botao?: string;
  hora?: number;
  minuto?: number;
}> = ({ funcao, titulo = 'Plural', subtitulo = '', destaque, itens = [], botao, hora, minuto }) => {
  const cor = COR_FUNCAO[funcao] ?? COR.rotina;
  const lista = itens.slice(0, 5);
  return (
    <g>
      <TopoTela id={`ls-${funcao}`} subtitulo={subtitulo} titulo={titulo} hora={hora} minuto={minuto} />
      {destaque ? (
        <g>
          <rect x={24} y={146} width={312} height={104} rx={24} fill={cor.fundo} />
          <path d={estrelaPath(68, 198, 24)} fill={COR.estrela} stroke="#FFFFFF" strokeWidth={3} strokeLinejoin="round" />
          <text x={108} y={192} fontFamily={SORA} fontWeight={600} fontSize={19} fill={COR.navy}>
            {destaque.length > 22 ? destaque.slice(0, destaque.lastIndexOf(' ', 22)) : destaque}
          </text>
          <text x={108} y={218} fontFamily={SORA} fontWeight={600} fontSize={19} fill={COR.navy}>
            {destaque.length > 22 ? destaque.slice(destaque.lastIndexOf(' ', 22) + 1) : ''}
          </text>
        </g>
      ) : null}
      {lista.map((it, i) => {
        const y = 268 + i * 76;
        return (
          <g key={i}>
            <rect x={24} y={y} width={312} height={64} rx={20} fill="#FFFFFF" />
            {it.feito ? (
              <g transform={`translate(56 ${y + 32})`}>
                <circle r={14} fill={COR.estrela} />
                <path d="M -6 0 l 4 4.5 l 8 -8.5" fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ) : (
              <circle cx={56} cy={y + 32} r={13} fill="none" stroke={cor.destaque} strokeWidth={3} />
            )}
            <text x={84} y={it.selo ? y + 30 : y + 38} fontFamily={ATK} fontWeight={700} fontSize={18} fill={COR.navy}>
              {it.texto}
            </text>
            {it.selo ? (
              <text x={84} y={y + 52} fontFamily={ATK} fontSize={14} fill={COR.sec}>
                {it.selo}
              </text>
            ) : null}
          </g>
        );
      })}
      <rect x={60} y={672} width={240} height={46} rx={23} fill={COR.navy} />
      <text x={180} y={701} textAnchor="middle" fontFamily={SORA} fontWeight={600} fontSize={17} fill="#FFFFFF">
        {botao ?? 'Registrar'}
      </text>
    </g>
  );
};

// Emoções: carinhas para mostrar o que sente e respiração guiada com a Lumi.
export const TelaEmocoes: React.FC = () => (
  <g>
    <TopoTela id="em" subtitulo="Apoio às emoções" titulo="Como estou agora" />
    <rect x={24} y={146} width={312} height={240} rx={24} fill="#FFFFFF" />
    {[
      ['Calmo', '#D3F5E2', 78, 224],
      ['Feliz', '#FFEFC2', 180, 224],
      ['Cansado', '#DCE9FF', 282, 224],
      ['Aflito', '#ECE4FF', 128, 326],
      ['Bravo', '#FFE3D6', 232, 326],
    ].map(([nome, cor, cx, cy], i) => (
      <g key={i}>
        <circle cx={Number(cx)} cy={Number(cy)} r={34} fill={String(cor)} stroke={i === 3 ? COR.emocoes.destaque : 'none'} strokeWidth={4} />
        <text x={Number(cx)} y={Number(cy) + 50} textAnchor="middle" fontFamily={ATK} fontWeight={700} fontSize={14} fill={COR.navy}>
          {nome}
        </text>
      </g>
    ))}
    <rect x={24} y={408} width={312} height={210} rx={24} fill={COR.emocoes.fundo} />
    <g dangerouslySetInnerHTML={{ __html: lumi(96, 512, 44) }} />
    <text x={164} y={492} fontFamily={SORA} fontWeight={600} fontSize={21} fill={COR.navy}>
      Respirar com a Lumi
    </text>
    <text x={164} y={522} fontFamily={ATK} fontSize={16} fill={COR.sec}>
      Puxa o ar devagar…
    </text>
    <rect x={164} y={544} width={140} height={38} rx={19} fill={COR.navy} />
    <text x={234} y={569} textAnchor="middle" fontFamily={SORA} fontWeight={600} fontSize={15} fill="#FFFFFF">
      Começar
    </text>
  </g>
);
