// FÁBRICA DE VÍDEOS DO PLURAL — monta um vídeo inteiro sem IA.
// Pega o próximo roteiro de agentes/roteiros-prontos/, gera a voz no Azure (com o tempo de cada palavra),
// monta as cenas, renderiza o final.mp4 e deixa tudo pronto para o Revisor.
//
// Uso (dentro de agentes/motor):
//   node scripts/fabricar.mjs                      -> próximo roteiro da fila
//   node scripts/fabricar.mjs --roteiro 03_hora-do-banho.md
//   node scripts/fabricar.mjs --pasta ../videos/2026-11-16_hora-do-banho   -> refaz só a montagem/render (reaproveita a voz)
//   node scripts/fabricar.mjs --fake-voz           -> teste sem Azure (voz em silêncio, tempos estimados)
//   node scripts/fabricar.mjs --sem-render         -> prepara tudo e não renderiza
//   node scripts/fabricar.mjs --lote 4             -> faz 4 vídeos em sequência (escolhe Fofo/Caderno sozinho)
//   node scripts/fabricar.mjs --caderno            -> força o estilo Caderno
//   node scripts/fabricar.mjs --fofo               -> mesmo roteiro da fila, mas no estilo Fofo (desenho 2D único). Limite: 2/dia
//
// A chave do Azure vem das variáveis de ambiente AZURE_SPEECH_KEY e AZURE_SPEECH_REGION
// (o Yuri cadastra com o arquivo CADASTRAR-CHAVE-AZURE.bat; a chave nunca fica em arquivo).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const motor = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const agentes = path.resolve(motor, '..');
const filaDir = path.join(agentes, 'roteiros-prontos');
const usadosDir = path.join(filaDir, 'usados');
const videosDir = path.join(agentes, 'videos');
const canal = path.join(agentes, 'canal', 'para_claude.md');
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i === -1 ? null : args[i + 1] ?? true; };
const FAKE = args.includes('--fake-voz');
const SEM_RENDER = args.includes('--sem-render');
const FOFO_ARG = args.includes('--fofo');
let FOFO = FOFO_ARG; // estilo "Fofo" (desenho 2D único): usa agentes/personagens/fofo2d em vez do Remotion
const fofoDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'personagens', 'fofo2d');

const agoraTxt = () => new Date().toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(',', '');
const avisar = (msg) => {
  try { fs.mkdirSync(path.dirname(canal), { recursive: true }); fs.appendFileSync(canal, `- ${agoraTxt()} · Fábrica · ${msg}\n`); } catch {}
  console.log(msg);
};
const falhar = (msg) => { avisar(`ERRO: ${msg}`); process.exit(1); };

// ---------- 1. Ler o roteiro ----------
const lerRoteiro = (arquivo) => {
  const s = fs.readFileSync(arquivo, 'utf8');
  const campo = (rot) => (s.match(new RegExp(`\\*\\*${rot}:\\*\\*\\s*([^\\n]+)`, 'i')) || [])[1]?.trim() ?? '';
  const cordao = /sim/i.test(campo('Cordão')) || /sim/i.test(campo('Cordao'));
  const tema = (s.match(/^#\s+(.+)$/m) || [])[1]?.trim() ?? path.basename(arquivo);
  const dupla = (campo('Dupla').match(/^([abcd])\b/) || [])[1];
  const etiqueta = campo('Etiqueta do topo');
  const funcaoTxt = campo('Função do app');
  const tela = (funcaoTxt.match(/tela `([a-z-]+)`/) || [])[1] ?? 'rotina';
  const ceuTxt = campo('Céu/horário');
  const noite = /noite/i.test(ceuTxt);
  const mHora = ceuTxt.match(/(\d{1,2}):(\d{2})/);
  const hora = mHora ? Number(mHora[1]) : 9;
  const minuto = mHora ? Number(mHora[2]) : 0;
  const passos = [...s.matchAll(/^###\s*\d+\.[^\n]*\n([^\n#]+)/gm)].map((m) => m[1].trim());
  const cenarios = [...s.matchAll(/^\d+\.\s*Cen[áa]rio `([a-zç]+)`/gim)].map((m) => m[1].replace('consultório', 'consultorio'));
  const telaJson = (s.match(/## Tela do app \(JSON\)\s*```json\s*([\s\S]*?)```/) || [])[1];
  const textoTela = telaJson ? JSON.parse(telaJson) : {};
  // desenhos que aparecem em cada passo (motor novo): ## Animação (JSON)
  const animJson = (s.match(/## Anima[çc][ãa]o \(JSON\)\s*```json\s*([\s\S]*?)```/) || [])[1];
  const animacao = animJson ? JSON.parse(animJson) : null;
  // telas com o nome da criança: duplas b e d são meninas, usam a versão com "Nina" (a e c são meninos, "João")
  const MENINAS = ['b', 'd'];
  const duplaLetra = (campo('Dupla').match(/^([abcd])\b/) || [])[1];
  if (MENINAS.includes(duplaLetra)) {
    const fem = (v) => (typeof v === 'string' ? v.replace(/telas\/(escada|evolucao|familia)\.png$/, 'telas/$1-menina.png') : v);
    textoTela.print = fem(textoTela.print);
    textoTela.printCartao = fem(textoTela.printCartao);
    if (Array.isArray(textoTela.prints)) textoTela.prints = textoTela.prints.map(fem);
  }
  const legenda = ((s.split('## legenda.txt')[1] || '').split(/\n## /)[0] || '').trim();
  const fatos = ((s.split('## fatos.json (base científica)')[1] || '').split(/\n## /)[0] || '').trim();
  const cenasMd = ((s.split(/## Cenas[^\n]*\n/)[1] || '').split(/\n## /)[0] || '').trim();
  const soMae = /crian[çc]a aparece dormindo\/fora de cena/i.test(s);
  // pedido do Yuri (15/11): antes da chamada, lembrar que o app tem muito mais. O nome vem do MARCA (via marca.json).
  try {
    const m = JSON.parse(fs.readFileSync(path.join(motor, 'src', 'marca.json'), 'utf8'));
    // pedido do Yuri (18/11): final mais curto. A voz termina em "Essas e mais funções, só no Pluraly." e o vídeo acaba.
    // A chamada "Entre na lista de espera, link na bio." sai da NARRAÇÃO (continua na legenda do post e no cartão da tela).
    const extra = `Essas e mais funções, só no ${m.nome}.`;
    if (passos[5] && !passos[5].includes('mais funções') && !/siga o perfil/i.test(passos[5])) {
      if (m.cta && passos[5].includes(m.cta)) passos[5] = passos[5].replace(m.cta, extra).replace(/\s+/g, ' ').trim();
      else passos[5] = `${passos[5].replace(/\s+$/, '')} ${extra}`;
      passos[5] = passos[5].replace('Essa e muitas outras funções, só no', 'Essas e mais funções, só no');
    }
  } catch {}
  if (!dupla || !etiqueta || passos.length !== 6) falhar(`roteiro ${path.basename(arquivo)} incompleto (dupla, etiqueta ou 6 passos)`);
  return { arquivo, texto: s, tema, dupla, etiqueta, tela, noite, hora, minuto, passos, cenarios, textoTela, legenda, fatos, cenasMd, soMae, cordao, animacao };
};

const proximoRoteiro = () => {
  const lista = fs.readdirSync(filaDir).filter((f) => /^\d+_.+\.md$/.test(f)).sort((x, y) => parseInt(x, 10) - parseInt(y, 10));
  for (const f of lista) {
    const s = fs.readFileSync(path.join(filaDir, f), 'utf8');
    if (!s.startsWith('# PULAR')) return path.join(filaDir, f);
  }
  return null;
};

const slug = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const hojeISO = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });

// ---------- 2. Voz (Azure) ----------
const PAUSA = [0.2, 0.2, 0.35, 0.2, 0.25, 0]; // pausa depois de cada passo (o silêncio do começo e do fim de cada trecho é cortado)
const tokens = (t) => t.split(/\s+/).filter(Boolean);
const norm = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

const alinhar = (texto, eventos, duracao) => {
  const tk = tokens(texto);
  const out = [];
  let j = 0;
  for (const t of tk) {
    const alvo = norm(t);
    if (!alvo) { if (out.length) out[out.length - 1].texto += ' ' + t; continue; }
    let acc = '';
    let ini = null;
    let fim = null;
    while (j < eventos.length && acc.length < alvo.length) {
      const e = eventos[j++];
      const n = norm(e.texto);
      if (!n) continue;
      if (ini === null) ini = e.inicio;
      fim = e.fim;
      acc += n;
    }
    out.push({ texto: t, inicio: ini, fim });
  }
  // completa buracos (se o Azure juntou ou separou palavras)
  const n = out.length;
  out.forEach((w, i) => {
    if (w.inicio === null || w.fim === null) {
      w.inicio = +((duracao * i) / n).toFixed(3);
      w.fim = +((duracao * (i + 1)) / n).toFixed(3);
    }
  });
  return out;
};

const CICLO_VOZES = [
  { voz: 'pt-BR-FranciscaNeural', estilo: 'calm', rate: '-7%' },
  { voz: 'pt-BR-Thalita:DragonHDLatestNeural', estilo: null, rate: '-7%' },
  { voz: 'pt-BR-Francisca:DragonLatestNeural', estilo: null, rate: '-7%' },
];

const escolherVozDoDia = () => {
  const agora = new Date();
  const hojeUtc = Date.UTC(agora.getFullYear(), agora.getMonth(), agora.getDate());
  const baseUtc = Date.UTC(2026, 11, 11); // 11/12/2026 = base (FranciscaNeural calm)
  const dias = Math.floor((hojeUtc - baseUtc) / 86400000);
  const idx = ((dias % CICLO_VOZES.length) + CICLO_VOZES.length) % CICLO_VOZES.length;
  return CICLO_VOZES[idx];
};

const sintetizarSsml = async (sdk, cfg, texto, perfil) => {
  const synth = new sdk.SpeechSynthesizer(cfg, null);
  const eventos = [];
  synth.wordBoundary = (_s, e) => {
    if (e.boundaryType !== undefined && sdk.SpeechSynthesisBoundaryType && e.boundaryType !== sdk.SpeechSynthesisBoundaryType.Word) return;
    eventos.push({ texto: e.text, inicio: e.audioOffset / 1e7, fim: (e.audioOffset + e.duration) / 1e7 });
  };
  const esc = texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inner = perfil.estilo
    ? `<mstts:express-as style="${perfil.estilo}"><prosody rate="${perfil.rate}">${esc}</prosody></mstts:express-as>`
    : `<prosody rate="${perfil.rate}">${esc}</prosody>`;
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="pt-BR"><voice name="${perfil.voz}">${inner}</voice></speak>`;
  const res = await new Promise((ok, no) => synth.speakSsmlAsync(ssml, ok, no));
  synth.close();
  return { res, eventos };
};

const vozEdge = async (texto, wavPath, perfil = { voz: 'pt-BR-FranciscaNeural', estilo: null, rate: '-7%' }) => {
  // Voz grátis na nuvem: edge-tts (Francisca Neural, sem chave). Para sincronizar a legenda, cada oração é sintetizada
  // separada, a duração real do áudio de cada uma é medida, e as palavras são distribuídas só dentro da oração (curta).
  const tmp = wavPath.replace(/\.wav$/, '');
  const py = process.env.PYTHON || 'python3';
  const voz = perfil.voz.split(':')[0].replace('Thalita', 'Francisca');
  const partes = texto.replace(/\s+/g, ' ').trim().split(/(?<=[.!?;:…,])\s+/).filter((p) => /[\p{L}\p{N}]/u.test(p));
  const eventos = [];
  const arquivos = [];
  let t = 0;
  const durOf = (f) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
  try {
    partes.forEach((p, i) => {
      const mp3 = `${tmp}_p${i}.mp3`, w = `${tmp}_p${i}.wav`;
      execFileSync(py, ['-m', 'edge_tts', '--voice', voz, `--rate=${perfil.rate}`, '--text', p, '--write-media', mp3], { stdio: 'inherit' });
      // tira o silêncio do começo e do fim: sobra só a fala
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mp3, '-af', 'silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.02,areverse', '-ar', '24000', '-ac', '1', '-c:a', 'pcm_s16le', w]);
      const d = durOf(w);
      const pausa = /[.!?…]$/.test(p) ? 0.30 : /[;:]$/.test(p) ? 0.22 : 0.14; // pausa natural depois da oração
      const tk = tokens(p);
      const pesos = tk.map((x) => norm(x).length + 1.2);
      const soma = pesos.reduce((a, b) => a + b, 0);
      let acc = t;
      tk.forEach((x, k) => { const dd = (d * pesos[k]) / soma; eventos.push({ texto: x, inicio: acc, fim: acc + dd * 0.94 }); acc += dd; });
      arquivos.push({ w, d, pausa: i === partes.length - 1 ? 0.25 : pausa });
      t += d + (i === partes.length - 1 ? 0.25 : pausa);
    });
  } catch (e) { falhar(`edge-tts não gerou a voz: ${e?.message || e}`); }
  const ins = arquivos.flatMap((a) => ['-i', a.w]);
  const filtros = arquivos.map((a, i) => `[${i}]apad=pad_dur=${a.pausa}[a${i}]`).join(';');
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...ins, '-filter_complex', `${filtros};${arquivos.map((_, i) => `[a${i}]`).join('')}concat=n=${arquivos.length}:v=0:a=1[o]`, '-map', '[o]', '-ar', '24000', '-ac', '1', '-c:a', 'pcm_s16le', wavPath]);
  const duracao = durOf(wavPath);
  if (!eventos.length) { const v = vozFake(texto, wavPath + '.tmp'); return { ...v, perfilUsado: perfil }; }
  return { eventos, duracao, perfilUsado: perfil };
};

const vozAzure = async (texto, wavPath, perfil = escolherVozDoDia()) => {
  if (process.env.VOZ_PROVEDOR === 'edge' || !process.env.AZURE_SPEECH_KEY) return vozEdge(texto, wavPath, perfil.voz?.includes('Dragon') ? { voz: 'pt-BR-FranciscaNeural', estilo: null, rate: perfil.rate } : perfil);
  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION || 'eastus';
  if (!key) falhar('falta a chave do Azure. Rode CADASTRAR-CHAVE-AZURE.bat uma vez e abra um novo terminal.');
  let sdk;
  try { sdk = (await import('microsoft-cognitiveservices-speech-sdk')).default; } catch { falhar('falta instalar o pacote de voz. Rode INSTALAR-FABRICA.bat uma vez.'); }
  const cfg = sdk.SpeechConfig.fromSubscription(key, region);
  cfg.speechSynthesisOutputFormat = sdk.SpeechSynthesisOutputFormat.Riff24Khz16BitMonoPcm;
  let usado = perfil;
  let { res, eventos } = await sintetizarSsml(sdk, cfg, texto, usado);
  if (res.reason !== sdk.ResultReason.SynthesizingAudioCompleted && usado.voz !== CICLO_VOZES[0].voz) {
    console.warn(`[voz] Falha em ${usado.voz} (${res.errorDetails || res.reason}); voltando para ${CICLO_VOZES[0].voz}.`);
    usado = CICLO_VOZES[0];
    ({ res, eventos } = await sintetizarSsml(sdk, cfg, texto, usado));
  }
  if (res.reason !== sdk.ResultReason.SynthesizingAudioCompleted) falhar(`Azure não gerou a voz: ${res.errorDetails || res.reason}`);
  fs.writeFileSync(wavPath, Buffer.from(res.audioData));
  return { eventos, duracao: res.audioDuration / 1e7, perfilUsado: usado };
};

const vozFake = (texto, wavPath) => {
  const dur = +(tokens(texto).length * 0.42 + 0.3).toFixed(2);
  try { execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', String(dur), '-c:a', 'pcm_s16le', wavPath]); } catch {}
  const tk = tokens(texto);
  const eventos = tk.map((t, i) => ({ texto: t.replace(/[.,!?:;]/g, ''), inicio: 0.15 + (i * (dur - 0.3)) / tk.length, fim: 0.15 + ((i + 0.85) * (dur - 0.3)) / tk.length }));
  return { eventos, duracao: dur };
};

const gerarVoz = async (r, pasta) => {
  const audioDir = path.join(pasta, 'audio');
  fs.mkdirSync(audioDir, { recursive: true });
  const cenas = [];
  let perfil = escolherVozDoDia();
  let t = 0;
  for (let i = 0; i < 6; i++) {
    const wav = path.join(audioDir, `cena_${String(i + 1).padStart(2, '0')}.wav`);
    const rVoz = FAKE ? vozFake(r.passos[i], wav) : await vozAzure(r.passos[i], wav, perfil);
    const { eventos, duracao } = rVoz;
    if (rVoz.perfilUsado) perfil = rVoz.perfilUsado;
    const alinhadas = alinhar(r.passos[i], eventos, duracao);
    // corta o silêncio do começo e do fim do trecho (o Azure deixa ~0,3 s de cada lado)
    const corteIni = Math.max(0, Math.min(...alinhadas.map((w) => w.inicio)) - 0.06);
    const corteFim = Math.min(duracao, Math.max(...alinhadas.map((w) => w.fim)) + 0.12);
    const dur = corteFim - corteIni;
    const palavras = alinhadas.map((w) => ({ texto: w.texto, inicio: +(w.inicio - corteIni + t).toFixed(3), fim: +(w.fim - corteIni + t).toFixed(3) }));
    const fim = +(t + dur + PAUSA[i]).toFixed(3);
    cenas.push({ cena: i + 1, numero: i + 1, arquivo: `audio/${path.basename(wav)}`, inicio: +t.toFixed(3), fim, corte: [+corteIni.toFixed(3), +corteFim.toFixed(3)], duracao_audio: +dur.toFixed(3), pausa_depois: PAUSA[i], texto: r.passos[i], palavras });
    t = fim;
  }
  return juntarNarracao(pasta, cenas, t, perfil);
};

const juntarNarracao = (pasta, cenas, t, perfil = escolherVozDoDia()) => {
  const audioDir = path.join(pasta, 'audio');
  // junta tudo em narracao.wav com as pausas
  const lista = [];
  const filtros = [];
  cenas.forEach((c, i) => {
    lista.push('-i', path.join(pasta, c.arquivo));
    filtros.push(`[${i}]atrim=start=${c.corte[0]}:end=${c.corte[1]},asetpts=PTS-STARTPTS,apad=pad_dur=${c.pausa_depois}[a${i}]`);
  });
  const concat = `${filtros.join(';')};${cenas.map((_, i) => `[a${i}]`).join('')}concat=n=${cenas.length}:v=0:a=1[out]`;
  try {
    execFileSync('ffmpeg', ['-v', 'error', '-y', ...lista, '-filter_complex', concat, '-map', '[out]', '-ar', '48000', path.join(audioDir, 'narracao.wav')]);
  } catch (e) { falhar('o ffmpeg não conseguiu juntar a narração (o ffmpeg está instalado?)'); }
  const tempos = { voz: perfil.voz, estilo: perfil.estilo || 'padrao', rate: perfil.rate, duracao_narracao: t, total_palavras: cenas.reduce((a, c) => a + c.palavras.length, 0), cenas };
  fs.writeFileSync(path.join(audioDir, 'tempos.json'), JSON.stringify(tempos, null, 2));
  return tempos;
};

// Troca do nome da marca num vídeo pronto: refaz só a voz da cena 6 e junta de novo (a narração das cenas 1 a 5 fica igual).
const remarcar = async (r, pasta) => {
  const audioDir = path.join(pasta, 'audio');
  const antigo = JSON.parse(fs.readFileSync(path.join(audioDir, 'tempos.json'), 'utf8'));
  const cenas = antigo.cenas.slice(0, 5);
  const t = antigo.cenas[5].inicio;
  const wav = path.join(audioDir, 'cena_06.wav');
  if (fs.existsSync(wav) && !fs.existsSync(path.join(audioDir, 'cena_06_nome_antigo.wav'))) fs.copyFileSync(wav, path.join(audioDir, 'cena_06_nome_antigo.wav'));
  const rVoz = FAKE ? vozFake(r.passos[5], wav) : await vozAzure(r.passos[5], wav);
  const { eventos, duracao } = rVoz;
  const alinhadas = alinhar(r.passos[5], eventos, duracao);
  const corteIni = Math.max(0, Math.min(...alinhadas.map((w) => w.inicio)) - 0.06);
  const corteFim = Math.min(duracao, Math.max(...alinhadas.map((w) => w.fim)) + 0.12);
  const dur = corteFim - corteIni;
  const palavras = alinhadas.map((w) => ({ texto: w.texto, inicio: +(w.inicio - corteIni + t).toFixed(3), fim: +(w.fim - corteIni + t).toFixed(3) }));
  const fim = +(t + dur + PAUSA[5]).toFixed(3);
  cenas.push({ cena: 6, numero: 6, arquivo: 'audio/cena_06.wav', inicio: +t.toFixed(3), fim, corte: [+corteIni.toFixed(3), +corteFim.toFixed(3)], duracao_audio: +dur.toFixed(3), pausa_depois: PAUSA[5], texto: r.passos[5], palavras });
  return juntarNarracao(pasta, cenas, fim, rVoz.perfilUsado || escolherVozDoDia());
};

// ---------- 3. Cenas ----------
// No cartão final a tela fica parada: usa o print escolhido (ou o do meio da sequência).
const textoCartao = (t) => {
  const c = { ...t };
  if (c.prints?.length && !c.print) c.print = c.printCartao || c.prints[Math.floor(c.prints.length / 2)];
  delete c.prints;
  return c;
};
const montarProps = (r, tempos) => {
  const marca = JSON.parse(fs.readFileSync(path.join(motor, 'src', 'marca.json'), 'utf8'));
  const tc = tempos.cenas;
  const palavras = tc.flatMap((c) => c.palavras);
  const cen = (i) => r.cenarios[i] || r.cenarios[r.cenarios.length - 1] || 'sala';
  const horaCena = (i) => {
    const m = r.hora * 60 + r.minuto + [0, 2, 5, 6, 20][i];
    return [Math.floor(m / 60) % 24, m % 60];
  };
  const dupla = (moodMae, moodCri, comCelular, extra = {}) => {
    const lista = [
      { tipo: 'mae', x: comCelular ? 165 : (r.soMae ? 540 : 350), y: comCelular ? 1500 : 1490, escala: comCelular ? 1.1 : 1.22, estados: moodMae, ...(extra.mae || {}) },
    ];
    if (!r.soMae) lista.push({ tipo: 'crianca', x: comCelular ? 445 : 740, y: comCelular ? 1500 : 1490, escala: comCelular ? 1.1 : 1.22, flip: comCelular, cordao: r.cordao, estados: moodCri, ...(extra.cri || {}) });
    return lista;
  };
  const st = (mood, pose, em = 0) => ({ em, mood, pose });
  const camLeve = (d) => [{ em: 0, zoom: 1, fx: 540, fy: 960 }, { em: d, zoom: 1.05, fx: 520, fy: 940 }];
  const camRosto = (d) => [{ em: 0, zoom: 1.02, fx: r.soMae ? 540 : 350, fy: 650, dy: 10 }, { em: d, zoom: 1.16, fx: r.soMae ? 540 : 350, fy: 650, dy: 45 }];
  const camAbre = (d) => [{ em: 0, zoom: 1.08, fx: 540, fy: 900 }, { em: d, zoom: 1, fx: 540, fy: 960 }];
  const cenas = [];
  const base = (i) => {
    const [hora, minuto] = horaCena(Math.min(i, 4));
    return { numero: i + 1, inicio: tc[i].inicio, fim: tc[i].fim, cenario: cen(Math.min(i, 4)), hora, minuto, legendaY: 1305, noite: r.noite };
  };
  const d = (i) => tc[i].fim - tc[i].inicio;
  const poseCri1 = /barulho|ouvidos|grita|tapa/i.test(r.passos[0]) ? 'ouvidos' : 'parada';
  cenas.push({ ...base(0), camera: camLeve(d(0)), personagens: dupla([st('aflita', 'parada')], [st('aflita', poseCri1)], false, { mae: { entrada: 0 }, cri: { entrada: 0.12 } }) });
  cenas.push({ ...base(1), camera: camRosto(d(1)), personagens: dupla([st('cansada', 'cansada')], [st('aflita', 'parada')], false) });
  cenas.push({ ...base(2), camera: camAbre(d(2)), personagens: dupla([st('calma', 'parada')], [st('calma', 'parada')], false) });
  const [hC, mC] = horaCena(3);
  cenas.push({
    ...base(3),
    camera: camLeve(d(3)),
    personagens: dupla([st('calma', 'celular')], [st('calma', 'aponta')], true),
    celular: { tela: r.tela, texto: { ...r.textoTela, durS: d(3) }, em: 0.15, x: 700, y: 780, largura: 330, rotacao: 3, etapaAtual: r.textoTela.etapaAtual ?? 3, hora: hC, minuto: mC },
  });
  cenas.push({ ...base(4), camera: camLeve(d(4)), personagens: dupla([st('aliviada', 'parada'), st('feliz', 'parada', +(d(4) * 0.45).toFixed(2))], [st('feliz', 'pulo'), st('feliz', 'parada', +(d(4) * 0.45).toFixed(2))], false) });
  const ultimaPalavra = Math.max(...palavras.map((p) => p.fim));
  const duracao = +(Math.max(tc[5].fim, ultimaPalavra) + 0.8).toFixed(2);
  const [hF, mF] = horaCena(4);
  cenas.push({ numero: 6, inicio: tc[5].inicio, fim: duracao, cenario: 'cartao', hora: hF, minuto: mF, personagens: [], legendaY: 1305, noite: r.noite, telaCartao: r.tela, textoCartao: textoCartao(r.textoTela), celularLayout: 'centro' });
  return { etiqueta: r.etiqueta, dupla: r.dupla, cenas, palavras, audio: 'audio/narracao.wav', duracao, marca: { nome: marca.nome, cta: marca.cta }, funcao: r.tela };
};

// ---------- 4. Render e revisão ----------
const renderizar = (pasta, propsPath) => {
  const cli = path.join(motor, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
  const out = path.join(pasta, 'final.mp4');
  execFileSync(process.execPath, [cli, 'render', 'Video', out, `--props=${propsPath}`, '--codec=h264', `--gl=${process.env.REMOTION_GL || 'angle'}`, `--concurrency=${process.env.REMOTION_CONC || 8}`], { cwd: motor, stdio: 'inherit' });
  // mosaico de 8 quadros para o Revisor (1 imagem leve em vez do vídeo inteiro)
  try {
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', out, '-vf', 'fps=1/5,scale=270:-1,tile=4x2', '-frames:v', '1', path.join(pasta, 'revisao.jpg')]);
  } catch {}
  return out;
};

// ---------- Fofo (estilo desenho 2D único) ----------
const fabricarFofo = async (r, tempos, pasta) => {
  const tc = tempos.cenas;
  const palavras = tc.flatMap((c) => c.palavras);
  const ultima = Math.max(...palavras.map((p) => p.fim));
  const duracao = +(Math.max(tc[5].fim, ultima) + 1.4).toFixed(2);
  // cenários com nome composto (ex.: "sala de espera", "portão da escola"): lê direto do texto
  const nomes = [...r.texto.matchAll(/^\d+\.\s*Cen[áa]rio `([^`]+)`/gim)].map((m) => m[1].trim());
  const cenarios = nomes.length ? nomes : ['sala'];
  const prints = r.textoTela.prints?.length ? r.textoTela.prints : [r.textoTela.print || 'telas/rotina.png'];
  const [primeira, ...resto] = r.etiqueta.trim().split(/\s+/);
  const props = {
    dupla: r.dupla, etiqueta: [primeira, ' ' + resto.join(' ')], cenarios,
    telaPrints: prints, telaCartao: r.textoTela.printCartao || r.textoTela.print || prints[Math.floor(prints.length / 2)],
    cenas: tc.map((c) => ({ inicio: c.inicio, fim: c.fim })),
    palavras: palavras.map((p) => ({ texto: p.texto, inicio: p.inicio, fim: p.fim })),
    duracao, audio: path.join(pasta, 'audio', 'narracao.wav'), cordao: r.cordao, noite: r.noite, animacao: r.animacao,
  };
  const propsPath = path.join(pasta, 'props_fofo.json');
  fs.writeFileSync(propsPath, JSON.stringify(props, null, 2));
  if (SEM_RENDER) { avisar(`${path.basename(pasta)} (Fofo) preparado sem render (${duracao}s)`); return; }
  // 22/12: a história é desenhada pelo motor da Lumi (fabrica/lumi/historia.py). Se falhar, usa o desenho antigo.
  let novo = false;
  try { execFileSync('python3', [path.join(agentes, '..', 'lumi', 'historia.py'), propsPath, pasta], { stdio: 'inherit' }); novo = fs.existsSync(path.join(pasta, 'final.mp4')); } catch (e) { console.log('motor novo falhou:', e?.message); }
  if (!novo) {
    execFileSync(process.execPath, [path.join(fofoDir, 'render_fofo.js'), pasta], {
      cwd: fofoDir, stdio: 'inherit',
      env: { ...process.env, FOFO_PROPS: propsPath, MOTOR_PUBLIC: path.join(motor, 'public') },
    });
  }
  fs.writeFileSync(path.join(pasta, 'status.md'), `vídeo FOFO renderizado pela fábrica em ${agoraTxt()}, ${duracao}s. Aguardando revisão: Revisor olha revisao.jpg (e o final.mp4 se precisar).\nNÃO publicar antes de "vídeo final aprovado pelo revisor".\n`);
  avisar(`pronto ${path.basename(pasta)} (Fofo, ${duracao}s) — aguardando revisão (revisao.jpg)`);
};

// ---------- principal ----------
// --fundo: roda a fábrica num processo separado (não morre quando o agente encerra o comando).
// O andamento fica em agentes/canal/fabrica.log e os avisos em canal/para_claude.md.
if (args.includes('--fundo')) {
  const { spawn } = await import('node:child_process');
  const logPath = path.join(agentes, 'canal', 'fabrica.log');
  fs.mkdirSync(path.dirname(logPath), { recursive: true });
  const log = fs.openSync(logPath, 'a');
  const filho = spawn(process.execPath, [fileURLToPath(import.meta.url), ...args.filter((a) => a !== '--fundo')], {
    cwd: motor, detached: true, stdio: ['ignore', log, log], windowsHide: true, env: process.env,
  });
  filho.unref();
  console.log(`Fábrica rodando em segundo plano (processo ${filho.pid}). Andamento: canal/fabrica.log. Aviso de pronto: canal/para_claude.md.`);
  process.exit(0);
}

const main = async () => {
  FOFO = FOFO_ARG;
  if (!process.env.NUVEM) { try { execFileSync(process.execPath, [path.join(motor, 'scripts', 'sincronizar.mjs')], { stdio: 'ignore' }); } catch {} }
  let pasta;
  let r;
  let tempos;
  if (opt('--pasta')) {
    pasta = path.resolve(process.cwd(), opt('--pasta'));
    r = lerRoteiro(path.join(pasta, 'roteiro-pronto.md'));
    tempos = JSON.parse(fs.readFileSync(path.join(pasta, 'audio', 'tempos.json'), 'utf8'));
    if (args.includes('--remarcar')) {
      const mc = JSON.parse(fs.readFileSync(path.join(motor, 'src', 'marca.json'), 'utf8'));
      tempos = await remarcar(r, pasta);
      const leg = path.join(pasta, 'legenda.txt');
      if (fs.existsSync(leg)) fs.writeFileSync(leg, fs.readFileSync(leg, 'utf8').replace(/\bPlural\b/g, mc.nome));
      avisar(`${path.basename(pasta)}: final refeito com o nome ${mc.nome}, renderizando`);
    }
  } else {
    // pausa geral (ex.: troca do nome da marca): se existir agentes/PAUSADO.md, não faz vídeo novo. Para voltar, o Claude apaga/renomeia o arquivo. --forcar ignora.
    const pausaArq = path.join(motor, '..', 'PAUSADO.md');
    const pausado = fs.existsSync(pausaArq) && /^#\s*pausad/i.test(fs.readFileSync(pausaArq, 'utf8').trim());
    if (pausado && !args.includes('--forcar')) { avisar(`fábrica pausada (${fs.readFileSync(pausaArq, 'utf8').split('\n')[0].replace(/^#\s*/, '')}). Nada a fazer.`); return; }
    // ESCOLHA AUTOMÁTICA DO ESTILO (03/12): sem --fofo/--caderno/--roteiro, alterna sozinho para dar 2 Fofo + 2 Caderno por dia.
    // Assim a rotina que já chama `fabricar.mjs` sem argumentos passa a produzir Fofo sem mudar nada no agendamento.
    if (!FOFO && !args.includes('--caderno') && !opt('--roteiro') && fs.existsSync(videosDir)) {
      const hojeDirs = fs.readdirSync(videosDir).filter((n) => n.startsWith(hojeISO() + '_') && fs.existsSync(path.join(videosDir, n, 'roteiro-pronto.md')));
      const nFofo = hojeDirs.filter((n) => n.includes('_fofo_')).length;
      const nCad = hojeDirs.length - nFofo;
      if (nFofo < 2 && nFofo <= nCad) FOFO = true;
    }
    // limite do dia POR ESTILO (03/12): Caderno até 4/dia, Fofo até 2/dia (meta: 2 Caderno + 2 Fofo). --forcar ignora o limite.
    const MAX_POR_DIA = FOFO ? 2 : 4;
    const feitosHoje = fs.existsSync(videosDir) ? fs.readdirSync(videosDir).filter((n) => n.startsWith(hojeISO() + '_') && (FOFO ? n.includes('_fofo_') : !n.includes('_fofo_')) && fs.existsSync(path.join(videosDir, n, 'roteiro-pronto.md'))).length : 0;
    if (!args.includes('--forcar') && !opt('--roteiro') && feitosHoje >= MAX_POR_DIA) {
      avisar(`limite do dia (${FOFO ? 'Fofo' : 'Caderno'}): já saíram ${feitosHoje} hoje (máximo ${MAX_POR_DIA}). Nada a fazer até amanhã.`);
      return;
    }
    const arq = opt('--roteiro') ? path.join(filaDir, opt('--roteiro')) : proximoRoteiro();
    if (!arq) { avisar('faltam roteiros: a fila está vazia, chamar o Claude'); return; }
    r = lerRoteiro(arq);
    const nome = `${hojeISO()}_${FOFO ? 'fofo_' : ''}${slug(r.tema)}`;
    pasta = path.join(videosDir, nome);
    if (fs.existsSync(path.join(pasta, 'final.mp4'))) pasta = path.join(videosDir, `${nome}-${Date.now() % 10000}`);
    fs.mkdirSync(pasta, { recursive: true });
    fs.copyFileSync(arq, path.join(pasta, 'roteiro-pronto.md'));
    fs.writeFileSync(path.join(pasta, 'roteiro.md'), `# ${r.tema}\n\n${r.texto.split('## Cenas')[0].split('\n').slice(1).join('\n').trim()}\n`);
    fs.writeFileSync(path.join(pasta, 'cenas.md'), r.cenasMd + '\n');
    fs.writeFileSync(path.join(pasta, 'fatos.md'), r.fatos + '\n');
    { let nomeMarca = 'Plural'; try { nomeMarca = JSON.parse(fs.readFileSync(path.join(motor, 'src', 'marca.json'), 'utf8')).nome; } catch {}
      fs.writeFileSync(path.join(pasta, 'legenda.txt'), r.legenda.replace(/\bPlural\b/g, nomeMarca) + '\n'); }
    fs.writeFileSync(path.join(pasta, 'status.md'), `fábrica: montando (${agoraTxt()})\n`);
    avisar(`começou ${path.basename(pasta)}`);
    tempos = await gerarVoz(r, pasta);
    // tira o roteiro da fila
    fs.mkdirSync(usadosDir, { recursive: true });
    fs.renameSync(arq, path.join(usadosDir, path.basename(arq)));
    const restam = fs.readdirSync(filaDir).filter((f) => /^\d+_.+\.md$/.test(f) && !fs.readFileSync(path.join(filaDir, f), 'utf8').startsWith('# PULAR')).length;
    if (restam <= 3) avisar(`fila baixa: restam ${restam} roteiros. Claude, escrever o próximo lote.`);
  }
  if (FOFO) { await fabricarFofo(r, tempos, pasta); return; }
  const props = montarProps(r, tempos);
  const propsPath = path.join(pasta, 'props.json');
  fs.writeFileSync(propsPath, JSON.stringify(props, null, 2));
  fs.mkdirSync(path.join(motor, 'public', 'audio'), { recursive: true });
  fs.copyFileSync(path.join(pasta, 'audio', 'narracao.wav'), path.join(motor, 'public', 'audio', 'narracao.wav'));
  fs.writeFileSync(path.join(motor, 'src', 'video-atual.json'), JSON.stringify(props, null, 2));
  if (SEM_RENDER) { avisar(`${path.basename(pasta)} preparado sem render (${props.duracao}s)`); return; }
  renderizar(pasta, propsPath);
  fs.writeFileSync(path.join(pasta, 'status.md'), `vídeo renderizado pela fábrica em ${agoraTxt()}, ${props.duracao}s. Aguardando revisão: Revisor olha revisao.jpg (e o final.mp4 se precisar).\nNÃO publicar antes de "vídeo final aprovado pelo revisor".\n`);
  avisar(`pronto ${path.basename(pasta)} (${props.duracao}s) — aguardando revisão (revisao.jpg)`);
  if (opt('--saida')) {
    const destino = path.join(agentes, '..', 'videos-prontos', 'para-postar');
    const backup = path.join(agentes, '..', 'videos-prontos', 'backup', 'nome-antigo');
    fs.mkdirSync(backup, { recursive: true });
    for (const ext of ['mp4', 'txt']) {
      const alvo = path.join(destino, `${opt('--saida')}.${ext}`);
      if (fs.existsSync(alvo) && !fs.existsSync(path.join(backup, path.basename(alvo)))) fs.copyFileSync(alvo, path.join(backup, path.basename(alvo)));
    }
    fs.copyFileSync(path.join(pasta, 'final.mp4'), path.join(destino, `${opt('--saida')}.mp4`));
    fs.copyFileSync(path.join(pasta, 'legenda.txt'), path.join(destino, `${opt('--saida')}.txt`));
    avisar(`${opt('--saida')} atualizado em videos-prontos/para-postar (antigo guardado em backup/nome-antigo)`);
    if (args.includes('--encadear')) {
      const { spawn } = await import('node:child_process');
      const prox = spawn(process.execPath, [path.join(motor, 'scripts', 'remarcar-todos.mjs')], { cwd: motor, detached: true, stdio: 'ignore', windowsHide: true, env: process.env });
      prox.unref();
    }
  }
};

const LOTE = Number(opt('--lote')) || 1;
(async () => {
  for (let i = 0; i < LOTE; i++) {
    try { await main(); } catch (e) { falhar(e?.message || String(e)); }
  }
})();
