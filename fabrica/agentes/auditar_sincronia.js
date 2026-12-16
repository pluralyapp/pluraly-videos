const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function getWavDuration(wavPath) {
  try {
    const out = execSync(`ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${wavPath}"`, { encoding: 'utf8' });
    return parseFloat(out.trim());
  } catch (e) {
    return null;
  }
}

function auditarRemotion(nome, pasta) {
  const propsPath = path.join(pasta, 'props.json');
  const temposPath = path.join(pasta, 'audio', 'tempos.json');
  const wavPath = path.join(pasta, 'audio', 'narracao.wav');
  const mp4Path = path.join(pasta, 'final.mp4');

  if (!fs.existsSync(propsPath)) return { nome, erro: 'props.json não encontrado' };
  const props = JSON.parse(fs.readFileSync(propsPath, 'utf8'));
  const tempos = fs.existsSync(temposPath) ? JSON.parse(fs.readFileSync(temposPath, 'utf8')) : null;
  const wavDur = fs.existsSync(wavPath) ? getWavDuration(wavPath) : null;
  const mp4Dur = fs.existsSync(mp4Path) ? getWavDuration(mp4Path) : null;

  // Analisar palavras em props
  const palavrasProps = props.palavras || [];
  let desvioMaxWord = 0;
  let somaDesvio = 0;
  let countWords = 0;

  if (tempos && tempos.cenas) {
    let allTemposWords = [];
    tempos.cenas.forEach(c => {
      if (c.palavras) {
        c.palavras.forEach(w => {
          allTemposWords.push({
            texto: w.texto,
            inicio: c.inicio + w.inicio,
            fim: c.inicio + w.fim
          });
        });
      }
    });

    countWords = Math.min(palavrasProps.length, allTemposWords.length);
    for (let i = 0; i < countWords; i++) {
      const p = palavrasProps[i];
      const t = allTemposWords[i];
      const diffIni = Math.abs(p.inicio - t.inicio);
      const diffFim = Math.abs(p.fim - t.fim);
      const maxDiff = Math.max(diffIni, diffFim);
      if (maxDiff > desvioMaxWord) desvioMaxWord = maxDiff;
      somaDesvio += maxDiff;
    }
  }

  // Verificar gaps entre cenas e falas
  let gaps = [];
  if (props.cenas) {
    props.cenas.forEach(c => {
      if (c.palavras && c.palavras.length > 0) {
        const lastWord = c.palavras[c.palavras.length - 1];
        const gap = +(c.fim - lastWord.fim).toFixed(3);
        gaps.push({ cena: c.numero, gapFim: gap });
      }
    });
  }

  return {
    nome,
    mp4Dur,
    wavDur,
    propsDur: props.duracao,
    totalPalavras: palavrasProps.length,
    desvioMaxWordPropsVsTempos: +desvioMaxWord.toFixed(4),
    desvioMedioWord: countWords > 0 ? +(somaDesvio / countWords).toFixed(4) : 0,
    gapsCenas: gaps
  };
}

function auditarNovo2d() {
  const fofoDir = 'C:/Users/lupom/Desktop/PLURAL/agentes/personagens/fofo2d';
  const temposPath = path.join(fofoDir, 'tempos_cabelo.json');
  const linhasPath = path.join(fofoDir, 'linhas_legenda_cabelo.json');
  const wavPath = path.join(fofoDir, 'narracao_cabelo.wav');
  const mp4Path = 'C:/Users/lupom/Desktop/PLURAL/agentes/videos/2026-11-25_cortar-o-cabelo/final.mp4';

  const tempos = JSON.parse(fs.readFileSync(temposPath, 'utf8'));
  const linhas = JSON.parse(fs.readFileSync(linhasPath, 'utf8'));
  const wavDur = getWavDuration(wavPath);
  const mp4Dur = getWavDuration(mp4Path);

  // Analisar alinhamento das linhas com as palavras
  let linGaps = [];
  linhas.forEach(l => {
    // verifica se as palavras de l.palavras estão dentro do intervalo [l.t0, l.t1]
    const pPrimeira = tempos.find(w => w.palavra.replace(/[.,!?;:]/g, '').toLowerCase() === l.palavras[0].replace(/[.,!?;:]/g, '').toLowerCase() && Math.abs(w.t0 - l.t0) < 0.5);
    const pUltima = tempos.find(w => w.palavra.replace(/[.,!?;:]/g, '').toLowerCase() === l.palavras[l.palavras.length - 1].replace(/[.,!?;:]/g, '').toLowerCase() && Math.abs(w.t1 - l.t1) < 0.8);
    linGaps.push({
      texto: l.linha,
      t0: l.t0,
      t1: l.t1,
      dur: +(l.t1 - l.t0).toFixed(2),
      matchInicio: pPrimeira ? +(pPrimeira.t0 - l.t0).toFixed(3) : 's/match',
      matchFim: pUltima ? +(l.t1 - pUltima.t1).toFixed(3) : 's/match'
    });
  });

  return {
    nome: '31_novo2d_cortar-o-cabelo',
    mp4Dur,
    wavDur,
    totalLinhas: linhas.length,
    totalPalavrasTempos: tempos.length,
    linhasDetalhes: linGaps.slice(0, 5) // primeiras 5 como amostra
  };
}

console.log('--- AUDITORIA DE VÍDEOS CADERNO (A1) ---');
const vCuidar = auditarRemotion('30_caderno_cuidar-de-quem-cuida (V1 ATUAL)', 'C:/Users/lupom/Desktop/PLURAL/agentes/videos/2026-11-24_cuidar-de-quem-cuida');
console.log(JSON.stringify(vCuidar, null, 2));

const vLoja = auditarRemotion('2026-11-26_a1_loja-lotada', 'C:/Users/lupom/Desktop/PLURAL/agentes/videos/2026-11-25_loja-lotada-no-sabado');
console.log(JSON.stringify(vLoja, null, 2));

const vCrise = auditarRemotion('2026-11-26_a1_crise-depois-da-escola', 'C:/Users/lupom/Desktop/PLURAL/agentes/videos/2026-11-25_a-crise-depois-da-escola');
console.log(JSON.stringify(vCrise, null, 2));

const vParquinho = auditarRemotion('2026-11-27_a1_sair-do-parquinho', 'C:/Users/lupom/Desktop/PLURAL/agentes/videos/2026-11-25_sair-do-parquinho');
console.log(JSON.stringify(vParquinho, null, 2));

console.log('--- AUDITORIA DE VÍDEO NOVO2D (A2 - 31 CORTAR O CABELO) ---');
const vNovo2d = auditarNovo2d();
console.log(JSON.stringify(vNovo2d, null, 2));