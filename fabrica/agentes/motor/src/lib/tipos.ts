export type Dupla = 'a' | 'b' | 'c' | 'd';
export type Mood = 'calma' | 'cansada' | 'feliz' | 'aflita' | 'aliviada';

// Um estado do boneco a partir de `em` segundos (relativo ao início da cena).
export type Estado = { em: number; mood: Mood; pose: string };

export type PersonagemCena = {
  tipo: 'mae' | 'crianca';
  x: number; // posição dos pés no quadro 1080x1920
  y: number;
  escala: number;
  flip?: boolean;
  fones?: boolean;
  cordao?: boolean;
  estados: Estado[];
  entrada?: number; // segundos: pulinho ao entrar
  fase?: number; // defasagem da respiração
};

// Câmera: zoom em torno do ponto (fx, fy); dx/dy deslizam.
export type CameraKey = { em: number; zoom: number; fx: number; fy: number; dx?: number; dy?: number };

// Textos da tela do celular, vindos do roteiro (fábrica). Tudo opcional: sem texto, usa o padrão.
export type TextoTela = {
  titulo?: string;
  subtitulo?: string;
  etapas?: { hora: string; nome: string; icone?: string }[];
  etapaAtual?: number;
  agora?: string;
  depois?: string;
  rotulo?: string;
  tempo?: string;
  itens?: { texto: string; feito?: boolean; selo?: string }[];
  destaque?: string;
  botao?: string;
  print?: string; // tela real do app (arquivo em public/telas/), no lugar do desenho
  prints?: string[]; // várias telas reais que se sucedem durante a cena (ex.: a princesa andando)
  durS?: number; // duração da cena em segundos (a fábrica preenche) para distribuir os prints
};

export type CelularCena = {
  tela: string; // rotina | modo-crianca | timer | rotina-noite | emocoes | gatilhos | escada | lugares | comunidade | conquistas | familia
  texto?: TextoTela;
  em: number; // segundos: quando o celular aparece
  x: number; // centro
  y: number;
  largura: number;
  rotacao?: number;
  etapaAtual?: number;
  hora?: number; // para o relógio da tela bater com o da cena
  minuto?: number;
};

export type Cena = {
  numero: number;
  inicio: number; // segundos no vídeo
  fim: number;
  cenario: string; // cozinha | sala | quarto | porta | carro | parque | consultorio | mercado | cartao
  hora?: number;
  minuto?: number;
  personagens: PersonagemCena[];
  camera?: CameraKey[];
  celular?: CelularCena;
  legendaY?: number;
  noite?: boolean; // céu de noite (temas de dormir)
  telaCartao?: string; // tela do celular no cartão final
  textoCartao?: TextoTela; // textos da tela no cartão final
  celularLayout?: 'padrao' | 'centro'; // layout do celular no cartão final (opção por vídeo)
};

export type Palavra = { texto: string; inicio: number; fim: number };

export type VideoProps = {
  etiqueta: string;
  dupla: Dupla;
  cenas: Cena[];
  palavras: Palavra[];
  audio?: string | null; // caminho dentro de public/
  duracao: number; // segundos
  marca: { nome: string; cta: string };
  funcao: string;
};
