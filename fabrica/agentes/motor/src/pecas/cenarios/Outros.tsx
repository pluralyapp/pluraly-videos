import React from 'react';
import { COR, H, W } from '../../lib/tema';
import { BaseCenario, Recorte } from './Base';

const linha = '#9FB4DA';

// Relógio de parede reutilizável que segue sempre o horário da cena.
export const RelogioParede: React.FC<{ cx: number; cy: number; r?: number; hora?: number; minuto?: number }> = ({
  cx,
  cy,
  r = 76,
  hora = 7,
  minuto = 30,
}) => {
  const aH = ((hora % 12) + minuto / 60) * 30;
  const aM = minuto * 6;
  const ponteiro = (ang: number, len: number, w: number) => (
    <line
      x1={0}
      y1={0}
      x2={Math.sin((ang * Math.PI) / 180) * len}
      y2={-Math.cos((ang * Math.PI) / 180) * len}
      stroke={COR.navy}
      strokeWidth={w}
      strokeLinecap="round"
    />
  );
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke={COR.navy} strokeWidth={8} />
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * Math.PI) / 6;
        return <circle key={i} cx={cx + Math.sin(a) * (r - 20)} cy={cy - Math.cos(a) * (r - 20)} r={i % 3 === 0 ? 5.5 : 3.2} fill={COR.sec} />;
      })}
      <g transform={`translate(${cx} ${cy})`}>
        {ponteiro(aH, r * 0.46, 9)}
        {ponteiro(aM, r * 0.68, 6)}
        <circle r={8} fill={COR.estrela} />
      </g>
    </g>
  );
};

// Sala de estar: sofá pastel, tapete, quadro na parede, relógio e TV desligada.
export const Sala: React.FC<{ hora?: number; minuto?: number }> = ({ hora = 7, minuto = 30 }) => (
  <BaseCenario parede={['#DCEBFA', '#F3F8FF']} chao="#DCE5F4" linhaChao="#C9D6EC" azulejo={false}>
    <Recorte>
      <RelogioParede cx={530} cy={340} hora={hora} minuto={minuto} />
      <rect x={120} y={360} width={280} height={220} rx={22} fill="#FFFFFF" stroke="#C9D6EE" strokeWidth={5} />
      <rect x={144} y={384} width={232} height={172} rx={12} fill="#CFE6FF" />
      <circle cx={320} cy={436} r={26} fill={COR.estrelaAcesa} />
      <path d="M 144 520 Q 210 470 280 510 T 376 500 L 376 556 L 144 556 Z" fill="#BFE8CF" />
      <rect x={640} y={420} width={350} height={220} rx={20} fill="#13204A" stroke="#0B1230" strokeWidth={5} />
      <rect x={656} y={436} width={318} height={188} rx={12} fill="#2C3A66" />
      <rect x={775} y={640} width={80} height={28} rx={8} fill="#566894" />
      <rect x={90} y={980} width={760} height={280} rx={60} fill="#BFA9FF" stroke="#7C5CE6" strokeWidth={5} />
      <rect x={60} y={1080} width={110} height={260} rx={44} fill="#CDB9FF" stroke="#7C5CE6" strokeWidth={5} />
      <rect x={770} y={1080} width={110} height={260} rx={44} fill="#CDB9FF" stroke="#7C5CE6" strokeWidth={5} />
      <rect x={130} y={1140} width={680} height={180} rx={40} fill="#D9CAFF" stroke="#7C5CE6" strokeWidth={4} />
      <rect x={160} y={1320} width={26} height={90} rx={10} fill="#8E6026" />
      <rect x={750} y={1320} width={26} height={90} rx={10} fill="#8E6026" />
      <rect x={190} y={1030} width={120} height={110} rx={28} fill={COR.estrela} stroke="#D99A12" strokeWidth={4} transform="rotate(-8 250 1085)" />
    </Recorte>
  </BaseCenario>
);

// Quarto: cama com colcha pastel, abajur, janela com céu/estrelas, prateleira e relógio.
export const Quarto: React.FC<{ noite?: boolean; hora?: number; minuto?: number }> = ({ noite = false, hora = 7, minuto = 30 }) => (
  <BaseCenario
    parede={noite ? ['#1C2258', '#2E357A'] : ['#E3DEFF', '#F3F8FF']}
    chao={noite ? '#252B66' : '#E2DFF5'}
    linhaChao="#CEC9EC"
    azulejo={false}
  >
    <Recorte>
      <RelogioParede cx={520} cy={340} hora={hora} minuto={minuto} />
      <rect x={660} y={320} width={330} height={380} rx={26} fill="#FFFFFF" stroke="#C9D6EE" strokeWidth={4} />
      <rect x={682} y={342} width={286} height={336} rx={14} fill={noite ? '#0B0F2E' : '#B9DAFF'} />
      <circle cx={890} cy={420} r={42} fill={COR.estrelaAcesa} />
      <rect x={90} y={480} width={340} height={24} rx={10} fill="#FFFFFF" stroke="#C9D6EE" strokeWidth={4} />
      <circle cx={180} cy={444} r={34} fill="#FF8A5C" stroke="#B8522E" strokeWidth={4} />
      <rect x={260} y={410} width={70} height={70} rx={14} fill="#7FDCA8" stroke="#2E9E66" strokeWidth={4} />
      <rect x={70} y={960} width={80} height={440} rx={28} fill="#FFFFFF" stroke="#C9D6EE" strokeWidth={5} />
      <rect x={110} y={1120} width={680} height={260} rx={36} fill="#86B6FF" stroke="#3F7FE6" strokeWidth={5} />
      <rect x={140} y={1060} width={210} height={90} rx={36} fill="#FFFFFF" stroke="#C9D6EE" strokeWidth={4} />
      <rect x={110} y={1180} width={680} height={190} rx={32} fill="#B9DAFF" stroke="#3F7FE6" strokeWidth={4} />
      <rect x={830} y={1160} width={170} height={240} rx={20} fill="#FFFFFF" stroke="#C9D6EE" strokeWidth={4} />
      <path d="M 870 1070 L 960 1070 L 980 1140 L 850 1140 Z" fill={COR.estrelaAcesa} stroke="#D99A12" strokeWidth={4} />
      <rect x={906} y={1140} width={18} height={26} fill={COR.sec} />
    </Recorte>
  </BaseCenario>
);

// Porta de casa: porta com maçaneta, relógio de parede sincronizado, cabideiro e tapete.
export const Porta: React.FC<{ hora?: number; minuto?: number }> = ({ hora = 7, minuto = 30 }) => (
  <BaseCenario parede={['#D8EAFF', '#F3F8FF']} chao="#D7E2F4" linhaChao="#C5D3EC" azulejo={false}>
    <Recorte>
      {/* relógio de parede bem visível */}
        <RelogioParede cx={280} cy={480} r={74} hora={hora} minuto={minuto} />
      {/* porta */}
      <rect x={540} y={340} width={420} height={1080} rx={24} fill="#FFFFFF" stroke={linha} strokeWidth={5} />
      <rect x={576} y={376} width={348} height={1040} rx={16} fill="#CFE0F7" stroke={linha} strokeWidth={4} />
      <rect x={620} y={430} width={260} height={360} rx={18} fill="#E7F2FF" stroke={linha} strokeWidth={4} />
      <rect x={620} y={850} width={260} height={460} rx={18} fill="#DCEAFB" stroke={linha} strokeWidth={4} />
      <circle cx={610} cy={920} r={18} fill={COR.estrela} stroke="#A8700E" strokeWidth={4} />
      {/* cabideiro */}
      <rect x={140} y={565} width={280} height={26} rx={12} fill="#FFFFFF" stroke={linha} strokeWidth={4} />
      <circle cx={200} cy={578} r={10} fill={COR.sec} />
      <circle cx={280} cy={578} r={10} fill={COR.sec} />
      <circle cx={360} cy={578} r={10} fill={COR.sec} />
    </Recorte>
  </BaseCenario>
);

// Carro: vista de dentro/lado com janelas mostrando o céu e árvores suaves, bancos arredondados.
export const Carro: React.FC = () => (
  <BaseCenario parede={['#CFE6FF', '#E6F2FF']} chao="#B8C7E0" linhaChao="#9FB2D1" azulejo={false}>
    <Recorte>
      <circle cx={860} cy={380} r={58} fill={COR.estrelaAcesa} />
      <path d="M -60 760 Q 240 660 540 720 T 1140 700 L 1140 940 L -60 940 Z" fill="#BFE8CF" />
      <rect x={50} y={340} width={440} height={440} rx={48} fill="none" stroke="#FFFFFF" strokeWidth={28} />
      <rect x={560} y={340} width={460} height={440} rx={48} fill="none" stroke="#FFFFFF" strokeWidth={28} />
      <rect x={80} y={880} width={380} height={520} rx={64} fill="#8FA6CB" stroke="#566894" strokeWidth={5} />
      <rect x={140} y={760} width={240} height={140} rx={44} fill="#A6BBE0" stroke="#566894" strokeWidth={5} />
      <rect x={580} y={820} width={400} height={580} rx={72} fill="#BFA9FF" stroke="#6A4FD0" strokeWidth={5} />
      <rect x={630} y={880} width={300} height={460} rx={52} fill="#DCD0FF" stroke="#6A4FD0" strokeWidth={4} />
    </Recorte>
  </BaseCenario>
);

// Parque: céu do dia, sol, nuvens de papel, árvores redondas, banco e caminho.
export const Parque: React.FC = () => (
  <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: 'absolute', left: 0, top: 0 }}>
    <defs>
      <linearGradient id="ceuParque" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={COR.ceu[0]} />
        <stop offset=".6" stopColor={COR.ceu[1]} />
        <stop offset="1" stopColor={COR.ceu[2]} />
      </linearGradient>
    </defs>
    <rect width={W} height={H} fill="url(#ceuParque)" />
    <Recorte>
      <circle cx={880} cy={340} r={68} fill={COR.estrelaAcesa} />
      <g fill="#FFFFFF">
        <ellipse cx={240} cy={360} rx={110} ry={38} />
        <ellipse cx={280} cy={334} rx={70} ry={44} />
        <ellipse cx={640} cy={460} rx={95} ry={32} />
      </g>
      <path d="M -80 1200 Q 280 1040 620 1160 T 1180 1120 L 1180 1920 L -80 1920 Z" fill="#C7F0D6" />
      <path d="M -80 1360 Q 420 1260 1160 1380 L 1160 1920 L -80 1920 Z" fill="#A8E4BE" />
      <rect x={150} y={820} width={48} height={360} rx={18} fill="#A06C3E" stroke="#6E4522" strokeWidth={4} />
      <circle cx={174} cy={760} r={140} fill="#7FDCA8" stroke="#2E9E66" strokeWidth={5} />
      <circle cx={110} cy={810} r={95} fill="#46C383" stroke="#2E9E66" strokeWidth={4} />
      <circle cx={240} cy={810} r={95} fill="#46C383" stroke="#2E9E66" strokeWidth={4} />
      <rect x={600} y={1140} width={380} height={36} rx={12} fill="#F5B833" stroke="#A8700E" strokeWidth={4} />
      <rect x={600} y={1192} width={380} height={36} rx={12} fill="#F5B833" stroke="#A8700E" strokeWidth={4} />
      <rect x={580} y={1248} width={420} height={32} rx={12} fill="#FFD36E" stroke="#A8700E" strokeWidth={4} />
      <rect x={640} y={1280} width={24} height={90} rx={8} fill="#566894" />
      <rect x={916} y={1280} width={24} height={90} rx={8} fill="#566894" />
    </Recorte>
  </svg>
);

// Consultório: sala acolhedora com maca/poltrona, quadro de estrelas, relógio e mesa.
export const Consultorio: React.FC<{ hora?: number; minuto?: number }> = ({ hora = 7, minuto = 30 }) => (
  <BaseCenario parede={['#E2EEFF', '#F5F9FF']} chao="#DCE6F5" linhaChao="#C8D6EC">
    <Recorte>
      <RelogioParede cx={640} cy={340} hora={hora} minuto={minuto} />
      <rect x={120} y={340} width={260} height={320} rx={22} fill="#FFFFFF" stroke={linha} strokeWidth={4} />
      <rect x={144} y={364} width={212} height={272} rx={14} fill={COR.terapias.fundo} />
      <circle cx={250} cy={470} r={54} fill={COR.estrelaAcesa} />
      <rect x={520} y={1040} width={460} height={40} rx={14} fill="#FFFFFF" stroke={linha} strokeWidth={4} />
      <rect x={560} y={1080} width={36} height={320} rx={10} fill="#B9CBE6" stroke={linha} strokeWidth={4} />
      <rect x={900} y={1080} width={36} height={320} rx={10} fill="#B9CBE6" stroke={linha} strokeWidth={4} />
      <rect x={80} y={1120} width={380} height={180} rx={36} fill="#D3F5E2" stroke="#46C383" strokeWidth={5} />
      <rect x={100} y={1070} width={130} height={70} rx={28} fill="#FFFFFF" stroke={linha} strokeWidth={4} />
    </Recorte>
  </BaseCenario>
);

// Mercado: prateleiras organizadas com caixas coloridas em tons pastel e plaquinha do corredor.
export const Mercado: React.FC = () => (
  <BaseCenario parede={['#E4F0FF', '#F3F8FF']} chao="#DAE4F4" linhaChao="#C6D4EC">
    <Recorte>
      <rect x={340} y={290} width={400} height={90} rx={24} fill="#FFFFFF" stroke={linha} strokeWidth={4} />
      <circle cx={410} cy={335} r={22} fill={COR.rotina.destaque} />
      <rect x={450} y={322} width={220} height={26} rx={12} fill={COR.sec} opacity={0.35} />
      <rect x={80} y={440} width={920} height={940} rx={28} fill="#FFFFFF" stroke={linha} strokeWidth={5} />
      {[620, 860, 1100, 1320].map((y, i) => (
        <rect key={i} x={100} y={y} width={880} height={26} rx={10} fill="#CFE0F7" stroke={linha} strokeWidth={3} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={`p1-${i}`}>
          <rect x={140 + i * 165} y={500} width={110} height={120} rx={18} fill={i % 2 === 0 ? '#FFEFC2' : '#D3F5E2'} stroke={i % 2 === 0 ? '#F5B833' : '#46C383'} strokeWidth={4} />
          <rect x={140 + i * 165} y={730} width={110} height={130} rx={18} fill={i % 2 === 0 ? '#ECE4FF' : '#FFE3D6'} stroke={i % 2 === 0 ? '#9B7BFF' : '#FF8A5C'} strokeWidth={4} />
          <rect x={140 + i * 165} y={970} width={110} height={130} rx={18} fill={i % 2 === 0 ? '#DCE9FF' : '#FFEFC2'} stroke={i % 2 === 0 ? '#5B9BFF' : '#F5B833'} strokeWidth={4} />
        </g>
      ))}
    </Recorte>
  </BaseCenario>
);
