const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function getDuration(file) {
  const out = execSync(`ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${file}"`, { encoding: 'utf8' });
  return parseFloat(out.trim());
}

function auditarA1(slug, pasta) {
  const propsPath = path.join(pasta, 'props.json');
  const temposPath = path.join(pasta, 'audio', 'tempos.json');
  const wavPath = path.join(pasta, 'audio', 'narracao.wav');
  const mp4Path = path.join(pasta, 'final.mp4');

  const props = JSON.parse(fs.readFileSync(propsPath, 'utf8'));
  const tempos = JSON.parse(fs.readFileSync(temposPath, 'utf8'));
  const wavDur = getDuration(wavPath);
  const mp4Dur = getDuration(mp4Path);

  // 1. Checar consistência props.palavras vs tempos.cenas.palavras
  let diffMaxPropsTempos = 0;
  let wordIdx = 0;
  let totalWords = 0;
  tempos.cenas.forEach(c => {
    c.palavras.forEach(w => {
      totalWords++;
      const pw = props.palavras[wordIdx++];
      if (pw) {
        const dIni = Math.abs(pw.inicio - w.inicio);
        const dFim = Math.abs(pw.fim - w.fim);
        if (dIni > diffMaxPropsTempos) diffMaxPropsTempos = dIni;
        if (dFim > diffMaxPropsTempos) diffMaxPropsTempos = dFim;
      }
    });
  });

  // 2. Checar se a narração cabe perfeitamente nas cenas
  let gapsCenas = [];
  tempos.cenas.forEach(c => {
    const lastWord = c.palavras[c.palavras.length - 1];
    const gapFimCena = +(c.fim - lastWord.fim).toFixed(3);
    gapsCenas.push({
      cena: c.numero,
      durCena: +(c.fim - c.inicio).toFixed(3),
      fimAudio: +lastWord.fim.toFixed(3),
      margemSeguranca: gapFimCena
    });
  });

  // 3. Checar sincronia final do áudio total vs vídeo
  const diferencaAudioVideo = +(mp4Dur - wavDur).toFixed(3);

  return {
    slug,
    totalPalavras: totalWords,
    wavDur: +wavDur.toFixed(3),
    mp4Dur: +mp4Dur.toFixed(3),
    diferencaAudioVideo,
    diffMaxPropsTempos: +diffMaxPropsTempos.toFixed(4),
    gapsCenas,
    status: (diffMaxPropsTempos < 0.005 && diferencaAudioVideo >= 0) ? 'SINCRONIA_PERFEITA' : 'REVISAR'
  };
}

function auditarA2CortarCabelo() {
  const fofoDir = 'C:/Users/lupom/Desktop/PLURAL/agentes/personagens/fofo2d';
  const temposPath = path.join(fofoDir, 'tempos_cabelo.json');
  const linhasPath = path.join(fofoDir, 'linhas_legenda_cabelo.json');
  const wavPath = path.join(fofoDir, 'narracao_cabelo.wav');
  const mp4Path = 'C:/Users/lupom/Desktop/PLURAL/agentes/videos/2026-11-25_cortar-o-cabelo/final.mp4';

  const tempos = JSON.parse(fs.readFileSync(temposPath, 'utf8'));
  const linhas = JSON.parse(fs.readFileSync(linhasPath, 'utf8'));
  const wavDur = getDuration(wavPath);
  const mp4Dur = getDuration(mp4Path);

  // Checar alinhamento de cada bloco de legenda contra as palavras reais do Azure
  let maxDeltaLinhaPalavra = 0;
  linhas.forEach(l => {
    // A primeira palavra da linha (index l.l1[0])
    const idxPrimeira = l.l1[0];
    const idxUltima = (l.l2 && l.l2.length > 0) ? l.l2[l.l2.length - 1] : l.l1[l.l1.length - 1];
    const wIni = tempos.palavras[idxPrimeira];
    const wFim = tempos.palavras[idxUltima];
    if (wIni && wFim) {
      const dIni = Math.abs(l.ini - wIni.inicio);
      const dFim = Math.abs(l.fim - wFim.fim);
      if (dIni > maxDeltaLinhaPalavra) maxDeltaLinhaPalavra = dIni;
      if (dFim > maxDeltaLinhaPalavra) maxDeltaLinhaPalavra = dFim;
    }
  });

  return {
    slug: '31_novo2d_cortar-o-cabelo',
    totalPalavras: tempos.palavras.length,
    totalLinhasLegenda: linhas.length,
    wavDur: +wavDur.toFixed(3),
    mp4Dur: +mp4Dur.toFixed(3),
    diferencaAudioVideo: +(mp4Dur - wavDur).toFixed(3),
    maxDeltaLinhaVsAzureWords: +maxDeltaLinhaPalavra.toFixed(4),
    status: (maxDeltaLinhaPalavra < 0.005) ? 'SINCRONIA_PERFEITA' : 'REVISAR'
  };
}

console.log('AUDITORIA DE SINCRONIA:');
console.log('1. Loja lotada (A1):', JSON.stringify(auditarA1('2026-11-26_a1_loja-lotada', 'C:/Users/lupom/Desktop/PLURAL/agentes/videos/2026-11-25_loja-lotada-no-sabado'), null, 2));
console.log('2. Crise depois da escola (A1):', JSON.stringify(auditarA1('2026-11-26_a1_crise-depois-da-escola', 'C:/Users/lupom/Desktop/PLURAL/agentes/videos/2026-11-25_a-crise-depois-da-escola'), null, 2));
console.log('3. Sair do parquinho (A1):', JSON.stringify(auditarA1('2026-11-27_a1_sair-do-parquinho', 'C:/Users/lupom/Desktop/PLURAL/agentes/videos/2026-11-25_sair-do-parquinho'), null, 2));
console.log('4. Cortar o cabelo (A2 / novo2d):', JSON.stringify(auditarA2CortarCabelo(), null, 2));