// Lê cenas.md, audio/tempos.json e audio/narracao.wav de uma pasta de vídeo
// (ex.: ../videos/2026-11-14_hora-de-sair-de-casa/) e gera src/video-atual.json + copia o áudio
// para public/audio/narracao.wav, pronto para renderizar cenas ou final.mp4.
// Uso: node scripts/preparar.mjs ../videos/AAAA-MM-DD_tema
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import './sincronizar.mjs';

const motor = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = process.argv[2];
if (!arg) {
  console.log('Uso: node scripts/preparar.mjs <caminho-da-pasta-do-video>');
  process.exit(0);
}
const pastaVideo = path.resolve(process.cwd(), arg);
const marca = JSON.parse(fs.readFileSync(path.join(motor, 'src', 'marca.json'), 'utf8'));

// Lê roteiro.md (se existir) para extrair etiqueta e dupla
let etiqueta = 'AUTISMO E A HORA DE SAIR';
let dupla = 'b';
let funcao = 'rotina';
let cordao = false;
const roteiroPath = path.join(pastaVideo, 'roteiro.md');
if (fs.existsSync(roteiroPath)) {
  const rot = fs.readFileSync(roteiroPath, 'utf8');
  const mEt = rot.match(/etiqueta[^:\n]*:\s*\**\s*["“]?([^\n"”*]+)["”]?/i) || rot.match(/(AUTISMO[^\n"*]+)/i);
  if (mEt) etiqueta = mEt[1].trim();
  const mDup = rot.match(/dupla\s*\**\s*[:=-]?\s*\**([abcd])\b/i);
  if (mDup) dupla = mDup[1].toLowerCase();
  const mCor = rot.match(/cord[ãa]o\s*\**\s*[:=-]?\s*\**\s*sim/i);
  if (mCor) cordao = true;
}

// Lê audio/tempos.json
let palavras = [];
let cenasTempos = null;
const temposPath = path.join(pastaVideo, 'audio', 'tempos.json');
if (fs.existsSync(temposPath)) {
  const raw = JSON.parse(fs.readFileSync(temposPath, 'utf8'));
  if (Array.isArray(raw)) {
    palavras = raw;
  } else {
    if (Array.isArray(raw.cenas)) cenasTempos = raw.cenas;
    const lista = raw.palavras || raw.words || ( Array.isArray(raw.cenas) ? raw.cenas.flatMap((c) => c.palavras || c.words || []) : [] );
    palavras = lista;
  }
  palavras = palavras.map((w) => ({
    texto: String(w.texto ?? w.word ?? w.text ?? ''),
    inicio: Number(w.inicio ?? w.start ?? 0),
    fim: Number(w.fim ?? w.end ?? 0),
  }));
}

// Copia audio/narracao.wav se existir
let audio = null;
const wavPath = path.join(pastaVideo, 'audio', 'narracao.wav');
if (fs.existsSync(wavPath)) {
  const destAudio = path.join(motor, 'public', 'audio');
  fs.mkdirSync(destAudio, { recursive: true });
  fs.copyFileSync(wavPath, path.join(destAudio, 'narracao.wav'));
  audio = 'audio/narracao.wav';
}

// Lê cenas.md (ou cenas.json se já detalhado em JSON)
const cenasJsonPath = path.join(pastaVideo, 'cenas.json');
const cenasMdPath = path.join(pastaVideo, 'cenas.md');
let cenas = [];
if (fs.existsSync(cenasJsonPath)) {
  cenas = JSON.parse(fs.readFileSync(cenasJsonPath, 'utf8'));
} else if (fs.existsSync(cenasMdPath)) {
  const md = fs.readFileSync(cenasMdPath, 'utf8');
  const mDup = md.match(/dupla\s*[:=-]?\s*\b([abcd])\b/i);
  if (mDup) dupla = mDup[1].toLowerCase();
  let tCursor = 0;
  const linhas = md.split(/\r?\n/).filter((l) => /^\s*(\d+[\.\)]\s*|\|?\s*\d+\s*\|)/.test(l) && !/dura[çc][ãa]o/i.test(l));
  linhas.forEach((linha, idx) => {
    const num = idx + 1;
    const ct = cenasTempos && cenasTempos.find((c) => Number(c.cena ?? c.numero) === num);
    const mDur = linha.match(/(\d+(?:[.,]\d+)?)\s*s\b/i);
    const dur = ct && ct.fim !== undefined && ct.inicio !== undefined ? Number(ct.fim) - Number(ct.inicio) : mDur ? parseFloat(mDur[1].replace(',', '.')) : 5;
    const inicio = ct && ct.inicio !== undefined ? Number(ct.inicio) : tCursor;
    const fim = ct && ct.fim !== undefined ? Number(ct.fim) : +(inicio + dur).toFixed(2);
    tCursor = fim;

    const cenarioMatch = linha.match(/cen[áa]rio\s*:\s*(porta de casa|cozinha|sala|quarto|porta|carro|parque|consult[óo]rio|mercado|cart[ãa]o)/i);
    const cenario = cenarioMatch
      ? cenarioMatch[1].toLowerCase().replace('consultório', 'consultorio').replace('cartão', 'cartao')
      : idx === linhas.length - 1
        ? 'cartao'
        : 'cozinha';

    const mHora = linha.match(/(\d{1,2}):(\d{2})/);
    const hora = mHora ? Number(mHora[1]) : 7;
    const minuto = mHora ? Number(mHora[2]) : cenario === 'porta de casa' ? 30 : 0;

    // Extrai trecho da mãe e da criança separadamente
    const partesQuem = linha.split(/e\s+crian[çc]a/i);
    const txtMae = partesQuem[0] || linha;
    const txtCri = partesQuem[1] || linha;

    const moodsMae = [...txtMae.matchAll(/mood:\s*(calma|cansada|feliz|aflita|aliviada)/gi)].map((m) => m[1].toLowerCase());
    const posesMae = [...txtMae.matchAll(/pose:\s*(parada|cansada|mochila|celular)/gi)].map((m) => m[1].toLowerCase());
    const moodsCri = [...txtCri.matchAll(/mood:\s*(calma|cansada|feliz|aflita|aliviada)/gi)].map((m) => m[1].toLowerCase());
    const posesCri = [...txtCri.matchAll(/pose:\s*(parada|ouvidos|pulo|aponta)/gi)].map((m) => m[1].toLowerCase());

    const mMae1 = moodsMae[0] || 'calma';
    const pMae1 = posesMae[0] || (mMae1 === 'cansada' ? 'cansada' : 'parada');
    const estadosMae = [{ em: 0, mood: mMae1, pose: pMae1 }];
    if (moodsMae[1] || posesMae[1]) {
      estadosMae.push({ em: +(dur * 0.48).toFixed(2), mood: moodsMae[1] || mMae1, pose: posesMae[1] || pMae1 });
    }

    const mCri1 = moodsCri[0] || 'calma';
    const pCri1 = posesCri[0] || 'parada';
    const estadosCri = [{ em: 0, mood: mCri1, pose: pCri1 }];
    if (moodsCri[1] || posesCri[1]) {
      estadosCri.push({ em: +(dur * 0.48).toFixed(2), mood: moodsCri[1] || mCri1, pose: posesCri[1] || pCri1 });
    }

    const flipCri = /flip:\s*true/i.test(txtCri);
    const temCelular = pMae1 === 'celular' && cenario !== 'cartao';
    const zoomMae = /zoom suave no rosto da m[ãa]e|o que ela sente/i.test(linha);
    const telaCelular = (linha.match(/tela:\s*(timer|rotina-noite|modo-crianca|rotina|emocoes|gatilhos|escada|lugares|comunidade|conquistas)/i)?.[1]?.toLowerCase() ||
      linha.match(/tela do app:\s*celular desenhado no visual Espa[çc]o mostrando a tela do\s*([a-z-]+)/i)?.[1]?.toLowerCase() ||
      'modo-crianca');
    const cenaNoite = /noite:\s*true/i.test(linha);
    const rotuloMatch = linha.match(/rotulo:\s*([^|]+)/i)?.[1]?.trim();
    const textoTela = rotuloMatch ? { rotulo: rotuloMatch, tempo: '05:00' } : undefined;

    cenas.push({
      numero: num,
      inicio,
      fim,
      cenario,
      hora,
      minuto,
      camera: zoomMae
        ? [
            { em: 0, zoom: 1.02, fx: 350, fy: 650, dy: 10 }, { em: dur, zoom: 1.16, fx: 350, fy: 650, dy: 45 },
          ]
        : [
            { em: 0, zoom: 1, fx: 540, fy: 960 },
            { em: dur, zoom: 1.05, fx: 520, fy: 940 },
          ],
      personagens:
        cenario === 'cartao'
          ? []
          : [
              {
                tipo: 'mae',
                x: temCelular ? 165 : 350,
                y: temCelular ? 1500 : 1490,
                escala: temCelular ? 1.10 : 1.22,
                entrada: idx === 0 ? 0 : undefined,
                estados: estadosMae,
              },
              {
                tipo: 'crianca',
                x: temCelular ? 445 : 740,
                y: temCelular ? 1500 : 1490,
                escala: temCelular ? 1.10 : 1.22,
                flip: flipCri || temCelular,
                cordao,
                entrada: idx === 0 ? 0.12 : undefined,
                estados: estadosCri,
              },
            ],
      celular: temCelular
        ? {
            tela: telaCelular,
            texto: textoTela,
            em: 0.15,
            x: 700, // borda direita do celular fica dentro dos 930 px da zona segura
            y: 780,
            largura: 330,
            rotacao: 3,
            etapaAtual: (telaCelular === 'rotina-noite' || cenaNoite) ? 1 : 3,
            hora,
            minuto,
          }
        : undefined,
      legendaY: 1305,
      noite: /noite:\s*true/i.test(linha),
      telaCartao: (linha.match(/tela do app:\s*celular desenhado no visual Espa[çc]o mostrando a tela do\s*([a-z-]+)/i)?.[1] ||
        linha.match(/tela:\s*(timer|rotina-noite|modo-crianca|rotina)/i)?.[1]?.toLowerCase()),
      textoCartao: textoTela,
      celularLayout: /layoutCartao:\s*centro/i.test(linha) ? 'centro' : 'padrao',
    });
    // Cartão final: herda o tema noite do contexto da cena quando não declarado explicitamente
    // (afeta só o piloto da vez; P1/P2 são dia e não disparam este fallback).
    if (idx === linhas.length - 1 && cenas[cenas.length - 1].cenario === 'cartao') {
      const cartao = cenas[cenas.length - 1];
      if (!cartao.noite && (/noite/i.test(linha) || cenas.some((c) => c.noite))) cartao.noite = true;
      if (!cartao.telaCartao && /rotina-noite/i.test(linha)) cartao.telaCartao = 'rotina-noite';
    }
  });
}

// Garante cartão final parado pelo menos 2.5 segundos depois da última palavra
const ultimaPalavraFim = palavras.length ? Math.max(...palavras.map((p) => p.fim)) : 0;
const duracaoCenas = cenas.length ? Math.max(...cenas.map((c) => c.fim)) : 3;
const duracao = Math.max(duracaoCenas, +(ultimaPalavraFim + 1.4).toFixed(2));
if (cenas.length && cenas[cenas.length - 1].cenario === 'cartao') {
  cenas[cenas.length - 1].fim = duracao;
}

const props = { etiqueta, dupla, cenas, palavras, audio, duracao, marca: { nome: marca.nome, cta: marca.cta }, funcao };
const outPath = path.join(motor, 'src', 'video-atual.json');
fs.writeFileSync(outPath, JSON.stringify(props, null, 2));
console.log(`Props salvas em ${outPath} (duração: ${duracao}s, cenas: ${cenas.length})`);
