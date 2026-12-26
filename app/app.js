{
/* ===================== Outils ===================== */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const S = {
  get(k, d) { try { const v = localStorage.getItem('dicta.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('dicta.' + k, JSON.stringify(v)); } catch (e) {} }
};
const dayStr = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const plural = (n, w, p) => `${n} ${n > 1 ? (p || w + 's') : w}`;
const bare = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const wait = ms => new Promise(r => setTimeout(r, ms));

const CFG0 = { name: '', classe: '', rate: 0.85, twice: true, read: true, theme: 'auto', onboarded: false, wspeed: 'moyenne', kb: true, kbLayout: 'azerty', exam: false, rep: 'complete' };
let cfg = { ...CFG0, ...S.get('cfg', {}) };
const saveCfg = () => S.set('cfg', cfg);
function applyTheme() {
  const r = document.documentElement;
  if (cfg.theme === 'auto') delete r.dataset.theme; else r.dataset.theme = cfg.theme;
}
applyTheme();

/* ===================== Icônes ===================== */
const I = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
const IC = {
  play: I('<path d="M7 5v14l12-7z" fill="currentColor"/>'),
  pause: I('<path d="M8 5v14M16 5v14" stroke-width="3.2"/>'),
  replay: I('<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/>'),
  prev: I('<path d="M15 18l-6-6 6-6"/>'),
  next: I('<path d="M9 18l6-6-6-6"/>'),
  close: I('<path d="M6 6l12 12M18 6L6 18"/>'),
  gear: I('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  flame: I('<path d="M12 22c4 0 7-2.8 7-7 0-3-1.6-5.4-3.5-7.3-.4 1.7-1.3 2.9-2.5 3.5C13 7.6 11.4 4.6 9 2c0 3.4-4 6.5-4 12 0 4.6 3 8 7 8z"/>'),
  speaker: I('<path d="M4 9h3l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6"/>'),
  book: I('<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>'),
  pen: I('<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>'),
  check: I('<path d="M5 12l5 5L20 7"/>'),
  plus: I('<path d="M12 5v14M5 12h14"/>'),
  trash: I('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
  slow: I('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>'),
  chev: I('<path d="M9 18l6-6-6-6"/>', ' class="chev"'),
  ear: I('<path d="M6 9a6 6 0 1 1 12 0c0 4-4 5-4 9a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 1 1 4 0"/>')
};
const LOGO = `<svg viewBox="0 0 34 34" aria-hidden="true"><rect x="3" y="3" width="28" height="28" rx="6" fill="#fff"/><path d="M10 3v28" stroke="#e03a3e" stroke-width="2"/><path d="M13.5 12h13M13.5 18h13M13.5 24h8" stroke="#1b3a8c" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const RING = `<svg viewBox="0 0 132 112" aria-hidden="true"><path d="M74 9C34 5 7 27 8 56s30 49 63 47 55-21 53-50S99 7 56 13" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`;
const grade = (n, of = 20, sm = '') => `<div class="grade ${sm}" role="img" aria-label="${n} sur ${of}">${RING}<b>${String(n).replace('.', ',')}<small>/${of}</small></b></div>`;
const appreciation = n => n >= 18 ? 'Excellent !' : n >= 16 ? 'Très bien !' : n >= 14 ? 'Bien' : n >= 12 ? 'Assez bien' : n >= 10 ? 'Passable' : 'À retravailler';

/* ===================== Voix ===================== */
const CAP = window.Capacitor;
const nativeTTS = CAP && CAP.isNativePlatform && CAP.isNativePlatform() && CAP.Plugins && CAP.Plugins.TextToSpeech;
if (CAP && CAP.Plugins && CAP.Plugins.StatusBar) {
  CAP.Plugins.StatusBar.setBackgroundColor({ color: '#1b3a8c' }).catch(() => {});
  CAP.Plugins.StatusBar.setStyle({ style: 'DARK' }).catch(() => {});
}
/* Statistiques anonymes (GoatCounter) : seulement dans l'appli installée (APK Android, ou appli web
   ajoutée à l'écran d'accueil), jamais de nom ni de note.
   « installation » au tout premier lancement, « actif » une fois par jour d'utilisation.
   Sur l'appli web, les noms sont suffixés : -iphone ou -web. */
const STATS = 'https://dicta-ci.goatcounter.com/count';
function stat(nom) {
  try { new Image().src = STATS + '?' + new URLSearchParams({ p: nom, t: nom, e: 'true', rnd: Math.random().toString(36).slice(2) }); } catch (e) {}
}
(function () {
  const natif = CAP && CAP.isNativePlatform && CAP.isNativePlatform();
  const ecranAccueil = window.navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  if (!natif && !ecranAccueil) return;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const suffixe = natif ? '' : ios ? '-iphone' : '-web';
  try {
    const jour = new Date().toISOString().slice(0, 10);
    if (!localStorage.getItem('dicta.installe')) { stat('installation' + suffixe); localStorage.setItem('dicta.installe', jour); }
    if (localStorage.getItem('dicta.vu') !== jour) { stat('actif' + suffixe); localStorage.setItem('dicta.vu', jour); }
  } catch (e) {}
})();
let webVoice = null, speakId = 0, hasFrench = true, runTok = 0;
const keep = [];
function pickVoice() {
  if (!window.speechSynthesis) return;
  const vs = speechSynthesis.getVoices();
  webVoice = vs.find(v => /^fr[-_]FR/i.test(v.lang) && /google|amélie|thomas|audrey|denise|henri/i.test(v.name))
    || vs.find(v => /^fr[-_]FR/i.test(v.lang)) || vs.find(v => /^fr/i.test(v.lang)) || null;
  if (vs.length) hasFrench = !!webVoice;
}
if (!nativeTTS && window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
if (nativeTTS) nativeTTS.getSupportedLanguages().then(r => { if (r && r.languages) hasFrench = r.languages.some(l => /^fr/i.test(l)); }).catch(() => {});
function sayOne(text, rate) {
  if (nativeTTS) return nativeTTS.speak({ text, lang: 'fr-FR', rate, pitch: 1, volume: 1, category: 'playback' }).catch(() => {});
  if (!window.speechSynthesis) return Promise.resolve();
  return new Promise(res => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'fr-FR'; if (webVoice) u.voice = webVoice; u.rate = rate;
    // Sécurité : certains navigateurs ne signalent jamais la fin de la lecture.
    const h = setTimeout(res, 2500 + text.length * 95 / rate);
    u.onend = u.onerror = () => { clearTimeout(h); res(); };
    keep.push(u); if (keep.length > 20) keep.shift();
    speechSynthesis.speak(u);
  });
}
let onSpeak = () => {};
// Fichiers audio (voix générée ou enregistrée) : lus à la place de la synthèse quand ils existent.
let curAudio = null;
// Les voix enregistrées sont à vitesse normale : on applique le réglage « Vitesse » (0,85 par défaut = vitesse d'origine), hauteur conservée.
const fileRate = r => Math.max(0.6, Math.min(1.3, (r || cfg.rate) / 0.85));
// Voix des dictées du jour : gardées dans le cache du téléphone au téléchargement, lues sans connexion.
async function fileSrc(url) {
  if (/^https?:/.test(url) && window.caches) { try { const r = await caches.match(url); if (r) return URL.createObjectURL(await r.blob()); } catch (e) {} }
  return url;
}
async function playFile(url, rate = 1) {
  const src = await fileSrc(url);
  return new Promise(res => {
    const a = new Audio(src); curAudio = a; a.preservesPitch = true; a.playbackRate = rate;
    const fin = () => { if (src !== url) URL.revokeObjectURL(src); res(); };
    a.onended = a.onerror = fin;
    a.play().catch(fin);
  });
}
// Attente qui s'arrête dès qu'une autre lecture commence.
async function waitTok(ms, tok) { const end = Date.now() + ms; while (Date.now() < end) { if (tok !== runTok) return false; await wait(Math.min(100, end - Date.now())); } return tok === runTok; }
async function waitFor(ms, id) { const end = Date.now() + ms; while (Date.now() < end) { if (id !== speakId) return false; await wait(Math.min(100, end - Date.now())); } return id === speakId; }
function stopVoice() {
  speakId++; onSpeak(false);
  if (curAudio) { try { curAudio.pause(); } catch (e) {} curAudio = null; }
  if (nativeTTS) nativeTTS.stop().catch(() => {});
  else if (window.speechSynthesis) speechSynthesis.cancel();
}
async function speak(parts, rate, gap = 250) {
  stopVoice(); const id = speakId; onSpeak(true); await wait(60);
  for (const p of parts) {
    if (id !== speakId) return false;
    if (typeof p === 'number') { await waitFor(p, id); continue; }
    if (p && p.a) await playFile(p.a, p.r || fileRate(rate));
    else if (p && p.t) await sayOne(p.t, p.r || rate);
    else await sayOne(p, rate);
    if (id !== speakId) return false;
    await wait(gap);
  }
  if (id === speakId) onSpeak(false);
  return id === speakId;
}
const PONCT = { ',': 'virgule', '.': 'point', ';': 'point-virgule', ':': 'deux-points', '?': "point d'interrogation", '!': "point d'exclamation", '«': 'ouvrez les guillemets', '»': 'fermez les guillemets' };
function segParts(seg, isLast) {
  const toks = seg.match(/[«»,.;:!?]|[^«»,.;:!?]+/g) || [];
  return toks.map((t, i) => PONCT[t] ? (t === '.' && isLast && i === toks.length - 1 ? 'point final' : PONCT[t]) : t.trim()).filter(Boolean);
}

/* ===================== Progrès ===================== */
const getBest = () => S.get('best', {});
const getRules = () => S.get('rules', {});
function getVocab() {
  let v = S.get('vocab', null);
  if (!v) { v = VOCAB_DEPART.map(x => ({ ...x, ok: 0, ko: 0 })); S.set('vocab', v); }
  return v;
}
const saveVocab = v => S.set('vocab', v);
function getDay() { const d = S.get('day', {}); return d.date === dayStr() ? d : { date: dayStr(), dictee: false, regle: false, mots: 0 }; }
function mark(kind) {
  const d = getDay();
  if (kind === 'mots') d.mots++; else d[kind] = true;
  S.set('day', d);
  const days = S.get('days', []); if (!days.includes(d.date)) { days.push(d.date); S.set('days', days.slice(-400)); }
}
function streak() {
  const days = new Set(S.get('days', [])); let n = 0; const d = new Date();
  if (!days.has(dayStr(d))) d.setDate(d.getDate() - 1);
  while (days.has(dayStr(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
const mastered = r => { const s = getRules()[r.id]; return s && s.ok === s.n; };

/* ===================== Navigation ===================== */
let lastBase = '', lastHash = '', ruleBack = 'regles';
let run = null, result = null, ob = 0, rq = null, tr = null;
const V = $('view');
function route() {
  runTok++; stopVoice(); closeModal(); document.body.classList.remove('withKb');
  let h = location.hash.slice(1) || 'accueil';
  if (!cfg.onboarded && h !== 'bienvenue') { location.replace('#bienvenue'); return; }
  const [base, ...rest] = h.split('-'), arg = rest.join('-');
  const views = { bienvenue: vWelcome, accueil: vHome, dictees: vDictees, dictee: vDictee, resultat: vResult, regles: vRules, regle: vRule, carnet: vCarnet, entrainement: vTrain, reglages: vSettings, mots: vMots, theme: vTheme, jeu: vGame, creer: vCreer };
  const fn = views[base] || vHome;
  if (base === 'regle') { if (['resultat', 'carnet', 'entrainement'].includes(lastBase)) { ruleBack = lastHash; if (lastBase === 'resultat') resultScroll = window.scrollY; } else if (lastBase === 'regles') ruleBack = lastHash; else if (lastBase !== 'regle') ruleBack = 'regles'; }
  lastBase = base; lastHash = h;
  const tab = { accueil: 'accueil', dictees: 'dictees', dictee: 'dictees', resultat: 'dictees', creer: 'dictees', regles: 'regles', regle: 'regles', carnet: 'mots', entrainement: 'mots', mots: 'mots', theme: 'mots', jeu: 'mots' }[base];
  document.body.classList.toggle('focus', ['bienvenue', 'dictee', 'regle', 'entrainement', 'reglages', 'resultat', 'theme', 'jeu', 'creer'].includes(base));
  document.querySelectorAll('#tabs a').forEach(a => { const on = a.dataset.r === tab; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  fn(arg);
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
const go = h => { if (location.hash === '#' + h) route(); else location.hash = h; };

/* Touche retour du téléphone : on revient à l'écran précédent, on ne quitte qu'avec un double appui depuis l'accueil. */
let lastBack = 0;
function onBack() {
  if ($('modal').innerHTML) { closeModal(); return; }
  const base = (location.hash.slice(1) || 'accueil').split('-')[0];
  if (base === 'dictee' && run && run.started && $('runBox') && !$('runBox').hidden) {
    openModal(`<h2>Quitter la dictée ?</h2><p>Ta copie ne sera pas corrigée.</p><div class="row" style="gap:10px;margin-top:14px"><button class="wide" data-act="closeM">Continuer</button><button class="pri wide" data-act="quitRun">Quitter</button></div>`);
    return;
  }
  const close = document.querySelector('.fbar a.iconBtn');
  if (close) { location.hash = close.getAttribute('href').slice(1); return; }
  if (base === 'regles' && location.hash.includes('-')) { go('regles'); return; }
  if (base !== 'accueil' && base !== 'bienvenue') { go('accueil'); return; }
  if (Date.now() - lastBack < 2000) { if (CAP && CAP.Plugins && CAP.Plugins.App) CAP.Plugins.App.exitApp(); return; }
  lastBack = Date.now(); toast('Appuie encore sur retour pour quitter Dicta.');
}
if (CAP && CAP.Plugins && CAP.Plugins.App) CAP.Plugins.App.addListener('backButton', onBack);
const band = (title, sub, extra = '') => `<header class="band"><div class="bandTop"><div class="brand">${LOGO}Dicta</div>
  <a class="iconBtn" href="#reglages" aria-label="Réglages">${IC.gear}</a></div><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}${extra}</header>`;
const fbar = (title, back, right = '') => `<div class="fbar"><a class="iconBtn" href="#${back}" aria-label="Fermer">${IC.close}</a><div class="ttl">${esc(title)}</div>${right}</div>`;

/* ===================== Bienvenue ===================== */
const CLASSES = ['6e', '5e', '4e', '3e', 'Autre'];
function vWelcome() {
  const dots = `<div class="obDots">${[0, 1, 2].map(i => `<i class="${i === ob ? 'on' : ''}"></i>`).join('')}</div>`;
  let body = '';
  if (ob === 0) body = `${dots}<div style="width:88px">${LOGO.replace('viewBox', 'width="88" height="88" viewBox')}</div>
    <h1>Bienvenue sur Dicta</h1><p>Ton entraînement à la dictée et à l'orthographe pour réussir le BEPC et le BAC.</p>
    <ul><li>${IC.speaker}<span><b>Des dictées comme en classe</b><br>Une voix lit le texte, groupe par groupe, avec la ponctuation.</span></li>
    <li>${IC.book}<span><b>110 leçons de français</b><br>Orthographe, grammaire, conjugaison, expliquées simplement, avec des exercices.</span></li>
    <li>${IC.pen}<span><b>Ton carnet de mots</b><br>Tu gardes les mots difficiles et tu t'entraînes à les écrire.</span></li></ul>
    <div class="grow"></div><button class="pri wide" data-act="obNext">Commencer</button>`;
  if (ob === 1) body = `${dots}<h1>Faisons connaissance</h1><p>Pour t'encourager par ton prénom et suivre tes progrès.</p>
    <div class="card"><label class="f" for="obName">Ton prénom</label><input type="text" id="obName" value="${esc(cfg.name)}" autocomplete="given-name" maxlength="30">
    <label class="f">Ta classe</label><div class="seg" id="obClasse">${CLASSES.map(c => `<button type="button" aria-pressed="${cfg.classe === c}" data-act="obClasse" data-v="${c}">${c}</button>`).join('')}</div></div>
    <div class="grow"></div><button class="pri wide" data-act="obNext">Continuer</button>`;
  if (ob === 2) body = `${dots}<h1>Vérifions la voix</h1><p>Monte le volume, puis appuie sur le bouton. Tu dois entendre une phrase en français.</p>
    <div class="card" style="text-align:center"><button class="play" data-act="testVoice" aria-label="Écouter la voix" style="margin:8px auto">${IC.play}</button>
    <p id="obVoice" class="muted">« Bonjour${cfg.name ? ' ' + esc(cfg.name) : ''}, bienvenue sur Dicta. »</p></div>
    <div id="obHelp" class="card" hidden><b>Pas de son ?</b><p class="small">Vérifie le volume. Sinon, va dans <b>Paramètres › Système › Langues › Synthèse vocale</b>, choisis le moteur Google et installe la voix <b>Français (France)</b>.</p></div>
    <div class="grow"></div><div class="stack"><button class="pri wide" data-act="obDone">Je l'entends, c'est parti</button><button class="ghost wide" style="color:#fff" data-act="obNoVoice">Je n'entends rien</button></div>`;
  V.innerHTML = `<section class="ob">${body}</section>`;
}

/* ===================== Accueil ===================== */
function suggestDictee() {
  const b = getBest();
  return DICTEES.find(d => b[d.id] == null) || [...DICTEES].sort((x, y) => b[x.id] - b[y.id])[0];
}
function vHome() {
  const b = getBest(), day = getDay(), st = streak(), voc = getVocab();
  const d = suggestDictee(), r = nextRule() || REGLES[0];
  const scores = Object.values(b), avg = scores.length ? Math.round(scores.reduce((s, x) => s + x, 0) / scores.length * 2) / 2 : null;
  const nm = REGLES.filter(mastered).length, done = (day.dictee ? 1 : 0) + (day.regle ? 1 : 0) + (day.mots >= 5 ? 1 : 0);
  const last = S.get('last', null), ld = last && DICTEES.find(x => x.id === last.id);
  // Nouvelle dictée du jour pas encore téléchargée : proposée en premier.
  const nouv = (() => { const n = getJourListe()[0]; if (!n || getJour()[n.id] || n.date < dayStr()) return '';
      return `<div class="card lift jourNew" style="margin-bottom:14px"><span class="chip hl">Nouveau</span><h2 style="font-size:19px;margin:8px 0 2px">Dictée du jour : ${esc(n.titre)}</h2>
      <p class="small muted" style="margin:0 0 12px">${esc(n.niveau)} · ${n.mots} mots</p><button type="button" class="pri wide" data-act="jDl" data-id="${esc(n.id)}">${IC.download}Télécharger${moFr(n.poids)}</button></div>`; })();
  const hour = new Date().getHours(), hello = hour < 5 || hour >= 18 ? 'Bonsoir' : 'Bonjour';
  V.innerHTML = band(`${hello}${cfg.name ? ', ' + esc(cfg.name) : ''} !`, done === 3 ? 'Programme du jour terminé. Bravo !' : 'Un petit effort chaque jour, et la dictée devient facile.',
    `<div class="row" style="margin-top:14px"><span class="chip ${st ? 'hl' : ''}">${IC.flame}${st ? plural(st, "jour d'affilée", "jours d'affilée") : 'Commence ta série'}</span>${cfg.classe ? `<span class="chip">${esc(cfg.classe)}</span>` : ''}</div>`)
  + `<main>${nouv}
    <div class="card ${nouv ? '' : 'lift'}"><div class="row"><h2 class="grow" style="font-size:20px">Ton programme du jour</h2><span class="chip ${done === 3 ? 'ok' : ''}">${done}/3</span></div>
    <div class="bar" style="margin:12px 0 4px"><i style="width:${done / 3 * 100}%"></i></div>
    <a class="task ${day.dictee ? 'done' : ''}" href="#dictee-${d.id}"><span class="ic">${day.dictee ? IC.check : IC.speaker}</span><span class="grow"><span class="t head">Dictée : ${esc(d.titre)}</span><br><span class="small muted">${esc(d.niveau)} · environ 10 minutes</span></span>${IC.chev}</a>
    <a class="task ${day.regle ? 'done' : ''}" href="#regle-${r.id}"><span class="ic">${day.regle ? IC.check : IC.book}</span><span class="grow"><span class="t head">Règle : ${esc(r.titre)}</span><br><span class="small muted">${plural(r.q.length, 'exercice')}</span></span>${IC.chev}</a>
    <a class="task ${day.mots >= 5 ? 'done' : ''}" href="#theme-${(THEMES.find(t => t.mots.some(m => !learned(t.id + ':' + m.w))) || THEMES[0]).id}"><span class="ic">${day.mots >= 5 ? IC.check : IC.pen}</span><span class="grow"><span class="t head">Travailler 5 mots de vocabulaire</span><br><span class="small muted">${Math.min(day.mots, 5)}/5 aujourd'hui</span></span>${IC.chev}</a></div>
    ${(() => { const m = motDuJour(); return `<div class="sec"><h2>Le mot du jour</h2></div><div class="card"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div class="grow">
      <div class="head" style="font-size:26px;font-weight:800;color:var(--ink)">${esc(m.w)}</div><div class="small muted">${esc(m.n)} · ${esc(THEMES.find(t => t.id === m.t).titre)}</div></div>
      <button class="iconBtn" style="background:var(--inkSoft);color:var(--ink);margin:0" data-act="sayW" data-w="${esc(m.w)}" aria-label="Écouter">${IC.speaker}</button></div>
      <p style="margin:10px 0 6px">${esc(m.d)}</p><p class="small muted" style="margin:0 0 12px"><i>${esc(m.e)}</i></p>
      <button class="wide" data-act="wordSheet" data-k="${esc(m.k)}">Voir la fiche du mot</button></div>`; })()}
    <div class="sec"><h2>Tes progrès</h2></div>
    <div class="stats"><div class="stat"><b>${avg == null ? '–' : String(avg).replace('.', ',')}<small style="font-size:14px">/20</small></b><span>Moyenne en dictée</span></div>
    <div class="stat"><b>${nm}<small style="font-size:14px">/${REGLES.length}</small></b><span>Règles maîtrisées</span></div>
    <div class="stat"><b>${ALLW.filter(m => learned(m.k)).length}</b><span>Mots appris</span></div></div>
    ${ld ? `<div class="sec"><h2>Dernière dictée</h2></div><div class="card"><a class="item" href="#dictee-${ld.id}" style="padding:0">${grade(last.note, 20, 'sm')}<span><span class="t">${esc(ld.titre)}</span><span class="s">${plural(last.nf, 'faute')} · Refaire pour progresser</span></span>${IC.chev}</a></div>` : ''}
  </main>`;
}

/* ===================== Dictées ===================== */
const dateFr = t => { const x = new Date(t), j = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.'][x.getDay()]; return `${j} ${x.getDate()} ${['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'][x.getMonth()]}`; };
const words = d => d.segs.join(' ').split(/\s+/).filter(w => /\p{L}/u.test(w)).length;
function vDictees() {
  const b = getBest(), cp = getCopies(), lv = [...new Set(DICTEES.map(d => d.niveau))].filter(l => l !== JOUR_NIV), J = jourTout();
  const jourItem = x => x.d ? dItem(x.d, b, cp) : `<div class="dItem"><div class="item"><span class="task" style="padding:0;min-height:0"><span class="ic">${IC.download}</span></span>
      <span><span class="t">${esc(x.titre)}</span><span class="s">${dateFr(x.date + 'T12:00')} · ${esc(x.niveau)} · ${x.mots} mots</span></span></div>
      <button type="button" class="revBtn" data-act="jDl" data-id="${esc(x.id)}">${IC.download}Télécharger${moFr(x.poids)}</button></div>`;
  V.innerHTML = band('Dictées', `${plural(Object.keys(b).length, 'dictée faite', 'dictées faites')} sur ${DICTEES.length}. Choisis un texte et prépare ta copie.`)
  + `<main><a class="card task lift" href="#creer" style="margin-top:-18px;padding:12px 16px"><span class="ic">${IC.camera}</span><span class="grow"><b>Créer ma dictée</b><span class="small muted" style="display:block">À partir d'une photo, d'une image ou d'un texte</span></span>${IC.chev}</a>
  ${J.length ? `<div class="sec" style="margin-top:20px"><h2>${JOUR_NIV}</h2></div><p class="small muted" style="margin:-4px 0 8px">Une nouvelle dictée chaque jour. Télécharge celles que tu veux faire : elles marcheront ensuite sans connexion.</p>
    <div class="card list" style="padding:4px 16px">${J.map(jourItem).join('')}</div>` : ''}
  ${lv.map((l, k) => `<div class="sec"${k ? '' : ' style="margin-top:20px"'}><h2>${l === 'Mes dictées' ? l : 'Niveau ' + esc(l)}</h2></div><div class="card list" style="padding:4px 16px">
    ${DICTEES.filter(d => d.niveau === l).map(d => dItem(d, b, cp)).join('')}</div>`).join('')}</main>`;
}
function dItem(d, b, cp) {
  const c = cp[d.id], n = c ? c.note : b[d.id];
      return `<div class="dItem"><a class="item" href="#dictee-${d.id}">${n != null ? grade(n, 20, 'sm') : `<span class="task" style="padding:0;min-height:0"><span class="ic">${IC.speaker}</span></span>`}
      <span><span class="t">${esc(d.titre)}</span><span class="s">${d.jour ? dateFr(d.date + 'T12:00') + ' · ' : ''}${words(d)} mots${c ? ` · dernière copie ${dateFr(c.date)}${b[d.id] != null && b[d.id] > c.note ? ` · record ${String(b[d.id]).replace('.', ',')}/20` : ''}` : b[d.id] != null ? ' · meilleure note' : ' · nouvelle'}</span></span>${IC.chev}</a>
      ${d.mine ? `<span class="mineBtns"><a class="revBtn" href="#creer-${d.id}">${IC.pen}Modifier</a><button type="button" class="revBtn del" data-act="cDel" data-id="${esc(d.id)}">${IC.trash}Supprimer</button></span>` : ''}
      ${d.jour ? `<span class="mineBtns">${!d.audio && (getJourListe().find(x => x.id === d.id) || {}).voix ? `<button type="button" class="revBtn" data-act="jDl" data-id="${esc(d.id)}">${IC.download}Ajouter la voix</button>` : ''}<button type="button" class="revBtn del" data-act="jDel" data-id="${esc(d.id)}">${IC.trash}Supprimer</button></span>` : ''}
      ${c ? `<a class="revBtn" href="#resultat-${d.id}">${IC.eye || ''}Revoir ma copie${c.nf ? ` (${plural(c.nf, 'faute')})` : ''}</a>` : ''}</div>`;
}

/* ===================== Mes dictées (photo → texte → dictée) ===================== */
// Lecture de texte hors connexion : Google ML Kit, modèle intégré à l'APK (plugin @capacitor-mlkit/text-recognition).
const OCR = CAP && CAP.isNativePlatform && CAP.isNativePlatform() && CAP.Plugins && CAP.Plugins.TextRecognition;
const FSYS = CAP && CAP.Plugins && CAP.Plugins.Filesystem;
const getMine = () => S.get('mine', []);
function loadMine() {
  for (let i = DICTEES.length - 1; i >= 0; i--) if (DICTEES[i].mine) DICTEES.splice(i, 1);
  getMine().forEach(d => DICTEES.push({ ...d, niveau: 'Mes dictées', mine: true, segs: d.phrases.flat() }));
}
loadMine();

/* ===================== Dictées du jour ===================== */
// Une nouvelle dictée chaque jour sur le site public. L'appli reçoit seulement la liste (très légère) ;
// l'élève choisit de télécharger une dictée (texte + voix, environ 1 Mo), qui marche ensuite hors ligne.
// Le site garde les 30 dernières ; celles qui ont été téléchargées restent dans l'appli.
const JOUR_URL = 'https://kouakoukouabenan-blip.github.io/dicta-telecharger/jour/';
const JOUR_NIV = 'Dictées du jour';
const getJourListe = () => S.get('jourListe', []);
const getJour = () => S.get('jour', {});
function loadJour() {
  for (let i = DICTEES.length - 1; i >= 0; i--) if (DICTEES[i].jour) DICTEES.splice(i, 1);
  // Les plus récentes d'abord, et avant les autres : la suggestion du jour propose la dernière parue.
  Object.values(getJour()).sort((a, b) => b.date.localeCompare(a.date)).reverse()
    .forEach(d => DICTEES.unshift({ ...d, niveau: JOUR_NIV, jour: true, segs: d.phrases.flat() }));
}
loadJour();
// Toutes les dictées du jour connues : celles de la liste du site et celles déjà téléchargées.
function jourTout() {
  const dl = getJour(), L = getJourListe(), m = {};
  L.forEach(x => { m[x.id] = { ...x, d: null }; });
  Object.values(dl).forEach(d => { m[d.id] = { ...(m[d.id] || { id: d.id, date: d.date, titre: d.titre, niveau: d.niveau, voix: !!d.audio }), d: DICTEES.find(x => x.id === d.id) }; });
  return Object.values(m).sort((a, b) => b.date.localeCompare(a.date));
}
const moFr = o => o ? ` (${String(Math.max(0.1, Math.round(o / 1e5) / 10)).replace('.', ',')} Mo)` : '';
let jourVu = 0;
async function jourMaj(force) {
  if (!force && Date.now() - jourVu < 30 * 60e3) return; jourVu = Date.now();
  try {
    const r = await fetch(JOUR_URL + 'liste.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) return;
    const j = await r.json(), avant = JSON.stringify(getJourListe());
    if (!Array.isArray(j.dictees) || JSON.stringify(j.dictees) === avant) return;
    S.set('jourListe', j.dictees);
    const base = (location.hash.slice(1) || 'accueil').split('-')[0];
    if (base === 'accueil' || base === 'dictees') route();
  } catch (e) {}
}
async function jourTelecharger(b) {
  const id = b.dataset.id; b.disabled = true; b.textContent = 'Téléchargement…';
  try {
    const r = await fetch(JOUR_URL + id + '/dictee.json?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) throw new Error(r.status);
    const d = await r.json();
    if (d.audio && window.caches) {
      const abs = f => f && JOUR_URL + id + '/' + f, A = d.audio;
      const all = [A.integrale, ...A.phrases, ...A.groupes.flat(), ...A.mots.flat()].filter(Boolean);
      const c = await caches.open('dicta-jour');
      await Promise.all(all.map(f => c.add(abs(f))));
      d.audio = { integrale: abs(A.integrale), phrases: A.phrases.map(abs), groupes: A.groupes.map(p => p.map(abs)), mots: A.mots.map(p => p.map(abs)) };
    } else d.audio = null; // pas de voix (ou pas de cache) : la voix du téléphone lira la dictée
    const dl = getJour(); dl[id] = d; S.set('jour', dl); loadJour();
    toast('Dictée téléchargée. Elle marche aussi sans connexion.');
    route();
  } catch (e) {
    b.disabled = false; b.textContent = 'Réessayer';
    toast("Téléchargement impossible. Vérifie ta connexion et réessaie.");
  }
}
async function jourSupprimer(id) {
  const dl = getJour(), d = dl[id]; if (!d) return;
  delete dl[id]; S.set('jour', dl); loadJour();
  if (d.audio && window.caches) { try { const c = await caches.open('dicta-jour'); for (const u of [d.audio.integrale, ...d.audio.phrases, ...d.audio.groupes.flat(), ...d.audio.mots.flat()].filter(Boolean)) await c.delete(u); } catch (e) {} }
}
if (CAP && CAP.Plugins && CAP.Plugins.App) CAP.Plugins.App.addListener('resume', () => jourMaj());
window.addEventListener('online', () => jourMaj(true));
document.addEventListener('visibilitychange', () => { if (!document.hidden) jourMaj(); });
IC.download = I('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>');
IC.camera = I('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>');
IC.image = I('<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>');

// Remet en forme le texte lu sur la photo : lignes recollées, mots coupés en fin de ligne réunis.
function cleanOcr(t) {
  return t.replace(/\r/g, '').replace(/[’`´]/g, "'").replace(/[“”„]/g, '"')
    .replace(/(\p{L})-\n(\p{Ll})/gu, '$1$2')       // « mar-\nché » → « marché »
    .replace(/\n{2,}/g, '\u00b6').replace(/\n/g, ' ').replace(/\u00b6/g, '\n\n')
    .replace(/[ \t]+/g, ' ').replace(/ ?([,.]) ?(?=\p{L})/gu, '$1 ')
    .replace(/« ?/g, '« ').replace(/ ?»/g, ' »').replace(/ ([,.])/g, '$1')
    .replace(/ ?([;:!?])/g, ' $1').replace(/ +/g, ' ').split('\n').map(s => s.trim()).join('\n').trim();
}
// Découpage automatique, comme le professeur : phrases, puis groupes de 2 à 4 mots
// (on ne laisse pas seul un petit mot : déterminant, préposition, pronom, auxiliaire).
const LIENS = new Set("le la les l' un une des du de d' au aux ce cet cette ces mon ma mes ton ta tes son sa ses notre nos votre vos leur leurs et ou ni mais que qu' qui dont où ne n' se s' me m' te t' je j' tu il elle on nous vous ils elles y en à dans sur sous par pour avec sans chez vers très plus si pas".split(' '));
const AUX = /^(a|ai|as|avons|avez|ont|avait|avaient|avais|est|es|suis|sont|sommes|êtes|était|étaient|étais|sera|serait|aura|aurait)$/i;
function autoCut(text) {
  const flat = text.replace(/\s+/g, ' ').trim();
  const phr = flat.match(/[^.!?…]+[.!?…]+(\s*»)?|[^.!?…]+$/g) || [];
  return phr.map(p => {
    const words = p.trim().replace(/ ([!?;:»])/g, ' $1').replace(/« /g, '« ').split(' ').filter(Boolean), groups = []; let cur = [];
    words.forEach((w, i) => {
      cur.push(w);
      const next = words[i + 1]; if (!next) return;
      const lw = w.toLowerCase().replace(/^« ?/, '');
      const weak = LIENS.has(lw) || /'$/.test(w) || AUX.test(lw);
      if ((/[,;:»]$/.test(w) && cur.length >= 1 && !(cur.length === 1 && LIENS.has(lw))) || (cur.length >= 3 && !weak) || cur.length >= 4) { groups.push(cur.join(' ')); cur = []; }
    });
    if (cur.length === 1 && groups.length && !/[,;:]$/.test(groups[groups.length - 1])) groups[groups.length - 1] += ' ' + cur[0];
    else if (cur.length) groups.push(cur.join(' '));
    return groups.map(g => g.replace(/ /g, ' ')).join(' / ');
  }).join('\n');
}
const parseCut = cut => cut.split('\n').map(l => l.split('/').map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean)).filter(p => p.length);

/* Rognage de la photo avant la lecture : cadre à ajuster aux quatre coins, déplaçable, rotation par quart de tour. */
async function loadBitmap(file) {
  try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { return await createImageBitmap(file); }
}
function toCanvas(src, maxSide = 2400) {
  const k = Math.min(1, maxSide / Math.max(src.width, src.height)), c = document.createElement('canvas');
  c.width = Math.round(src.width * k); c.height = Math.round(src.height * k);
  c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); return c;
}
function rotate90(c) {
  const r = document.createElement('canvas'); r.width = c.height; r.height = c.width;
  const g = r.getContext('2d'); g.translate(r.width, 0); g.rotate(Math.PI / 2); g.drawImage(c, 0, 0); return r;
}
let CR = null; // état du rognage
function openCrop(file) {
  return new Promise(async (resolve) => {
    let src; try { src = toCanvas(await loadBitmap(file)); } catch (e) { toast("Je n'arrive pas à ouvrir cette image."); return resolve(null); }
    const box = document.createElement('div'); box.id = 'crop'; box.className = 'crop';
    box.innerHTML = `<div class="cropTop"><b>Rogne la photo</b><span class="small">Garde seulement le texte de la dictée.</span></div>
      <div class="cropStage" id="cropStage"><canvas id="cropCv"></canvas><div class="cropRect" id="cropRect">${['nw', 'ne', 'sw', 'se', 'n', 's', 'w', 'e'].map(h => `<i class="ch ch-${h}" data-h="${h}"></i>`).join('')}</div></div>
      <div class="cropBar"><button type="button" data-c="cancel">Annuler</button><button type="button" data-c="rot">${IC.replay}Pivoter</button><button type="button" data-c="all">Tout</button><button type="button" class="pri" data-c="ok">${IC.check}Lire</button></div>`;
    document.body.appendChild(box); document.body.classList.add('cropping');
    CR = { src, rect: null, k: 1, ox: 0, oy: 0 };
    const draw = (reset) => {
      const st = $('cropStage'), cv = $('cropCv'), W = st.clientWidth - 24, H = st.clientHeight - 24;
      const k = Math.min(W / CR.src.width, H / CR.src.height);
      cv.width = Math.round(CR.src.width * k); cv.height = Math.round(CR.src.height * k);
      cv.getContext('2d').drawImage(CR.src, 0, 0, cv.width, cv.height);
      CR.k = k; CR.ox = cv.offsetLeft; CR.oy = cv.offsetTop;
      if (reset || !CR.rect) { const m = 0.06; CR.rect = { x: cv.width * m, y: cv.height * m, w: cv.width * (1 - 2 * m), h: cv.height * (1 - 2 * m) }; }
      place();
    };
    const place = () => { const r = CR.rect, el = $('cropRect'); el.style.left = (CR.ox + r.x) + 'px'; el.style.top = (CR.oy + r.y) + 'px'; el.style.width = r.w + 'px'; el.style.height = r.h + 'px'; };
    requestAnimationFrame(() => draw(true));
    const onResize = () => draw(false); window.addEventListener('resize', onResize);
    let drag = null;
    box.addEventListener('pointerdown', e => {
      const h = e.target.closest('.ch'), inRect = e.target.closest('#cropRect');
      if (!h && !inRect) return; e.preventDefault();
      drag = { h: h ? h.dataset.h : 'move', x: e.clientX, y: e.clientY, r: { ...CR.rect } };
      try { e.target.setPointerCapture(e.pointerId); } catch (er) {}
    });
    box.addEventListener('pointermove', e => {
      if (!drag) return; e.preventDefault();
      const cv = $('cropCv'), W = cv.width, H = cv.height, min = 48, dx = e.clientX - drag.x, dy = e.clientY - drag.y, o = drag.r;
      let { x, y, w, h } = o;
      if (drag.h === 'move') { x = Math.max(0, Math.min(W - w, o.x + dx)); y = Math.max(0, Math.min(H - h, o.y + dy)); }
      else {
        if (drag.h.includes('w')) { x = Math.max(0, Math.min(o.x + o.w - min, o.x + dx)); w = o.x + o.w - x; }
        if (drag.h.includes('e')) { w = Math.max(min, Math.min(W - o.x, o.w + dx)); }
        if (drag.h.includes('n')) { y = Math.max(0, Math.min(o.y + o.h - min, o.y + dy)); h = o.y + o.h - y; }
        if (drag.h.includes('s')) { h = Math.max(min, Math.min(H - o.y, o.h + dy)); }
      }
      CR.rect = { x, y, w, h }; place();
    });
    const end = () => { drag = null; }; box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
    const close = v => { window.removeEventListener('resize', onResize); box.remove(); document.body.classList.remove('cropping'); CR = null; resolve(v); };
    box.addEventListener('click', e => {
      const b = e.target.closest('[data-c]'); if (!b) return; vib();
      const c = b.dataset.c;
      if (c === 'cancel') close(null);
      else if (c === 'rot') { CR.src = rotate90(CR.src); draw(true); }
      else if (c === 'all') { const cv = $('cropCv'); CR.rect = { x: 0, y: 0, w: cv.width, h: cv.height }; place(); }
      else if (c === 'ok') {
        const r = CR.rect, k = CR.k, out = document.createElement('canvas');
        out.width = Math.round(r.w / k); out.height = Math.round(r.h / k);
        out.getContext('2d').drawImage(CR.src, r.x / k, r.y / k, r.w / k, r.h / k, 0, 0, out.width, out.height);
        close(out.toDataURL('image/jpeg', 0.92).split(',')[1]);
      }
    });
  });
}
async function readPhoto(file) {
  const st = $('cOcrSt'); st.hidden = false;
  if (!OCR || !FSYS) { st.innerHTML = "La lecture des photos marche dans l'application Android. Ici, tape ou colle le texte dans la case ci-dessous."; return; }
  st.textContent = '';
  const data = await openCrop(file); if (!data) { st.hidden = true; return; }
  st.textContent = 'Lecture du texte de la photo…';
  try {
    const w = await FSYS.writeFile({ path: 'dicta-photo.jpg', data, directory: 'CACHE' });
    const r = await OCR.processImage({ path: w.uri });
    const txt = (r.blocks && r.blocks.length ? r.blocks.map(b => (b.lines || []).map(l => l.text).join('\n')).join('\n\n') : r.text || '');
    const clean = cleanOcr(txt);
    if (!clean) { st.textContent = "Je n'ai trouvé aucun texte. Reprends la photo bien à plat, avec plus de lumière."; return; }
    const ta = $('cTexte'); ta.value = (ta.value.trim() ? ta.value.trim() + '\n\n' : '') + clean;
    st.innerHTML = '<b>Texte lu.</b> Relis-le bien et corrige les erreurs de lecture avant de continuer.';
    FSYS.deleteFile({ path: 'dicta-photo.jpg', directory: 'CACHE' }).catch(() => {});
  } catch (e) { st.textContent = "La lecture n'a pas marché : " + (e && e.message || e) + '. Essaie une autre photo.'; }
}
function vCreer(id) {
  const ed = id ? getMine().find(x => x.id === id) : null;
  V.innerHTML = fbar(ed ? 'Modifier ma dictée' : 'Créer ma dictée', ed ? 'dictee-' + id : 'dictees') + `<main style="padding-top:4px">
  <div class="card"><h2>1. Le texte</h2>
    <p class="small muted" style="margin:4px 0 12px">Prends en photo une page de livre ou de cahier, ou importe une image. Le texte est lu directement sur le téléphone, même sans connexion.</p>
    <div style="display:grid;gap:10px"><label class="btn">${IC.camera}Prendre une photo<input type="file" accept="image/*" capture="environment" id="cCam" hidden></label>
      <label class="btn">${IC.image}Importer une image<input type="file" accept="image/*" id="cImg" hidden></label></div>
    <p class="small" id="cOcrSt" hidden style="margin:10px 0 0"></p>
    <label class="f" for="cTexte">Texte de la dictée</label>
    <textarea id="cTexte" class="field" rows="8" placeholder="Le texte lu sur la photo s'affiche ici. Tu peux aussi le taper ou le coller.">${esc(ed ? ed.phrases.map(p => p.join(' ')).join(' ') : '')}</textarea></div>
  <div class="card"><h2>2. Titre et mots au tableau</h2>
    <label class="f" for="cTitre">Titre</label><input type="text" id="cTitre" value="${esc(ed ? ed.titre : '')}" placeholder="Ex. : Le retour des pêcheurs" autocomplete="off">
    <label class="f" for="cTab">Mots difficiles au tableau (facultatif)</label><input type="text" id="cTab" value="${esc(ed ? (ed.tableau || []).join(', ') : '')}" placeholder="Noms propres, mots rares, séparés par des virgules" autocomplete="off"></div>
  <div class="card"><h2>3. Découpage</h2>
    <p class="small muted" style="margin:4px 0 10px">Une phrase par ligne. Les groupes de mots dictés sont séparés par « / ». On ne sépare jamais un déterminant de son nom, ni un auxiliaire de son participe.</p>
    <button class="wide" data-act="cCut">${IC.pen}Découper automatiquement</button>
    <textarea id="cCutT" class="field" rows="8" style="margin-top:10px">${esc(ed ? ed.phrases.map(p => p.join(' / ')).join('\n') : '')}</textarea>
    <p class="small muted" id="cInfo" style="margin:6px 0 0"></p></div>
  <div class="stack"><button class="pri wide" data-act="cSave">${IC.check}${ed ? 'Enregistrer les changements' : 'Enregistrer ma dictée'}</button>
  ${ed ? `<button class="wide danger" data-act="cDel" data-id="${esc(id)}">${IC.trash}Supprimer cette dictée</button>` : ''}</div></main>`;
  vCreer.id = ed ? id : null;
  const info = () => { const ph = parseCut($('cCutT').value); $('cInfo').textContent = ph.length ? `${plural(ph.length, 'phrase')} · ${plural(ph.flat().length, 'groupe')} de mots` : ''; };
  $('cCutT').oninput = info; info();
  for (const i of ['cCam', 'cImg']) $(i).onchange = e => { const f = e.target.files && e.target.files[0]; if (f) readPhoto(f); e.target.value = ''; };
}
function saveMine() {
  const titre = $('cTitre').value.trim();
  if (!$('cCutT').value.trim() && $('cTexte').value.trim()) $('cCutT').value = autoCut($('cTexte').value);
  const phrases = parseCut($('cCutT').value);
  if (!phrases.length) return toast("Ajoute d'abord le texte de la dictée.");
  if (!titre) { $('cTitre').focus(); return toast('Donne un titre à ta dictée.'); }
  const tableau = $('cTab').value.split(/[,;]/).map(s => s.trim()).filter(Boolean);
  const all = getMine(), id = vCreer.id || 'm' + Date.now().toString(36);
  const d = { id, titre, tableau, phrases, cree: Date.now() };
  const i = all.findIndex(x => x.id === id); if (i >= 0) all[i] = { ...all[i], ...d }; else all.push(d);
  S.set('mine', all); loadMine();
  if (vCreer.id) { const cp = getCopies(); if (cp[id]) { delete cp[id]; S.set('copies', cp); } } // le texte a pu changer
  toast(vCreer.id ? 'Dictée modifiée.' : 'Dictée enregistrée. Elle est dans « Mes dictées ».');
  go('dictee-' + id);
}

// Déroulé d'une dictée, comme en classe :
// 1. lecture intégrale ; 2. pour chaque phrase : lecture de la phrase entière, puis groupe par groupe
//    (on relit vite le groupe précédent, on dicte le nouveau avec la ponctuation, temps d'écriture, on le répète) ;
// 3. relecture finale ; 4. temps pour se relire, puis correction.
const REP_HINT = {
  complete: "Comme en classe : la voix rappelle le groupe précédent, dicte le nouveau, puis le répète.",
  allegee: 'Chaque groupe est dicté puis répété une fois, sans rappel du groupe précédent.',
  une: 'Chaque groupe est dicté une seule fois. Pour les élèves rapides.'
};
const SPEEDS = { lente: 1.45, moyenne: 1, rapide: 0.7 };
const plainGroup = g => g.replace(/[«»]/g, '').replace(/\s+([,.;:!?])/g, '$1').trim();
const writeTime = g => Math.round((1600 + plainGroup(g).replace(/[^\p{L}]/gu, '').length * 260) * (SPEEDS[cfg.wspeed] || 1));
function buildSteps(d) {
  const st = [{ k: 'intro' }];
  d.phrases.forEach((ph, s) => { st.push({ k: 'phrase', s }); ph.forEach((_, g) => st.push({ k: 'groupe', s, g })); });
  st.push({ k: 'relecture' }, { k: 'fin' });
  return st;
}
function audioOf(d, kind, s, g) { const A = d.audio || (window.AUDIO && window.AUDIO[d.id]); if (!A) return null; if (kind === 'intro') return A.integrale; if (kind === 'phrase') return A.phrases && A.phrases[s]; if (kind === 'groupe') return A.groupes && A.groupes[s] && A.groupes[s][g]; if (kind === 'mots') return A.mots && A.mots[s] && A.mots[s][g]; return null; }
function vDictee(id) {
  const d = DICTEES.find(x => x.id === id); if (!d) return go('dictees');
  const nG = d.segs.length;
  run = { d, steps: buildSteps(d), i: 0, paused: false, mode: cfg.exam ? 'examen' : 'entrainement', started: false };
  V.innerHTML = fbar(d.titre, 'dictees', `<span class="chip" id="rCount">${d.phrases.length} phrases</span>`) + `<main style="padding-top:4px">
  <div id="prep">
    ${d.tableau && d.tableau.length ? `<div class="card board"><h3>Au tableau</h3><p class="small" style="margin:2px 0 10px;opacity:.85">Les mots difficiles que le professeur écrit avant de commencer.</p><div class="row">${d.tableau.map(w => `<button class="chip boardw" data-act="sayW" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div></div>` : ''}
    ${getCopies()[d.id] ? (c => `<div class="card row" style="flex-wrap:nowrap;gap:12px">${grade(c.note, 20, 'sm')}<div class="grow"><b>Ta dernière copie</b><p class="small muted" style="margin:2px 0 0">${dateFr(c.date)} · ${c.nf ? plural(c.nf, 'faute') : 'zéro faute'}. Si tu refais la dictée, elle sera remplacée.</p></div><a class="btn" style="min-height:40px;padding:6px 12px;font-size:14px" href="#resultat-${d.id}">Revoir</a></div>`)(getCopies()[d.id]) : ''}
    ${d.mine ? `<div class="row" style="gap:10px;margin:0 0 4px;flex-wrap:nowrap"><a class="btn grow" href="#creer-${d.id}">${IC.pen}Modifier</a><button type="button" class="btn grow danger" data-act="cDel" data-id="${esc(d.id)}">${IC.trash}Supprimer</button></div>` : ''}
    <div class="card"><h2>Prépare ta copie</h2>
    <ol class="ex"><li><b>Lecture du texte</b> : écoute tout le texte, sans écrire.</li><li><b>Phrase par phrase</b> : la voix lit la phrase, puis la dicte par petits groupes de mots, avec la ponctuation. Avant chaque groupe, elle relit le précédent.</li><li><b>Relecture</b> : la voix relit tout, puis tu te relis avant la correction.</li></ol></div>
    <div class="card"><label class="f">Mode</label><div class="seg" id="mSeg"><button type="button" aria-pressed="${!cfg.exam}" data-act="setMode" data-v="0">Entraînement</button><button type="button" aria-pressed="${!!cfg.exam}" data-act="setMode" data-v="1">Examen</button></div>
    <p class="small muted" id="mHelp" style="margin:8px 0 0">${cfg.exam ? "Comme le jour du BEPC : pas de pause ni de répétition à la demande." : 'Tu peux mettre en pause, faire répéter ou revenir en arrière.'}</p>
    <label class="f">Répétitions</label><div class="seg">${[['complete', 'Complètes'], ['allegee', 'Allégées'], ['une', 'Une fois']].map(([k, l]) => `<button type="button" aria-pressed="${(cfg.rep || 'complete') === k}" data-act="setRep" data-v="${k}">${l}</button>`).join('')}</div>
    <p class="small muted" id="repHint" style="margin:6px 0 0">${REP_HINT[cfg.rep || 'complete']}</p>
    <label class="f">Ta vitesse d'écriture</label><div class="seg">${[['lente', 'Lente'], ['moyenne', 'Moyenne'], ['rapide', 'Rapide']].map(([k, l]) => `<button type="button" aria-pressed="${cfg.wspeed === k}" data-act="setWs" data-v="${k}">${l}</button>`).join('')}</div>
    <label class="f" for="rate">Vitesse de la voix : <span id="rateV"></span></label>
    <input type="range" id="rate" min="0.55" max="1.1" step="0.05" value="${cfg.rate}">
    <label class="switch">Clavier Dicta (sans correcteur ni suggestions)<input type="checkbox" id="optKb" ${cfg.kb ? 'checked' : ''}></label>
    <div id="klBox" ${cfg.kb ? '' : 'hidden'}><label class="f">Disposition du clavier</label><div class="seg">${[['azerty', 'AZERTY'], ['qwerty', 'QWERTY']].map(([k, l]) => `<button type="button" aria-pressed="${(cfg.kbLayout || 'azerty') === k}" data-act="setKl" data-v="${k}">${l}</button>`).join('')}</div></div></div>
    <button class="pri wide" data-act="start">Je suis prêt</button></div>
  <div id="runBox" hidden>
    <div class="ticks" id="ticks">${d.segs.map(() => '<i></i>').join('')}</div>
    <div class="say" id="say" style="margin-bottom:6px"></div>
    <div class="bar wbar" id="wbar" style="visibility:hidden"><i id="wfill"></i></div>
    <div class="deck" id="ctl"><button class="side" data-act="prev" id="bPrev">${IC.prev}Précédent</button>
      <button class="play" data-act="pause" id="bPlay" aria-label="Pause">${IC.pause}</button>
      <button class="side" data-act="rep" id="bRep">${IC.replay}Répéter</button>
      <button class="ghost skip" data-act="skip" id="bSkip">${IC.next}<span class="lg">Passer à la suite</span><span class="sh">Suite</span></button></div>
    <button class="pri wide" style="margin:0 0 10px" data-act="finish" id="bFinish" hidden>Corriger ma copie</button>
    <textarea id="copy" class="sheet" aria-label="Ta copie" readonly autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea>
  </div></main><div id="kb" class="kb" hidden></div>`;
  const rate = $('rate'), lab = () => { $('rateV').textContent = +rate.value < 0.7 ? 'lente' : +rate.value < 0.95 ? 'normale' : 'rapide'; };
  rate.oninput = () => { cfg.rate = +rate.value; saveCfg(); lab(); }; lab();
  $('optKb').onchange = e => { cfg.kb = e.target.checked; saveCfg(); $('klBox').hidden = !cfg.kb; };
  const t = $('copy');
  const attrs = { autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false', writingsuggestions: 'false', 'data-gramm': 'false', 'data-gramm_editor': 'false', 'data-enable-grammarly': 'false' };
  for (const k in attrs) t.setAttribute(k, attrs[k]);
  ['paste', 'drop'].forEach(ev => t.addEventListener(ev, e => e.preventDefault()));
  onSpeak = () => {};
}
const say = s => { const e = $('say'); if (e) e.textContent = s; };
function upRun() {
  const st = run.steps[run.i], d = run.d; let done = 0;
  run.steps.slice(0, run.i).forEach(x => { if (x.k === 'groupe') done++; });
  document.querySelectorAll('#ticks i').forEach((x, k) => x.className = k < done ? 'd' : (st.k === 'groupe' && k === done) ? 'c' : '');
  $('rCount').textContent = st.k === 'intro' ? 'Lecture du texte' : st.k === 'relecture' ? 'Relecture' : st.k === 'fin' ? 'Relis-toi' : `Phrase ${st.s + 1}/${d.phrases.length}`;
  const exam = run.mode === 'examen';
  $('ctl').hidden = exam || st.k === 'fin';
  $('bPrev').disabled = run.i === 0;
  $('bPlay').innerHTML = run.paused ? IC.play : IC.pause; $('bPlay').setAttribute('aria-label', run.paused ? 'Reprendre' : 'Pause');
  $('bFinish').hidden = st.k !== 'fin';
  fitCopy();
}
function showWrite(ms) {
  const b = $('wbar'), f = $('wfill'); if (!b) return;
  b.style.visibility = ms ? 'visible' : 'hidden'; if (!ms) return;
  f.style.transition = 'none'; f.style.width = '100%';
  requestAnimationFrame(() => requestAnimationFrame(() => { f.style.transition = `width ${ms}ms linear`; f.style.width = '0%'; }));
}
async function playStep() {
  const { d, steps } = run; const st = steps[run.i]; upRun(); showWrite(0);
  stopVoice(); const tok = ++runTok;
  const ok = async (parts, r = cfg.rate, gap = 300) => { await speak(parts, r, gap); return tok === runTok; };
  if (st.k === 'intro') {
    say('Écoute bien tout le texte, sans écrire.');
    const A = audioOf(d, 'intro');
    if (!await ok(A ? [{ a: A }] : d.phrases.map(ph => plainGroup(ph.join(' '))), cfg.rate, 250)) return;
    if (!await waitTok(1200, tok)) return;
  } else if (st.k === 'phrase') {
    say(`Écoute la phrase ${st.s + 1} en entier.`);
    const A = audioOf(d, 'phrase', st.s);
    if (!await ok([A ? { a: A } : plainGroup(d.phrases[st.s].join(' '))])) return;
    if (!await waitTok(900, tok)) return;
  } else if (st.k === 'groupe') {
    const ph = d.phrases[st.s], grp = ph[st.g], last = st.s === d.phrases.length - 1 && st.g === ph.length - 1;
    // La ponctuation n'est dite qu'une fois : au moment où le groupe est dicté.
    // Le rappel du groupe précédent et la répétition ne disent que les mots.
    const aCur = audioOf(d, 'groupe', st.s, st.g), aMots = g => audioOf(d, 'mots', st.s, g);
    const cur = aCur ? [{ a: aCur }] : segParts(grp, last);
    const words = g => plainGroup(ph[g]).replace(/[«»,.;:!?]/g, '').replace(/\s+/g, ' ').trim();
    const hasP = /[«»,.;:!?]/.test(grp), mode = cfg.rep || 'complete';
    let prev = [];
    if (st.g > 0 && mode === 'complete') {
      const pa = aMots(st.g - 1) || (!/[«»,.;:!?]/.test(ph[st.g - 1]) && audioOf(d, 'groupe', st.s, st.g - 1));
      if (pa) prev = [{ a: pa, r: 1.25 }, 250];
      else if (!aCur) prev = [{ t: words(st.g - 1), r: Math.min(1.15, cfg.rate * 1.2) }, 250];
    }
    say('Écoute…');
    if (!await ok([...prev, ...cur])) return;
    const ms = writeTime(grp); say('Écris.'); showWrite(ms);
    if (!await waitTok(ms, tok)) return;
    showWrite(0);
    if (mode !== 'une') {
      say('Je répète.');
      // Répétition plus lente, sans la ponctuation, pour que l'élève vérifie ce qu'il a écrit.
      const am = aMots(st.g);
      const again = am ? [{ a: am, r: fileRate(cfg.rate * 0.8) }] : !hasP && aCur ? [{ a: aCur, r: fileRate(cfg.rate * 0.8) }] : aCur ? [{ a: aCur, r: fileRate(cfg.rate * 0.8) }] : [words(st.g)];
      if (!await ok(again, cfg.rate * 0.8, 450)) return;
    }
    say('Vérifie.');
    if (!await waitTok(1500, tok)) return;
  } else if (st.k === 'relecture') {
    say('Relecture : suis ta copie des yeux et corrige-toi.');
    const A = audioOf(d, 'intro');
    if (!await ok(A ? [{ a: A }] : d.phrases.map(ph => plainGroup(ph.join(' '))), cfg.rate * 0.92, 450)) return;
  } else if (st.k === 'fin') {
    kbOpen(false);
    say(run.mode === 'examen' ? 'Tu as 3 minutes pour te relire. La correction se fera ensuite.' : 'Relis-toi tranquillement, puis appuie sur « Corriger ma copie ».');
    if (run.mode === 'examen') { showWrite(180000); if (await waitTok(180000, tok)) correct(); }
    return;
  }
  if (run.paused || tok !== runTok) return;
  run.i++; playStep();
}
function startRun() {
  $('prep').hidden = true; $('runBox').hidden = false;
  run.mode = cfg.exam ? 'examen' : 'entrainement'; run.started = true;
  const t = $('copy'); t.readOnly = false;
  if (cfg.kb) { t.setAttribute('inputmode', 'none'); showKb(true); } else { t.removeAttribute('inputmode'); showKb(false); }
  run.i = 0; run.paused = false; playStep();
  window.scrollTo(0, 0); t.focus({ preventScroll: true }); fitCopy();
}
function jump(i) { run.i = Math.max(0, Math.min(run.steps.length - 1, i)); run.paused = false; playStep(); }

/* Clavier Dicta : un vrai clavier de téléphone (AZERTY ou QWERTY), sans correcteur ni suggestions.
   Appui long : accents, chiffres et ponctuation. Double appui sur Maj : verrouillage des majuscules.
   Glisser sur la barre d'espace : déplacer le curseur. Appui long sur Effacer : effacement continu. */
const KB_LAYOUTS = {
  azerty: [['a', 'z', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'], ['q', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm'], ['⇧', 'w', 'x', 'c', 'v', 'b', 'n', "'", '⌫']],
  qwerty: [['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'], ['_', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', '_'], ['⇧', 'z', 'x', 'c', 'v', 'b', 'n', 'm', '⌫']]
};
const KB_SYM = [['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'], ['@', '#', '€', '%', '&', '-', '+', '(', ')', '/'], ['«', '»', '"', "'", ':', ';', '!', '?', '⌫']];
const KB_LONG = { a: 'àâæä', z: '', e: 'éèêë€', r: '', t: '', y: 'ÿ', u: 'ùûü', i: 'îï', o: 'ôœö', c: 'ç', n: 'ñ', "'": '’-"', ',': '«»;:', '.': '?!…:;', '-': '–_', '«': '“', '»': '”' };
let kbShift = 0, kbSym = false; // 0 : minuscules, 1 : une majuscule, 2 : verrouillé
const kbLayout = () => cfg.kbLayout === 'qwerty' ? 'qwerty' : 'azerty';
let kbOpenS = true, kbRO = null;
function showKb(on) {
  const k = $('kb'); if (!k) return; k.hidden = !on; document.body.classList.toggle('withKb', on);
  if (on) {
    kbShift = 0; kbSym = false; kbOpenS = true; drawKb();
    if (!kbRO && window.ResizeObserver) kbRO = new ResizeObserver(() => { const kb = $('kb'); document.body.style.setProperty('--kbH', (kb && !kb.hidden ? kb.offsetHeight : 0) + 'px'); keepCaretSoon(); });
    if (kbRO) { kbRO.disconnect(); kbRO.observe(k); }
    document.body.style.setProperty('--kbH', k.offsetHeight + 'px');
  } else document.body.style.removeProperty('--kbH');
  fitCopy();
}
/* Baisser ou remonter le clavier Dicta (pour relire sa copie). */
function kbOpen(on) {
  const k = $('kb'); if (!k || k.hidden || kbOpenS === on) return;
  kbOpenS = on; drawKb(); document.body.style.setProperty('--kbH', k.offsetHeight + 'px'); keepCaretSoon();
}
function kbLabel(c) {
  if (c === '⇧') return kbShift === 2 ? IC_KB.caps : IC_KB.shift;
  if (c === '⌫') return IC_KB.bs; if (c === '⏎') return IC_KB.enter;
  if (c === ' ') return `<span class="kbsp">${kbLayout().toUpperCase()}</span>`;
  return esc(kbShift && /\p{L}/u.test(c) ? c.toUpperCase() : c);
}
function drawKb() {
  const rows = kbSym ? KB_SYM : KB_LAYOUTS[kbLayout()];
  const key = (c, i, r) => {
    if (c === '_') return '<span class="kbgap"></span>';
    const sp = ['⇧', '⌫', '⏎', '?123', 'ABC'].includes(c), hint = !kbSym && r === 0 ? String((i + 1) % 10) : (c === ',' || c === '.') ? KB_LONG[c][0] : '';
    return `<button type="button" class="kbk${sp ? ' fn' : ''}${c === '⇧' && kbShift ? ' on' : ''}${c === '⇧' || c === '⌫' ? ' w15' : ''}${c === ' ' ? ' sp' : ''}${c === '?123' || c === 'ABC' || c === '⏎' ? ' w15' : ''}" data-key="${esc(c)}" aria-label="${{ ' ': 'Espace', '⌫': 'Effacer', '⇧': 'Majuscule', '⏎': 'À la ligne', '?123': 'Chiffres et symboles', 'ABC': 'Lettres' }[c] || esc(c)}">${kbLabel(c)}${hint && !sp && c !== ' ' ? `<sup>${esc(hint)}</sup>` : ''}</button>`;
  };
  const last = [kbSym ? 'ABC' : '?123', ',', ' ', '.', '⏎'];
  const bar = `<div class="kbbar"><button type="button" class="kbt" data-kbt="layout">${IC_KB.globe}${kbLayout().toUpperCase()}</button><span class="grow"></span>
    <button type="button" class="kbt" data-kbt="toggle" aria-label="${kbOpenS ? 'Baisser le clavier' : 'Ouvrir le clavier'}">${kbOpenS ? IC_KB.down + 'Baisser' : IC_KB.up + 'Ouvrir le clavier'}</button></div>`;
  $('kb').innerHTML = bar + (kbOpenS ? [...rows, last].map((r, ri) => `<div class="kbr">${r.map((c, i) => key(c, i, ri)).join('')}</div>`).join('') : '') + '<div class="kbpop" id="kbpop" hidden></div>';
}
const IC_KB = {
  globe: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
  down: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
  up: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg>',
  shift: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 4 4 12h4.5v7h7v-7H20z"/></svg>',
  caps: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3 4 11h4.5v6h7v-6H20z"/><path d="M8 21h8" fill="none"/></svg>',
  bs: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M21 5H9l-6 7 6 7h12z"/><path d="m12 9 6 6m0-6-6 6"/></svg>',
  enter: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M20 5v7H5"/><path d="m9 8-4 4 4 4"/></svg>'
};
function kbIns(s) {
  const t = $('copy'); if (!t || t.readOnly) return;
  const a = t.selectionStart ?? t.value.length, b = t.selectionEnd ?? a;
  t.setRangeText(s, a, b, 'end'); keepCaret();
}
function kbBack() {
  const t = $('copy'); if (!t || t.readOnly) return;
  const a = t.selectionStart ?? t.value.length, b = t.selectionEnd ?? a;
  if (a !== b) t.setRangeText('', a, b, 'end'); else if (a > 0) { const n = /[\uD800-\uDFFF]/.test(t.value[a - 1]) ? 2 : 1; t.setRangeText('', a - n, a, 'end'); }
  keepCaret();
}
function kbType(c) {
  const t = $('copy'); if (!t || t.readOnly) return;
  if (c === '⌫') return kbBack();
  if (c === '⇧') { const now = Date.now(); kbShift = kbShift === 0 ? (now - (kbType.lastShift || 0) < 350 ? 2 : 1) : kbShift === 1 && now - (kbType.lastShift || 0) < 350 ? 2 : 0; kbType.lastShift = now; drawKb(); return; }
  if (c === '?123' || c === 'ABC') { kbSym = c === '?123'; drawKb(); return; }
  let ins = c === '⏎' ? '\n' : c;
  if (kbShift && /\p{L}/u.test(ins)) { ins = ins.toUpperCase(); if (kbShift === 1) { kbShift = 0; drawKb(); } }
  kbIns(ins);
}
/* Garde le curseur visible : la copie défile toute seule pendant la frappe. */
function keepCaret() {
  const t = $('copy'); if (!t) return;
  t.focus({ preventScroll: true });
  if (t.selectionEnd >= t.value.length - 1) { t.scrollTop = t.scrollHeight; return; }
  const before = t.value.slice(0, t.selectionEnd);
  // Mesure de la ligne du curseur avec un clone invisible de la copie.
  let m = keepCaret.m; if (!m) { m = keepCaret.m = document.createElement('div'); m.style.cssText = 'position:absolute;visibility:hidden;white-space:pre-wrap;word-wrap:break-word;top:0;left:-9999px'; document.body.appendChild(m); }
  const cs = getComputedStyle(t); m.style.width = t.clientWidth + 'px'; m.style.font = cs.font; m.style.padding = cs.padding; m.style.lineHeight = cs.lineHeight; m.style.boxSizing = 'border-box';
  m.textContent = before + '​';
  const y = m.scrollHeight, lh = parseFloat(cs.lineHeight) || 32;
  if (y > t.scrollTop + t.clientHeight - 6) t.scrollTop = y - t.clientHeight + lh * 0.6;
  else if (y - lh < t.scrollTop) t.scrollTop = Math.max(0, y - lh * 1.5);
}
/* Ajuste la hauteur de la copie à l'espace libre au-dessus du clavier. */
function fitCopy() {
  const t = $('copy'); if (!t) return;
  const kb = $('kb'), withKb = kb && !kb.hidden;
  if (withKb) { t.style.height = ''; keepCaretSoon(); return; }
  const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  if (!withKb && !(document.activeElement === t && vh < window.innerHeight - 120)) { t.style.height = ''; return; }
  const top = t.getBoundingClientRect().top, kh = withKb ? kb.offsetHeight : 0;
  t.style.height = Math.max(110, Math.min(vh, window.innerHeight - kh) - Math.max(top, 0) - 10) + 'px';
  keepCaretSoon();
}
const keepCaretSoon = () => requestAnimationFrame(() => { const t = $('copy'); if (t && document.activeElement === t) keepCaret(); });
window.addEventListener('resize', fitCopy);
if (window.visualViewport) window.visualViewport.addEventListener('resize', () => { fitCopy(); const t = $('copy'); if (t && document.activeElement === t && $('kb') && $('kb').hidden) t.scrollIntoView({ block: 'nearest' }); });
document.addEventListener('input', e => { if (e.target.id === 'copy') keepCaret(); });

/* Gestes : aperçu de la touche, appui long (variantes), glisser sur l'espace, effacement continu. */
let kbP = null;
const HAPT = CAP && CAP.Plugins && CAP.Plugins.Haptics;
const vib = (ms = 8) => { if (cfg.vib === false) return; try { if (HAPT) HAPT.vibrate({ duration: ms }).catch(() => {}); else if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} };
function kbPop(k, html, opts) {
  const p = $('kbpop'); if (!p) return; const r = k.getBoundingClientRect(), kr = $('kb').getBoundingClientRect();
  p.innerHTML = html; p.hidden = false; p.className = 'kbpop' + (opts ? ' opts' : '');
  const w = p.offsetWidth; p.style.left = Math.max(4, Math.min(kr.width - w - 4, r.left - kr.left + r.width / 2 - w / 2)) + 'px'; p.style.top = (r.top - kr.top - p.offsetHeight - 6) + 'px';
}
const kbPopHide = () => { const p = $('kbpop'); if (p) p.hidden = true; };
let copyTap = null;
document.addEventListener('pointermove', e => { if (copyTap && Math.hypot(e.clientX - copyTap.x, e.clientY - copyTap.y) > 10) copyTap = null; }, { passive: true });
document.addEventListener('pointercancel', () => { copyTap = null; });
document.addEventListener('pointerup', e => { const t = copyTap; copyTap = null; if (t && e.target.id === 'copy' && Date.now() - t.t < 600 && Math.hypot(e.clientX - t.x, e.clientY - t.y) <= 10 && !kbOpenS) kbOpen(true); });
let kbPick = null; // variantes restées ouvertes : on choisit d'un simple toucher
function kbPickClose() { kbPick = null; kbPopHide(); }
document.addEventListener('pointerdown', e => {
  if (kbPick) {
    const o = e.target.closest('#kbpop span');
    if (o) { e.preventDefault(); vib(); const v = kbPick[+o.dataset.i]; kbPickClose(); kbIns(v); if (kbShift === 1) { kbShift = 0; drawKb(); } return; }
    kbPickClose(); if (e.target.closest('#kb')) { e.preventDefault(); return; }
  }
  const tb = e.target.closest('.kbt');
  if (tb) { e.preventDefault(); vib(); if (tb.dataset.kbt === 'toggle') kbOpen(!kbOpenS); else { cfg.kbLayout = kbLayout() === 'azerty' ? 'qwerty' : 'azerty'; saveCfg(); drawKb(); } return; }
  // Clavier baissé : un simple toucher sur la copie le rouvre, mais pas un glissement (pour faire défiler et relire).
  if (e.target.id === 'copy' && !kbOpenS && $('kb') && !$('kb').hidden) { copyTap = { x: e.clientX, y: e.clientY, t: Date.now() }; return; }
  const k = e.target.closest('.kbk'); if (!k) return; e.preventDefault(); vib();
  const c = k.dataset.key; k.classList.add('down');
  kbP = { k, c, x: e.clientX, moved: 0, long: null, opt: -1, timer: null, rep: null };
  try { k.setPointerCapture(e.pointerId); } catch (er) {}
  if (c.length === 1 && c !== ' ' && c !== '⌫') kbPop(k, `<b>${esc(kbShift && /\p{L}/u.test(c) ? c.toUpperCase() : c)}</b>`);
  if (c === '⌫') { kbBack(); kbP.timer = setTimeout(() => { kbP.rep = setInterval(kbBack, 60); }, 420); return; }
  const r0 = $('kb').querySelector('.kbr'); const isTop = r0 && r0.contains(k) && !kbSym;
  const variants = (isTop ? String(([...r0.children].indexOf(k) + 1) % 10) : '') + (KB_LONG[c] || '');
  if (variants && c !== ' ') kbP.timer = setTimeout(() => {
    const vs = [...variants].map(v => kbShift && /\p{L}/u.test(v) ? v.toUpperCase() : v);
    kbP.long = vs; kbP.opt = 0; kbP.lx = kbP.x; vib(12);
    kbPop(k, vs.map((v, i) => `<span data-i="${i}" class="${i === 0 ? 'sel' : ''}">${esc(v)}</span>`).join(''), true);
  }, 380);
  if (c === ' ') kbP.timer = setTimeout(() => { if (!kbP.moved) { kbP.long = 'layout'; vib(); kbPop(k, '<b>' + (kbLayout() === 'azerty' ? 'QWERTY' : 'AZERTY') + ' ?</b>'); } }, 600);
});
document.addEventListener('pointermove', e => {
  if (!kbP) return;
  if (kbP.c === ' ' && kbP.long !== 'layout') { // glisser sur l'espace = déplacer le curseur
    const dx = e.clientX - kbP.x, step = 14;
    if (Math.abs(dx) >= step) { clearTimeout(kbP.timer); const t = $('copy'); const n = Math.trunc(dx / step); const p = Math.max(0, Math.min(t.value.length, t.selectionEnd + n)); t.setSelectionRange(p, p); kbP.x += n * step; kbP.moved = 1; keepCaret(); }
    return;
  }
  if (Array.isArray(kbP.long)) {
    if (Math.abs(e.clientX - kbP.lx) > 8) kbP.slid = true;
    if (!kbP.slid) return;
    const p = $('kbpop'), spans = [...p.querySelectorAll('span')];
    let best = 0, bd = 1e9; spans.forEach((s, i) => { const r = s.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - e.clientX); if (d < bd) { bd = d; best = i; } });
    if (best !== kbP.opt) { kbP.opt = best; spans.forEach((s, i) => s.classList.toggle('sel', i === best)); }
  }
});
function kbEnd(cancel) {
  if (!kbP) return; const P = kbP; kbP = null;
  clearTimeout(P.timer); clearInterval(P.rep); P.k.classList.remove('down'); kbPopHide();
  if (cancel || P.c === '⌫') return;
  if (P.c === ' ') { if (P.long === 'layout') { cfg.kbLayout = kbLayout() === 'azerty' ? 'qwerty' : 'azerty'; saveCfg(); drawKb(); toast('Clavier ' + kbLayout().toUpperCase()); } else if (!P.moved) kbType(' '); return; }
  if (Array.isArray(P.long)) {
    if (!P.slid) { kbPick = P.long; kbPop(P.k, P.long.map((v, i) => `<span data-i="${i}">${esc(v)}</span>`).join(''), true); $('kbpop').classList.add('pick'); return; }
    const v = P.long[P.opt]; if (v) { vib(); kbIns(v); if (kbShift === 1) { kbShift = 0; drawKb(); } } return;
  }
  kbType(P.c);
}
document.addEventListener('pointerup', () => kbEnd(false));
document.addEventListener('pointercancel', () => kbEnd(true));

/* ===================== Correction ===================== */
const tokenize = s => (s.replace(/[’`]/g, "'").replace(/[“”"]/g, '«').replace(/<<|>>/g, '«')
  .match(/[\p{L}\p{N}]+(?:['-][\p{L}\p{N}]+)*'?|[«»,.;:!?]/gu) || []).map(t => t === '»' ? '«' : t);
const isP = t => /^[«,.;:!?]$/.test(t);
function align(a, b) {
  const n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0, del = [], ins = [];
  const flush = () => {
    // « grand mère » pour « grand-mère » : une seule faute, pas deux.
    for (let x = 0; x < del.length; x++) {
      const e = del[x].t, y = Math.min(x, ins.length - 2);
      if (y >= 0 && e.includes('-') && !isP(ins[y]) && bare(ins[y] + '-' + ins[y + 1]) === bare(e)) ins.splice(y, 2, ins[y] + ' ' + ins[y + 1]);
    }
    const k = Math.max(del.length, ins.length);
    for (let x = 0; x < k; x++) {
      const e = del[x], g = ins[x];
      if (e && g && isP(e.t) !== isP(g)) { out.push({ t: 'miss', e: e.t, at: e.at }, { t: 'extra', g }); continue; }
      if (e && g) out.push({ t: 'sub', e: e.t, g, at: e.at });
      else if (e) out.push({ t: 'miss', e: e.t, at: e.at });
      else out.push({ t: 'extra', g });
    }
    del = []; ins = [];
  };
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) { flush(); out.push({ t: 'ok', e: a[i] }); i++; j++; }
    else if (j < m && (i === n || L[i][j + 1] >= L[i + 1][j])) ins.push(b[j++]);
    else { del.push({ t: a[i], at: i }); i++; }
  }
  flush();
  out.forEach(o => { const tok = o.e || o.g; o.w = o.t === 'ok' ? 0 : isP(tok) ? 0.5 : (o.t === 'sub' && bare(o.e) === bare(o.g)) ? 0.5 : 1; });
  return out;
}
const SETS = [[['a', 'à'], 'a'], [['et', 'est'], 'et'], [['ou', 'où'], 'ou'], [['son', 'sont'], 'son'], [['ces', 'ses', "c'est", "s'est", 'sait', 'sais'], 'ces'], [['leur', 'leurs'], 'leur'], [['quand', 'quant', "qu'en"], 'quand'],
  [['on', 'ont'], 'on-ont'], [['ce', 'se'], 'ce-se'], [['la', "l'a", "l'as", 'là'], 'la-la'], [['peu', 'peut', 'peux'], 'peu'], [['mes', 'mais', 'met', 'mets'], 'mes-mais'],
  [['ni', "n'y"], 'ni-ny'], [['sans', "s'en", "c'en"], 'sans-sen'], [['dans', "d'en"], 'dans-den'], [['si', "s'y"], 'si-sy'], [['quel', 'quelle', 'quels', 'quelles', "qu'elle", "qu'elles"], 'quel'],
  [['ma', "m'a"], 'ma-ma'], [['ta', "t'a"], 'ma-ma'], [['près', 'prêt', 'prête', 'prêts', 'prêtes'], 'pres-pret'], [['tout', 'tous', 'toute', 'toutes'], 'tout'], [['même', 'mêmes'], 'meme']];
const AVOIR = /^(a|ai|as|avons|avez|ont|avait|avaient|avais|avions|aura|auront|eu|l'|les|l'avait|l'avaient)$/i;
const ETRE = /^(est|sont|suis|es|sommes|êtes|était|étaient|étais|sera|seront|été|s'est|se|me|te|nous|vous)$/i;
// Devine la règle liée à une faute, pour proposer de la revoir.
function classify(o, ref) {
  const e = o.e, g = o.g || '';
  if (isP(e)) return { k: 'Ponctuation', r: e === '«' ? 'dialogue' : /[,;]/.test(e) ? 'virgule' : 'points' };
  if (o.t === 'miss') return { k: 'Mot oublié' };
  const le = e.toLowerCase(), lg = g.toLowerCase();
  for (const [set, id] of SETS) if (set.includes(le) && set.includes(lg)) return { k: 'Homophone', r: id };
  if (bare(e) === bare(g)) return e.toLowerCase() === g.toLowerCase() ? { k: 'Majuscule', r: 'majuscules' } : { k: 'Accent', r: 'accents' };
  const stem = s => s.replace(/(er|ez|ée?s?|ai[st]?)$/, '');
  if (/(er|ée?s?)$/.test(le) && /(er|ez|ée?s?|ai[st]?)$/.test(lg) && stem(le) === stem(lg) && /er$/.test(le) !== /er$/.test(lg)) return { k: 'Infinitif ou participe', r: 'er' };
  if (le.replace(/e?s?$/, '') === lg.replace(/e?s?$/, '')) {
    const before = ref.slice(Math.max(0, o.at - 3), o.at);
    if (before.some(t => ETRE.test(t))) return { k: 'Accord du participe passé', r: 'ppetre' };
    if (before.some(t => AVOIR.test(t))) return { k: 'Accord du participe passé', r: 'ppavoir' };
    return { k: 'Accord (pluriel ou féminin)', r: 'accord-gn' };
  }
  return { k: "Orthographe d'usage" };
}
/* Corrige une copie : note, fautes numérotées, mots à revoir. */
function evaluate(d, text) {
  const ref = tokenize(d.segs.join(' ')), got = tokenize(text);
  const al = alignCopy(ref, got), pen = al.reduce((s, o) => s + o.w, 0);
  const note = Math.max(0, Math.round((20 - pen) * 2) / 2), nf = al.filter(o => o.w).length;
  // Fautes numérotées dans l'ordre de la copie.
  const faults = [];
  for (let i = 0; i < al.length; i++) {
    const o = al[i]; if (o.t === 'ok' || (!o.w && o.t !== 'extra')) continue;
    if (o.t === 'miss') { // plusieurs mots oubliés à la suite : une seule marque
      let j = i; while (j + 1 < al.length && al[j + 1].t === 'miss') j++;
      if (j - i >= 2) {
        const run = al.slice(i, j + 1), n = faults.length + 1; run.forEach((x, k) => { x.n = n; x.hide = k > 0; });
        let q = 0; const txt = run.map(x => x.e === '«' ? (q++ % 2 ? '»' : '«') : x.e).join(' ').replace(/ ([,.;:!?»])/g, '$1');
        faults.push({ t: 'missRun', e: txt, n, w: run.reduce((t, x) => t + x.w, 0), cnt: run.length, x: explainFault({ t: 'missRun', cnt: run.length }, ref) });
        i = j; continue;
      }
    }
    o.n = faults.length + 1; faults.push({ ...o, x: explainFault(o, ref) });
  }
  return { d, note, nf, al, faults, wrong: [...new Set(faults.filter(f => f.e && !isP(f.e)).map(f => f.e))] };
}
/* La dernière copie de chaque dictée est gardée : refaire la dictée la remplace. */
const getCopies = () => S.get('copies', {});
function correct() {
  runTok++; stopVoice(); showKb(false);
  const d = run.d, text = $('copy').value, r = evaluate(d, text);
  const best = getBest(); if (best[d.id] == null || r.note > best[d.id]) { best[d.id] = r.note; S.set('best', best); }
  S.set('last', { id: d.id, note: r.note, nf: r.nf }); mark('dictee');
  const cp = getCopies(); cp[d.id] = { copy: text, note: r.note, nf: r.nf, date: Date.now(), mode: run.mode }; S.set('copies', cp);
  result = r; go('resultat-' + d.id);
}
function copyHtml(al) {
  let q = 0; const sh = t => t === '«' ? (q++ % 2 ? '»' : '«') : t;
  return al.map(o => o.t === 'ok' ? `<span class="ok">${esc(sh(o.e))}</span>`
    : o.t === 'sub' ? `<span class="err">${esc(o.g === '«' ? '«' : o.g)}</span> <span class="fix">${esc(sh(o.e))}</span>`
    : o.t === 'miss' ? `<span class="miss">${esc(sh(o.e))}</span>` : `<span class="err">${esc(o.g)}</span>`).join(' ')
    .replace(/ (<span class="(?:ok|fix|miss)">[,.])/g, '$1');
}
/* La copie de l'élève telle qu'il l'a écrite, avec les fautes soulignées et numérotées. */
function markedCopy(al) {
  let q = 0; const sh = t => t === '«' ? (q++ % 2 ? '»' : '«') : t;
  const parts = al.map(o => {
    if (o.t === 'ok') return { h: esc(sh(o.e)), p: isP(o.e) };
    const n = o.n ? `<sup>${o.n}</sup>` : '';
    if (o.t === 'miss' && o.hide) { sh(o.e); return null; }
    if (o.t === 'miss') { sh(o.e); return { h: `<a class="uGap" href="#" data-act="seeF" data-n="${o.n || ''}" aria-label="Faute ${o.n} : oubli">‸${n}</a>`, p: isP(o.e) }; }
    return { h: `<a class="uErr" href="#" data-act="seeF" data-n="${o.n || ''}">${esc(o.g)}${n}</a>`, p: isP(o.g) && o.g !== '«' };
  });
  return parts.filter(Boolean).map((x, i) => (i && !(x.p && /^[,.]/.test(x.h)) ? ' ' : '') + x.h).join('');
}
const WHY = {
  'Accent': "Ce mot prend un accent. Regarde bien quelle lettre le porte et dans quel sens il va.",
  'Majuscule': "Il faut une majuscule : au début d'une phrase et pour un nom propre (personne, ville, pays).",
  'Passage oublié': "Tout ce passage manque dans ta copie. Si tu as pris du retard, demande « Répéter » en entraînement, ou écris au moins les mots que tu as entendus.",
  'Mot oublié': "Ce mot manque dans ta copie. Écoute chaque groupe jusqu'au bout avant d'écrire.",
  'Mot en trop': "Ce mot n'est pas dans le texte dicté. Relis ta copie en suivant la relecture du professeur.",
  'Ponctuation': "Le signe de ponctuation dicté manque ou n'est pas le bon.",
  "Orthographe d'usage": "Ce mot s'écrit comme ça, il n'y a pas de règle : il faut l'apprendre. Ajoute-le à ton carnet."
};
function faultHtml(f, rules) {
  const x = f.x || {}, r = x.rule && rules.get(x.rule), shown = t => t === '«' ? '« »' : t;
  let what;
  if (f.t === 'sub' && !isP(f.e)) { const m = markWords(f.e, f.g); what = `<span class="wg">${m.gh}</span> → <span class="we">${m.eh}</span>`; }
  else if (f.t === 'sub') what = `<span class="err">${esc(shown(f.g))}</span> → <span class="fix">${esc(shown(f.e))}</span>`;
  else if (f.t === 'missRun') what = `il manque ${f.cnt} mots : <span class="fix">${esc(f.e)}</span>`;
  else if (f.t === 'miss') what = `il manque <span class="fix">${esc(shown(f.e))}</span>`;
  else what = `<span class="err">${esc(shown(f.g))}</span> en trop`;
  const pts = f.w === 0.5 ? '½ point' : f.w === 1 ? '1 point' : f.w ? String(f.w).replace('.', ',') + ' points' : '0 point';
  return `<div class="fault" id="f${f.n}"><span class="fnum">${f.n}</span><div class="grow">
    <div class="w">${what}</div><div class="k">${esc(x.cat || '')} · ${pts}</div>
    ${x.expl ? `<p class="why">${x.expl}</p>` : ''}
    ${x.tip ? `<p class="tipF"><b>Astuce :</b> ${x.tip}</p>` : ''}
    ${r ? `<a class="btn" style="min-height:40px;padding:6px 12px;font-size:14px;margin-top:6px" href="#regle-${r.id}">Revoir la règle : ${esc(r.titre)}</a>` : ''}</div></div>`;
}
function vResult(id) {
  if (id && (!result || result.d.id !== id)) { const d = DICTEES.find(x => x.id === id), c = getCopies()[id]; result = d && c ? evaluate(d, c.copy) : null; }
  if (!result) return go('dictees');
  const { d, note, nf, al, faults, wrong } = result, saved = getCopies()[d.id];
  const rules = new Map(REGLES.map(r => [r.id, r]));
  V.innerHTML = fbar('Correction', 'dictees') + `<main style="padding-top:4px">
  <div class="card"><div class="row" style="flex-wrap:nowrap">${grade(note)}<div class="grow"><div class="appr">${appreciation(note)}</div>
    <p style="margin:6px 0 0">${nf ? plural(nf, 'faute relevée', 'fautes relevées') : 'Zéro faute, bravo !'}</p><p class="small muted" style="margin:2px 0 0">${esc(d.titre)}${saved ? ' · ' + dateFr(saved.date) : ''}</p></div></div>
    <p class="small muted" style="margin:12px 0 0">Barème indicatif : 1 point par faute, ½ point pour un accent, une majuscule ou une ponctuation.</p></div>
  <div class="sec"><h2>Ta copie</h2></div>
  ${faults.length ? `<p class="small muted" style="margin:0 4px 8px">Les fautes sont <span class="uErr">soulignées en rouge</span> et numérotées. Un oubli est marqué <span class="uGap">‸</span>. Touche une faute pour lire son explication.</p>` : ''}
  <div class="card sheet copy marked" style="padding-top:0;padding-bottom:0">${markedCopy(al) || '<span class="muted">Copie vide.</span>'}</div>
  ${faults.length ? `<div class="sec"><h2>Corrections expliquées</h2></div><div class="card" style="padding:6px 16px">${faults.map(f => faultHtml(f, rules)).join('')}</div>` : ''}
  <details class="card"><summary><b>Voir le texte corrigé en entier</b></summary><p class="small muted" style="margin:8px 0"><span class="err">barré</span> ce que tu as écrit · <span class="fix">vert</span> la bonne orthographe · <span class="miss">souligné</span> oublié</p>
  <div class="sheet copy" style="padding-top:0;padding-bottom:0">${copyHtml(al)}</div></details>
  <div class="stack">${wrong.length ? `<button class="pri wide" data-act="addWrong" id="addWrong">${IC.plus}Ajouter ${plural(wrong.length, 'mot')} à mon carnet</button>` : ''}
  <a class="btn wide" href="#dictee-${d.id}">${IC.replay}Refaire cette dictée</a><p class="small muted" style="text-align:center;margin:0">Si tu la refais, cette copie sera remplacée par la nouvelle.</p><a class="btn ghost wide" href="#dictees">Choisir une autre dictée</a></div></main>`;
  if (resultScroll) { const y = resultScroll; resultScroll = 0; requestAnimationFrame(() => window.scrollTo(0, y)); }
}
let resultScroll = 0;

/* ===================== Règles ===================== */
const md = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>');
const plain = t => t.replace(/\*\*|\[\[|\]\]/g, '');
const CAT_IC = {
  orthographe: I('<path d="M4 19 9 5l5 14M5.8 14h6.4"/><path d="M20 19v-5.5a2.5 2.5 0 0 0-5 0M20 16.5a2.5 2.5 0 1 1-2.5-2.5H20"/>'),
  homophones: I('<path d="M4 6h9a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M17 9h3a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-4-3h-2"/>'),
  accords: I('<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>'),
  conjugaison: I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'),
  grammaire: I('<rect x="3" y="3" width="18" height="6" rx="1.5"/><rect x="3" y="15" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><path d="M6.5 9v6M17.5 9v6"/>'),
  ponctuation: I('<path d="M8 4v10"/><circle cx="8" cy="19" r="1.3" fill="currentColor"/><path d="M15 6.5a3 3 0 1 1 3.5 3c-1 .3-1.5 1-1.5 2v1.5"/><circle cx="17" cy="19" r="1.3" fill="currentColor"/>')
};
const catOf = id => CATEGORIES.find(c => c.id === id);
const catStyle = c => c ? `--cat:${c.couleur};--catSoft:${c.douce}` : '';
const catRules = c => { const all = REGLES.filter(r => r.cat === c.id), seen = new Set(), out = [];
  (c.groupes || []).forEach(g => g.ids.forEach(id => { const r = all.find(x => x.id === id); if (r && !seen.has(id)) { seen.add(id); out.push(r); } }));
  return out.concat(all.filter(r => !seen.has(r.id))); };
const ruleOrder = () => CATEGORIES.flatMap(catRules);
const nextRule = (after) => { const ord = ruleOrder(), i = after ? ord.findIndex(r => r.id === after.id) : -1;
  return ord.slice(i + 1).concat(ord.slice(0, i + 1)).find(r => !mastered(r) && (!after || r.id !== after.id)); };
const ruleState = r => { const s = getRules()[r.id]; return s ? (s.ok === s.n ? 'full' : 'half') : ''; };
const ruleSub = r => { const s = getRules()[r.id]; return s ? (s.ok === s.n ? 'Maîtrisée' : `${s.ok}/${s.n} au dernier essai`) : plural(r.q.length, 'exercice'); };
const miniBar = (m, n) => `<div class="bar catBar"><i style="width:${n ? m / n * 100 : 0}%"></i></div>`;
let rsearch = '';
function vRules(cat) {
  const c = cat && catOf(cat); if (cat && !c) return go('regles');
  if (c) return vRuleCat(c);
  const nm = REGLES.filter(mastered).length, nx = nextRule(), nc = nx && catOf(nx.cat);
  V.innerHTML = band('Leçons de français', `${nm} sur ${REGLES.length} leçons maîtrisées. Choisis un domaine, lis la leçon, puis fais l'exercice.`,
    `<div class="bar" style="margin-top:14px;background:rgba(255,255,255,.18)"><i style="width:${nm / REGLES.length * 100}%;background:var(--hl)"></i></div>`)
  + `<main><div class="card lift" style="padding:14px"><input type="search" id="rQ" placeholder="Chercher une leçon (ex. : participe, leur, COD)" aria-label="Chercher une leçon" value="${esc(rsearch)}"></div>
    <div id="rList"></div></main>`;
  $('rQ').oninput = e => { rsearch = e.target.value; drawRules(); };
  drawRules();
}
function drawRules() {
  const q = bare(rsearch.trim()), box = $('rList');
  if (q) {
    const rs = ruleOrder().filter(r => bare(r.titre + ' ' + r.bref).includes(q));
    box.innerHTML = rs.length ? `<div class="sec"><h2>Résultats</h2><span class="chip">${rs.length}</span></div><div class="card list" style="padding:4px 16px;margin-top:0">${rs.map(r => { const c = catOf(r.cat);
      return `<a class="item" href="#regle-${r.id}" style="${catStyle(c)}"><span class="catIc sm">${CAT_IC[r.cat] || IC.book}</span><span class="grow"><span class="t">${esc(r.titre)}</span><span class="s">${esc(c ? c.titre : '')} · ${ruleSub(r)}</span></span><span class="dot ${ruleState(r)}"></span></a>`; }).join('')}</div>`
      : '<p class="empty">Aucune leçon ne correspond à ta recherche.</p>';
    return;
  }
  const nx = nextRule(), nc = nx && catOf(nx.cat);
  box.innerHTML = (nx ? `<a class="card resume" href="#regle-${nx.id}" style="${catStyle(nc)}"><span class="catIc">${CAT_IC[nx.cat] || IC.book}</span><span class="grow"><span class="small muted">${getRules()[nx.id] ? 'À revoir' : 'Prochaine leçon'} · ${esc(nc ? nc.titre : '')}</span><span class="t">${esc(nx.titre)}</span></span>${IC.chev}</a>` : `<div class="card"><b>Bravo !</b> Tu as maîtrisé toutes les leçons. Refais les exercices de temps en temps pour ne pas oublier.</div>`)
  + `<div class="sec"><h2>Les domaines</h2></div><div class="catGrid">${CATEGORIES.map(c => { const all = REGLES.filter(r => r.cat === c.id), m = all.filter(mastered).length;
    return `<a class="catTile" href="#regles-${c.id}" style="${catStyle(c)}"><span class="catIc">${CAT_IC[c.id] || IC.book}</span><span class="t">${esc(c.titre)}</span><span class="s">${esc(c.court || c.desc)}</span>
      ${miniBar(m, all.length)}<span class="n">${m === all.length ? `${IC.check} Tout maîtrisé` : `${m}/${all.length} maîtrisées`}</span></a>`; }).join('')}</div>
  <p class="small muted" style="display:flex;gap:16px;flex-wrap:wrap;margin:14px 4px"><span><span class="dot" style="display:inline-block"></span> à découvrir</span><span><span class="dot half" style="display:inline-block"></span> à revoir</span><span><span class="dot full" style="display:inline-block"></span> maîtrisée</span></p>`;
}
function vRuleCat(c) {
  const all = catRules(c), m = all.filter(mastered).length, nx = all.find(r => !mastered(r));
  const groups = (c.groupes || []).map(g => ({ titre: g.titre, rs: all.filter(r => g.ids.includes(r.id)) })).filter(g => g.rs.length);
  const rest = all.filter(r => !groups.some(g => g.rs.includes(r))); if (rest.length) groups.push({ titre: groups.length ? 'Autres leçons' : '', rs: rest });
  let n = 0;
  V.innerHTML = `<header class="band catBand" style="${catStyle(c)}"><div class="bandTop"><a class="backLink" href="#regles">${IC.prev}Tous les domaines</a></div>
    <div class="row" style="flex-wrap:nowrap;gap:14px;align-items:center"><span class="catIc big">${CAT_IC[c.id] || IC.book}</span><div class="grow"><h1>${esc(c.titre)}</h1><p>${esc(c.desc)}</p></div></div>
    <div class="row" style="margin-top:14px;flex-wrap:nowrap"><div class="bar grow" style="background:rgba(255,255,255,.22)"><i style="width:${m / all.length * 100}%;background:var(--hl)"></i></div><span class="chip">${m}/${all.length}</span></div></header>
  <main>${nx ? `<a class="card resume lift" href="#regle-${nx.id}" style="${catStyle(c)}"><span class="catIc">${IC.play}</span><span class="grow"><span class="small muted">${getRules()[nx.id] ? 'À revoir' : 'Continuer ici'}</span><span class="t">${esc(nx.titre)}</span></span>${IC.chev}</a>` : `<div class="card lift"><b>Domaine maîtrisé !</b> Refais les exercices de temps en temps.</div>`}
  ${groups.map((g, gi) => `<div class="sec"><h2>${g.titre ? `<span class="gNum" style="${catStyle(c)}">${gi + 1}</span>${esc(g.titre)}` : 'Les leçons'}</h2><span class="chip">${g.rs.filter(mastered).length}/${g.rs.length}</span></div>
    <div class="card path" style="${catStyle(c)}">${g.rs.map(r => { n++; const st = ruleState(r);
      return `<a class="step ${st}" href="#regle-${r.id}"><span class="num">${st === 'full' ? IC.check : n}</span><span class="grow"><span class="t">${esc(r.titre)}</span><span class="s">${ruleSub(r)}</span></span>${IC.chev}</a>`; }).join('')}</div>`).join('')}
  <p class="small muted" style="display:flex;gap:16px;flex-wrap:wrap;margin:14px 4px"><span><span class="dot" style="display:inline-block"></span> à découvrir</span><span><span class="dot half" style="display:inline-block"></span> à revoir</span><span><span class="dot full" style="display:inline-block"></span> maîtrisée</span></p></main>`;
}
const optLabel = o => o === '' ? '(rien)' : o;
function vRule(id) {
  const r = REGLES.find(x => x.id === id); if (!r) return go('regles');
  const c = CATEGORIES.find(x => x.id === r.cat);
  if (ruleBack === 'regles' && c) ruleBack = 'regles-' + c.id;
  rq = { r, i: 0, ok: 0, answered: false };
  V.innerHTML = fbar(r.titre, ruleBack, c ? `<span class="chip catChip" style="${catStyle(c)}">${esc(c.titre)}</span>` : '') + `<main style="padding-top:4px">
    <div class="ruleBox"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div class="grow"><h3 style="margin-bottom:6px">En bref</h3><p style="margin:0;font-size:18px">${md(r.bref)}</p></div>
      <button class="iconBtn" style="background:var(--paper);color:var(--ink);margin:0" data-act="readRule" aria-label="Écouter la règle">${IC.speaker}</button></div></div>
    <div class="card"><h3>Explication</h3>${r.explication.map(p => `<p>${md(p)}</p>`).join('')}</div>
    ${r.truc ? `<div class="card tip"><h3>Le truc</h3><p style="margin:6px 0 0">${md(r.truc)}</p></div>` : ''}
    ${r.attention && r.attention.length ? `<div class="card warnBox"><h3>Attention</h3>${r.attention.map(p => `<p style="margin:6px 0 0">${md(p)}</p>`).join('')}</div>` : ''}
    <div class="card"><h3>Exemples</h3><ul class="ex">${r.exemples.map(x => `<li>${md(x)}</li>`).join('')}</ul></div>
    <div class="card memo"><h3>À retenir</h3><div class="sheet memoSheet">${md(r.retenir)}</div></div>
    <div class="card" id="quiz"></div></main>`;
  onSpeak = () => {};
  drawQuiz();
}
function drawQuiz() {
  const { r, i } = rq, q = r.q[i], box = $('quiz');
  if (!q) {
    const st = getRules(); st[r.id] = { ok: rq.ok, n: r.q.length }; S.set('rules', st); mark('regle');
    const nxt = nextRule(r);
    box.innerHTML = `<div class="row" style="flex-wrap:nowrap">${grade(rq.ok, r.q.length)}<div class="grow"><div class="appr">${rq.ok === r.q.length ? 'Règle maîtrisée !' : 'Encore un effort'}</div>
      <p class="small muted">${rq.ok === r.q.length ? 'Tu peux passer à la suivante.' : 'Relis la règle et les exemples, puis recommence.'}</p></div></div>
      <div class="stack" style="margin-top:12px"><button class="${rq.ok === r.q.length ? '' : 'pri'} wide" data-act="quizAgain">${IC.replay}Recommencer</button>
      ${nxt ? `<a class="btn ${rq.ok === r.q.length ? 'pri' : ''} wide" href="#regle-${nxt.id}">Règle suivante : ${esc(nxt.titre)}</a>` : ''}</div>`;
    return;
  }
  box.innerHTML = `<div class="row"><h3 class="grow">Exercice</h3><span class="chip">${i + 1}/${r.q.length}</span></div>
    <div class="ticks" style="margin:10px 0 0">${r.q.map((_, k) => `<i class="${k < i ? 'd' : k === i ? 'c' : ''}"></i>`).join('')}</div>
    <p class="q">${esc(q.q).replace('___', '<span class="blank" id="blank">?</span>')}</p>
    <div class="opts">${q.o.map((o, k) => `<button data-act="answer" data-k="${k}">${esc(optLabel(o))}</button>`).join('')}</div><div id="fb"></div>`;
}
function answer(k) {
  if (rq.answered) return;
  const q = rq.r.q[rq.i], good = k === q.a; rq.answered = true; if (good) rq.ok++;
  document.querySelectorAll('#quiz .opts button').forEach(x => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add('good'); else if (+x.dataset.k === k) x.classList.add('bad'); });
  if ($('blank')) $('blank').textContent = q.o[q.a] || '—';
  $('fb').innerHTML = `<div class="fb ${good ? 'good' : 'bad'}"><b>${good ? 'Bonne réponse !' : 'Pas tout à fait.'}</b> ${esc(q.e)}</div>
    <button class="pri wide" style="margin-top:12px" data-act="quizNext">${rq.i < rq.r.q.length - 1 ? 'Question suivante' : 'Voir mon résultat'}</button>`;
}

/* ===================== Carnet ===================== */
let vq = '';
function vCarnet() {
  const v = getVocab();
  V.innerHTML = band('Mon carnet', `${plural(v.length, 'mot')}. Garde ici les mots difficiles et apprends à les écrire.`)
  + `<main><div class="card lift"><div class="row"><button class="pri grow" data-act="goTrain">${IC.pen}S'entraîner</button><button class="grow" data-act="addWord">${IC.plus}Ajouter</button></div></div>
    <input type="search" id="vQ" placeholder="Chercher un mot" aria-label="Chercher un mot" value="${esc(vq)}">
    <div id="vList"></div></main>`;
  $('vQ').oninput = e => { vq = e.target.value; drawVocab(); };
  drawVocab();
}
function drawVocab() {
  const v = getVocab(), q = bare(vq.trim());
  const rows = v.map((x, i) => ({ x, i })).filter(({ x }) => !q || bare(x.w + ' ' + x.d).includes(q))
    .sort((a, b) => bare(a.x.w.replace(/^(se |s')/, '')).localeCompare(bare(b.x.w.replace(/^(se |s')/, ''))));
  if (!rows.length) { $('vList').innerHTML = `<p class="empty">${v.length ? 'Aucun mot ne correspond.' : 'Ton carnet est vide. Ajoute ton premier mot.'}</p>`; return; }
  let html = '', cur = '';
  rows.forEach(({ x, i }) => {
    const L = bare(x.w.replace(/^(se |s')/, ''))[0].toUpperCase();
    if (L !== cur) { if (cur) html += '</div>'; cur = L; html += `<div class="sec"><h2>${esc(L)}</h2></div><div class="card list" style="padding:4px 16px">`; }
    html += `<div class="item" style="align-items:flex-start"><span class="grow"><span class="t">${esc(x.w)}</span>
      <span class="s" style="color:var(--text)">${x.d ? esc(x.d) : '<span class="muted">Pas encore de définition.</span>'}</span>
      ${x.e ? `<span class="s" style="display:block"><i>${esc(x.e)}</i></span>` : ''}
      ${x.ok || x.ko ? `<span class="row" style="margin-top:6px;gap:6px">${x.ok ? `<span class="chip ok">${plural(x.ok, 'réussite')}</span>` : ''}${x.ko ? `<span class="chip red">${plural(x.ko, 'erreur')}</span>` : ''}</span>` : ''}</span>
      <button class="iconBtn" style="background:var(--inkSoft);color:var(--ink);margin:0" data-act="sayWord" data-i="${i}" aria-label="Écouter ${esc(x.w)}">${IC.speaker}</button>
      <button class="iconBtn" style="background:transparent;color:var(--muted);margin:0" data-act="delWord" data-i="${i}" aria-label="Supprimer ${esc(x.w)}">${IC.trash}</button></div>`;
  });
  $('vList').innerHTML = html + '</div>';
}
function openModal(html) { $('modal').innerHTML = `<div class="scrim" data-act="scrim"><div class="sheetUp" role="dialog" aria-modal="true">${html}</div></div>`; }
function closeModal() { $('modal').innerHTML = ''; }
function addWordSheet() {
  openModal(`<h2>Ajouter un mot</h2><form id="vForm"><label class="f" for="vW">Mot</label><input type="text" id="vW" required autocomplete="off" autocorrect="off" spellcheck="false">
    <label class="f" for="vD">Définition</label><input type="text" id="vD" autocomplete="off">
    <label class="f" for="vE">Exemple (facultatif)</label><input type="text" id="vE" autocomplete="off">
    <div class="row" style="margin-top:18px"><button type="button" class="grow" data-act="closeModal">Annuler</button><button class="pri grow">Ajouter</button></div></form>`);
  $('vW').focus();
  $('vForm').onsubmit = e => {
    e.preventDefault(); const w = $('vW').value.trim(); if (!w) return;
    const v = getVocab(); v.unshift({ w, d: $('vD').value.trim(), e: $('vE').value.trim(), ok: 0, ko: 0 }); saveVocab(v);
    closeModal(); vCarnet(); toast(`« ${w} » ajouté à ton carnet.`);
  };
}
let undo = null;
function toast(msg, fn) {
  $('toastT').textContent = msg; $('toastB').hidden = !fn; undo = fn;
  const t = $('toast'); t.style.display = 'flex'; clearTimeout(t._h); t._h = setTimeout(() => { t.style.display = 'none'; }, 4500);
}
$('toastB').onclick = () => { if (undo) undo(); undo = null; $('toast').style.display = 'none'; };

/* ===================== Entraînement ===================== */
function vTrain() {
  const v = getVocab();
  tr = { n: 0, ok: 0, i: -1, done: false };
  V.innerHTML = fbar("S'entraîner", 'mots', `<span class="chip" id="trScore"></span>`) + `<main style="padding-top:4px"><div class="card" id="trBox"></div></main>`;
  if (!v.length) { $('trBox').innerHTML = `<p class="empty">Ajoute des mots à ton carnet pour t'entraîner.</p><a class="btn pri wide" href="#carnet">Aller au carnet</a>`; return; }
  nextWord();
}
function nextWord() {
  const v = getVocab();
  const pool = v.map((x, i) => ({ i, p: Math.max(0.2, 1 + x.ko * 2 - Math.min(x.ok, 3) * 0.3) }));
  let r = Math.random() * pool.reduce((s, x) => s + x.p, 0), pick = pool[0];
  for (const x of pool) { r -= x.p; if (r <= 0) { pick = x; break; } }
  if (v.length > 1 && pick.i === tr.i) pick = pool[(pick.i + 1) % pool.length];
  tr.i = pick.i; tr.done = false; const x = v[tr.i];
  $('trScore').textContent = `${tr.ok}/${tr.n} réussis`;
  $('trBox').innerHTML = `<div style="text-align:center"><p class="muted" style="margin:0 0 12px">Écoute le mot, puis écris-le sans faute.</p>
    <button class="play" data-act="sayTr" aria-label="Écouter le mot" style="margin:0 auto">${IC.speaker}</button></div>
    ${x.d ? `<div class="ruleBox" style="margin-top:18px"><span class="small muted">Indice</span><br>${esc(x.d)}</div>` : ''}
    <label class="f" for="trIn">Ta réponse</label>
    <input type="text" id="trIn" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-gramm="false" writingsuggestions="false">
    <div id="trFb"></div><button class="pri wide" style="margin-top:14px" data-act="trCheck" id="trBtn">Vérifier</button>`;
  onSpeak = on => { const p = document.querySelector('#trBox .play'); if (p) p.classList.toggle('on', on); };
  speak([x.w], 0.8); $('trIn').focus();
  $('trIn').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); trCheck(); } };
}
function trCheck() {
  if (tr.done) return nextWord();
  const v = getVocab(), x = v[tr.i], norm = s => s.trim().replace(/[’`]/g, "'");
  const a = norm($('trIn').value), good = a === norm(x.w);
  good ? x.ok++ : x.ko++; saveVocab(v); tr.n++; if (good) tr.ok++; tr.done = true; mark('mots');
  $('trScore').textContent = `${tr.ok}/${tr.n} réussis`;
  $('trFb').innerHTML = `<div class="fb ${good ? 'good' : 'bad'}">${good ? `<b>Bravo, c'est juste !</b> ${esc(x.w)}` : `<span class="err">${esc(a || '(vide)')}</span> → <span class="fix">${esc(x.w)}</span>`}</div>`;
  $('trBtn').textContent = 'Mot suivant';
}

/* ===================== Vocabulaire par thèmes ===================== */
const ALLW = THEMES.flatMap(t => t.mots.map(m => ({ ...m, t: t.id, k: t.id + ':' + m.w })));
const getWS = () => S.get('wstat', {});
const learned = (k, ws = getWS()) => { const x = ws[k]; return !!x && x.ok >= 2 && x.ok > x.ko; };
function record(k, good) { const ws = getWS(), x = ws[k] || { ok: 0, ko: 0 }; good ? x.ok++ : x.ko++; ws[k] = x; S.set('wstat', ws); mark('mots'); }
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const first = s => (s || '').split(',')[0].trim();
const inCarnet = w => getVocab().some(x => x.w.toLowerCase() === w.toLowerCase());
function motDuJour() { const d = dayStr(); let h = 0; for (const c of d) h = (h * 31 + c.charCodeAt(0)) >>> 0; return ALLW[h % ALLW.length]; }
function vMots() {
  const ws = getWS(), nl = ALLW.filter(m => learned(m.k, ws)).length, v = getVocab();
  V.innerHTML = band('Vocabulaire', `${nl} mots appris sur ${ALLW.length}. Choisis un thème pour enrichir ton vocabulaire.`,
    `<div class="bar" style="margin-top:14px;background:rgba(255,255,255,.18)"><i style="width:${nl / ALLW.length * 100}%;background:var(--hl)"></i></div>`)
  + `<main><div class="card lift"><div class="row"><div class="grow"><h3>Mon carnet</h3><span class="small muted">${plural(v.length, 'mot gardé', 'mots gardés')} : tes mots difficiles et ceux que tu as ajoutés.</span></div></div>
    <div class="row" style="margin-top:12px"><a class="btn grow" href="#carnet">${IC.book}Ouvrir</a><a class="btn pri grow" href="#entrainement">${IC.pen}S'entraîner</a></div></div>
    <div class="sec"><h2>Les thèmes</h2></div>
    <div class="card list" style="padding:4px 16px">${THEMES.map(t => { const n = t.mots.filter(m => learned(t.id + ':' + m.w, ws)).length;
      return `<a class="item" href="#theme-${t.id}"><span style="width:44px;flex:none"><span class="chip ${n === t.mots.length ? 'ok' : ''}">${n}/${t.mots.length}</span></span>
      <span class="grow"><span class="t">${esc(t.titre)}</span><span class="s">${esc(t.desc)}</span><span class="bar" style="margin-top:8px;height:5px;display:block"><i style="width:${n / t.mots.length * 100}%"></i></span></span>${IC.chev}</a>`; }).join('')}</div></main>`;
}
const MODES = { cartes: ['Cartes', 'Lis le mot, devine son sens, puis retourne la carte.'], sens: ['Quiz du sens', 'Lis la définition et trouve le bon mot.'], syn: ['Synonymes et contraires', 'Trouve le mot de même sens ou de sens contraire.'], ecrire: ['Écrire les mots', 'Écoute le mot et écris-le sans faute.'] };
function vTheme(id) {
  const t = THEMES.find(x => x.id === id); if (!t) return go('mots');
  const ws = getWS(), n = t.mots.filter(m => learned(t.id + ':' + m.w, ws)).length;
  V.innerHTML = fbar(t.titre, 'mots', `<span class="chip ${n === t.mots.length ? 'ok' : ''}">${n}/${t.mots.length} appris</span>`) + `<main style="padding-top:4px">
    <p class="muted" style="margin:0 4px 10px">${esc(t.desc)}</p>
    <div class="modes">${Object.entries(MODES).map(([k, [l, d]]) => `<a class="mode" href="#jeu-${t.id}-${k}"><b>${l}</b><span>${d}</span></a>`).join('')}</div>
    <div class="sec"><h2>Les ${t.mots.length} mots</h2></div>
    <div class="card list" style="padding:4px 16px">${t.mots.map((m, i) => { const x = ws[t.id + ':' + m.w];
      return `<button class="item" data-act="wordSheet" data-k="${esc(t.id + ':' + m.w)}"><span class="dot ${learned(t.id + ':' + m.w, ws) ? 'full' : x ? 'half' : ''}"></span>
      <span class="grow"><span class="t">${esc(m.w)} <span class="small muted" style="font-weight:400">${esc(m.n)}</span></span><span class="s">${esc(m.d)}</span></span>${IC.chev}</button>`; }).join('')}</div></main>`;
}
function wordCard(m) {
  const row = (l, v) => v ? `<div class="wrow"><span>${l}</span><div>${esc(v)}</div></div>` : '';
  return `<div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div class="grow"><div class="head" style="font-size:28px;font-weight:800;color:var(--ink)">${esc(m.w)}</div><div class="small muted">${esc(m.n)}</div></div>
    <button class="iconBtn" style="background:var(--inkSoft);color:var(--ink);margin:0" data-act="sayW" data-w="${esc(m.w)}" aria-label="Écouter">${IC.speaker}</button></div>
    <p style="font-size:18px;margin:12px 0">${esc(m.d)}</p><div class="ruleBox" style="margin:0 0 12px"><i>${esc(m.e)}</i></div>
    ${row('Synonymes', m.s)}${row('Contraires', m.c)}${row('Même famille', m.f)}`;
}
function wordSheet(k) {
  const m = ALLW.find(x => x.k === k) || motDuJour(); const has = inCarnet(m.w);
  openModal(wordCard(m) + `<div class="row" style="margin-top:16px"><button class="grow" data-act="closeModal">Fermer</button>
    <button class="pri grow" data-act="addW" data-k="${esc(m.k)}" ${has ? 'disabled' : ''}>${has ? 'Déjà dans ton carnet' : IC.plus + 'Garder dans mon carnet'}</button></div>`);
}
function addW(b) {
  const m = ALLW.find(x => x.k === b.dataset.k); if (!m || inCarnet(m.w)) return;
  const v = getVocab(); v.unshift({ w: m.w, d: m.d, e: m.e, ok: 0, ko: 0 }); saveVocab(v);
  b.disabled = true; b.textContent = 'Ajouté à ton carnet';
}
let game = null;
function vGame(arg) {
  const cut = arg.lastIndexOf('-'), t = THEMES.find(x => x.id === arg.slice(0, cut)), mode = arg.slice(cut + 1);
  if (!t || !MODES[mode]) return go('mots');
  const ws = getWS(), ms = t.mots.map(m => ({ ...m, k: t.id + ':' + m.w }));
  const pool = shuffle(ms).sort((a, b) => (learned(a.k, ws) ? 1 : 0) - (learned(b.k, ws) ? 1 : 0)).slice(0, 10);
  let items;
  if (mode === 'sens') items = pool.map(m => ({ m, ask: m.d, ans: m.w, opts: shuffle([m.w, ...shuffle(ms.filter(x => x.w !== m.w)).slice(0, 3).map(x => x.w)]) }));
  else if (mode === 'syn') items = shuffle(ms.filter(m => m.s || m.c)).slice(0, 10).map(m => {
    const type = m.s && m.c ? (Math.random() < 0.5 ? 's' : 'c') : m.s ? 's' : 'c', ans = first(m[type]);
    const bad = new Set([ans, m.w, ...(m.s || '').split(',').map(x => x.trim()), ...(m.c || '').split(',').map(x => x.trim())]);
    const list = x => [...(x.s || '').split(','), ...(x.c || '').split(',')].map(y => y.trim()).filter(Boolean);
    const mine = new Set(list(m));
    // On écarte les mots trop proches du sens demandé, pour qu'il n'y ait qu'une bonne réponse.
    const others = shuffle(ms.filter(x => x.w !== m.w && !mine.has(x.w) && !list(x).includes(m.w) && !list(x).some(y => mine.has(y))).map(x => first(x.s) || first(x.c) || x.w)).filter(x => x && !bad.has(x));
    return { m, type, ask: type === 's' ? `Quel mot a le même sens que « ${m.w} » ?` : `Quel mot est le contraire de « ${m.w} » ?`, ans, opts: shuffle([ans, ...[...new Set(others)].slice(0, 3)]) };
  });
  else items = pool.map(m => ({ m }));
  game = { t, mode, items, i: 0, ok: 0, step: 0 };
  V.innerHTML = fbar(MODES[mode][0], 'theme-' + t.id, `<span class="chip" id="gCount"></span>`) + `<main style="padding-top:4px"><p class="muted" style="margin:0 4px 10px">${esc(t.titre)} · ${MODES[mode][1]}</p><div class="card" id="gBox"></div></main>`;
  drawGame();
}
function drawGame() {
  const g = game, box = $('gBox'), it = g.items[g.i];
  $('gCount').textContent = it ? `${g.i + 1}/${g.items.length}` : 'Terminé';
  if (!it) {
    box.innerHTML = `<div class="row" style="flex-wrap:nowrap">${grade(g.ok, g.items.length)}<div class="grow"><div class="appr">${g.ok === g.items.length ? 'Parfait !' : g.ok >= g.items.length * 0.7 ? 'Très bien !' : 'Continue !'}</div>
      <p class="small muted">${g.mode === 'cartes' ? 'Mots que tu connaissais.' : 'Bonnes réponses.'} Les mots ratés reviendront en priorité.</p></div></div>
      <div class="stack" style="margin-top:12px"><a class="btn pri wide" href="#jeu-${g.t.id}-${g.mode}" data-act="replay">${IC.replay}Rejouer</a><a class="btn wide" href="#theme-${g.t.id}">Retour au thème</a></div>`;
    return;
  }
  const ticks = `<div class="ticks">${g.items.map((_, k) => `<i class="${k < g.i ? 'd' : k === g.i ? 'c' : ''}"></i>`).join('')}</div>`;
  if (g.mode === 'cartes') {
    box.innerHTML = ticks + `<div class="fcard"><div class="head" style="font-size:30px;font-weight:800;color:var(--ink)">${esc(it.m.w)}</div><div class="small muted">${esc(it.m.n)}</div>
      <button class="ghost" data-act="sayW" data-w="${esc(it.m.w)}" style="margin-top:6px">${IC.speaker}Écouter</button></div>
      <div id="gBack" hidden></div><button class="pri wide" data-act="gFlip" id="gFlip" style="margin-top:12px">Voir la définition</button>`;
    return;
  }
  if (g.mode === 'ecrire') {
    box.innerHTML = ticks + `<div style="text-align:center"><button class="play" data-act="sayW" data-w="${esc(it.m.w)}" aria-label="Écouter le mot" style="margin:6px auto 0">${IC.speaker}</button></div>
      <div class="ruleBox" style="margin-top:16px"><span class="small muted">Indice</span><br>${esc(it.m.d)}</div>
      <label class="f" for="gIn">Ta réponse</label><input type="text" id="gIn" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" data-gramm="false" writingsuggestions="false">
      <div id="gFb"></div><button class="pri wide" style="margin-top:14px" data-act="gCheck" id="gBtn">Vérifier</button>`;
    speak([it.m.w], 0.8); $('gIn').focus();
    $('gIn').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('gBtn').click(); } };
    return;
  }
  box.innerHTML = ticks + `<p class="q" style="font-size:19px">${esc(it.ask)}</p><div class="opts">${it.opts.map((o, k) => `<button data-act="gAns" data-k="${k}">${esc(o)}</button>`).join('')}</div><div id="gFb"></div>`;
}
function gNextBtn() { return `<button class="pri wide" style="margin-top:12px" data-act="gNext">${game.i < game.items.length - 1 ? 'Suivant' : 'Voir mon résultat'}</button>`; }
function gAns(b) {
  const g = game, it = g.items[g.i]; if (g.step) return; g.step = 1;
  const k = +b.dataset.k, good = it.opts[k] === it.ans; if (good) g.ok++; record(it.m.k, good);
  document.querySelectorAll('#gBox .opts button').forEach(x => { x.disabled = true; if (it.opts[+x.dataset.k] === it.ans) x.classList.add('good'); else if (+x.dataset.k === k) x.classList.add('bad'); });
  const extra = g.mode === 'sens' ? `<i>${esc(it.m.e)}</i>` : `« ${esc(it.m.w)} » : ${esc(it.m.d)}`;
  $('gFb').innerHTML = `<div class="fb ${good ? 'good' : 'bad'}"><b>${good ? 'Bonne réponse !' : `La réponse était « ${esc(it.ans)} ».`}</b><br>${extra}</div>` + gNextBtn();
}
function gFlip() {
  const it = game.items[game.i], m = it.m, row = (l, v) => v ? `<div class="wrow"><span>${l}</span><div>${esc(v)}</div></div>` : '';
  $('gBack').hidden = false; $('gFlip').remove();
  $('gBack').innerHTML = `<p style="font-size:18px;margin:14px 0 10px">${esc(m.d)}</p><div class="ruleBox" style="margin:0 0 10px"><i>${esc(m.e)}</i></div>${row('Synonymes', m.s)}${row('Contraires', m.c)}
    <div class="row" style="margin-top:14px"><button class="grow" data-act="gKnow" data-v="0">À revoir</button><button class="pri grow" data-act="gKnow" data-v="1">${IC.check}Je savais</button></div>`;
}
function gKnow(b) { const good = b.dataset.v === '1'; if (good) game.ok++; record(game.items[game.i].m.k, good); game.i++; drawGame(); }
function gCheck() {
  const g = game, it = g.items[g.i];
  if (g.step) return gNext();
  const norm = x => x.trim().replace(/[’`]/g, "'"), a = norm($('gIn').value), good = a === norm(it.m.w);
  g.step = 1; if (good) g.ok++; record(it.m.k, good);
  $('gFb').innerHTML = `<div class="fb ${good ? 'good' : 'bad'}">${good ? `<b>Bravo, c'est juste !</b> ${esc(it.m.w)}` : `<span class="err">${esc(a || '(vide)')}</span> → <span class="fix">${esc(it.m.w)}</span>`}</div>`;
  $('gBtn').textContent = g.i < g.items.length - 1 ? 'Mot suivant' : 'Voir mon résultat';
}
function gNext() { game.i++; game.step = 0; drawGame(); }

/* ===================== Réglages ===================== */
function vSettings() {
  V.innerHTML = fbar('Réglages', 'accueil') + `<main style="padding-top:4px">
  <div class="card"><h3>Profil</h3><label class="f" for="sName">Prénom</label><input type="text" id="sName" value="${esc(cfg.name)}" maxlength="30">
    <label class="f">Classe</label><div class="seg">${CLASSES.map(c => `<button type="button" aria-pressed="${cfg.classe === c}" data-act="setClasse" data-v="${c}">${c}</button>`).join('')}</div></div>
  <div class="card"><h3>Voix</h3><label class="f" for="sRate">Vitesse de dictée</label><input type="range" id="sRate" min="0.55" max="1.1" step="0.05" value="${cfg.rate}">
    <label class="f">Répétitions</label><div class="seg">${[['complete', 'Complètes'], ['allegee', 'Allégées'], ['une', 'Une fois']].map(([k, l]) => `<button type="button" aria-pressed="${(cfg.rep || 'complete') === k}" data-act="setRep" data-v="${k}">${l}</button>`).join('')}</div>
    <p class="small muted" id="repHint" style="margin:6px 0 0">${REP_HINT[cfg.rep || 'complete']}</p>
    <label class="f">Vitesse d'écriture</label><div class="seg">${[['lente', 'Lente'], ['moyenne', 'Moyenne'], ['rapide', 'Rapide']].map(([k, l]) => `<button type="button" aria-pressed="${cfg.wspeed === k}" data-act="setWs" data-v="${k}">${l}</button>`).join('')}</div>
    <label class="switch" style="margin-top:8px">Clavier Dicta (sans correcteur ni suggestions)<input type="checkbox" id="sKb" ${cfg.kb ? 'checked' : ''}></label>
    <label class="switch" style="margin-top:8px">Petites vibrations du clavier<input type="checkbox" id="sVib" ${cfg.vib !== false ? 'checked' : ''}></label>
    <label class="f">Disposition du clavier Dicta</label><div class="seg">${[['azerty', 'AZERTY'], ['qwerty', 'QWERTY']].map(([k, l]) => `<button type="button" aria-pressed="${(cfg.kbLayout || 'azerty') === k}" data-act="setKl" data-v="${k}">${l}</button>`).join('')}</div>
    <button class="wide" data-act="testVoice2">${IC.speaker}Tester la voix</button>
    <p class="small muted" id="voiceHelp" ${hasFrench ? 'hidden' : ''}>Aucune voix française trouvée : Paramètres › Système › Langues › Synthèse vocale, puis installe « Français (France) ».</p></div>
  <div class="card"><h3>Apparence</h3><div class="seg" style="margin-top:10px">${[['auto', 'Automatique'], ['light', 'Clair'], ['dark', 'Sombre']].map(([k, l]) => `<button type="button" aria-pressed="${cfg.theme === k}" data-act="setTheme" data-v="${k}">${l}</button>`).join('')}</div></div>
  <div class="card"><h3>Mes données</h3><p class="small muted">Tes progrès et ton carnet restent sur ce téléphone.</p><button class="danger wide" data-act="reset">${IC.trash}Effacer mes progrès</button></div>
  <p class="small muted" style="text-align:center">Dicta · version 0.12</p></main>`;
  $('sName').oninput = e => { cfg.name = e.target.value.trim(); saveCfg(); };
  $('sRate').oninput = e => { cfg.rate = +e.target.value; saveCfg(); };
  $('sKb').onchange = e => { cfg.kb = e.target.checked; saveCfg(); };
  $('sVib').onchange = e => { cfg.vib = e.target.checked; saveCfg(); if (cfg.vib) vib(15); };
}

/* ===================== Actions ===================== */
const ACT = {
  obNext() { if (ob === 1) { const n = $('obName'); cfg.name = n ? n.value.trim() : cfg.name; saveCfg(); } ob++; vWelcome(); },
  obClasse(b) { cfg.classe = b.dataset.v; saveCfg(); document.querySelectorAll('#obClasse button').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  testVoice() { speak([`Bonjour${cfg.name ? ' ' + cfg.name : ''}, bienvenue sur Dicta.`], cfg.rate); },
  obNoVoice() { $('obHelp').hidden = false; },
  obDone() { cfg.onboarded = true; saveCfg(); go('accueil'); },
  start: startRun,
  setMode(b) { cfg.exam = b.dataset.v === '1'; saveCfg(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('mHelp').textContent = cfg.exam ? "Comme le jour du BEPC : pas de pause ni de répétition à la demande." : 'Tu peux mettre en pause, faire répéter ou revenir en arrière.'; },
  setKl(b) { cfg.kbLayout = b.dataset.v; saveCfg(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  setRep(b) { cfg.rep = b.dataset.v; saveCfg(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); const h = $('repHint'); if (h) h.textContent = REP_HINT[cfg.rep]; },
  setWs(b) { cfg.wspeed = b.dataset.v; saveCfg(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  pause() { if (run.paused) { run.paused = false; playStep(); } else { run.paused = true; runTok++; stopVoice(); showWrite(0); say('En pause.'); upRun(); } },
  rep() { jump(run.i); },
  prev() { let i = run.i - 1; while (i > 0 && run.steps[i].k !== 'groupe' && run.steps[i].k !== 'phrase') i--; jump(i); },
  skip() { jump(run.i + 1); },
  finish() { correct(); },
  addWrong(b) {
    const v = getVocab(); let k = 0;
    result.wrong.forEach(w => { if (!v.some(x => x.w.toLowerCase() === w.toLowerCase())) { v.unshift({ w, d: '', e: `Mot raté dans « ${result.d.titre} »`, ok: 0, ko: 1 }); k++; } });
    saveVocab(v); b.disabled = true; b.textContent = k ? `${plural(k, 'mot ajouté', 'mots ajoutés')} au carnet` : 'Déjà dans ton carnet';
  },
  answer(b) { answer(+b.dataset.k); },
  readRule() { const r = rq.r; speak([r.titre + '.', plain(r.bref), ...r.explication.map(plain), 'Le truc : ' + plain(r.truc), 'À retenir : ' + plain(r.retenir)], cfg.rate, 500); },
  quizNext() { rq.i++; rq.answered = false; drawQuiz(); },
  quizAgain() { rq.i = 0; rq.ok = 0; rq.answered = false; drawQuiz(); },
  goTrain() { go('entrainement'); },
  addWord: addWordSheet,
  closeModal,
  closeM() { closeModal(); },
  cCut() { const t = $('cTexte').value.trim(); if (!t) return toast("Ajoute d'abord le texte."); $('cCutT').value = autoCut(cleanOcr(t)); $('cCutT').oninput(); },
  cSave() { saveMine(); },
  cDel(b) { openModal(`<h2>Supprimer cette dictée ?</h2><p>Le texte et ta dernière copie seront effacés.</p><div class="row" style="gap:10px;margin-top:14px"><button class="wide" data-act="closeM">Annuler</button><button class="pri wide danger" data-act="cDelYes" data-id="${esc(b.dataset.id)}">Supprimer</button></div>`); },
  jDl(b) { jourTelecharger(b); },
  jDel(b) { openModal(`<h2>Supprimer cette dictée ?</h2><p>Elle sera retirée de ton téléphone. Tu pourras la retélécharger tant qu'elle est dans la liste des 30 dernières.</p><div class="row" style="gap:10px;margin-top:14px"><button class="wide" data-act="closeM">Annuler</button><button class="pri wide danger" data-act="jDelYes" data-id="${esc(b.dataset.id)}">Supprimer</button></div>`); },
  async jDelYes(b) { await jourSupprimer(b.dataset.id); closeModal(); toast('Dictée supprimée.'); go('dictees'); },
  cDelYes(b) { const id = b.dataset.id; S.set('mine', getMine().filter(x => x.id !== id)); const cp = getCopies(); delete cp[id]; S.set('copies', cp); const be = getBest(); delete be[id]; S.set('best', be); loadMine(); closeModal(); toast('Dictée supprimée.'); go('dictees'); },
  seeF(b, e) { e.preventDefault(); const f = $('f' + b.dataset.n); if (!f) return; f.scrollIntoView({ behavior: 'smooth', block: 'center' }); f.classList.remove('flashF'); void f.offsetWidth; f.classList.add('flashF'); },
  quitRun() { closeModal(); go('dictees'); },
  scrim(b, e) { if (e.target === b) closeModal(); },
  sayWord(b) { speak([getVocab()[+b.dataset.i].w], 0.85); },
  delWord(b) {
    const v = getVocab(), i = +b.dataset.i, [x] = v.splice(i, 1); saveVocab(v); drawVocab();
    toast(`« ${x.w} » supprimé.`, () => { const v2 = getVocab(); v2.splice(i, 0, x); saveVocab(v2); drawVocab(); });
  },
  sayTr() { speak([getVocab()[tr.i].w], 0.8); },
  trCheck,
  wordSheet(b) { wordSheet(b.dataset.k); },
  sayW(b) { speak([b.dataset.w], 0.85); },
  addW,
  gAns, gFlip, gKnow, gCheck, gNext,
  replay(b, e) { e.preventDefault(); go(b.getAttribute('href').slice(1)); },
  setClasse(b) { cfg.classe = b.dataset.v; saveCfg(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  setTheme(b) { cfg.theme = b.dataset.v; saveCfg(); applyTheme(); b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  testVoice2() { speak(['Voici la voix de ta dictée. Virgule.'], cfg.rate); },
  reset() {
    openModal(`<h2>Effacer tes progrès ?</h2><p>Tes notes, tes règles maîtrisées, ta série et ton carnet seront effacés. Tu ne pourras pas revenir en arrière.</p>
      <div class="row"><button class="grow" data-act="closeModal">Annuler</button><button class="danger grow" data-act="resetYes">Effacer</button></div>`);
  },
  resetYes() { ['best', 'rules', 'vocab', 'day', 'days', 'last', 'copies'].forEach(k => { try { localStorage.removeItem('dicta.' + k); } catch (e) {} }); closeModal(); toast('Progrès effacés.'); }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const f = ACT[b.dataset.act]; if (f) f(b, e);
});

route();
jourMaj(true);
}
