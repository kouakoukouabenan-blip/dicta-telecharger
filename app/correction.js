/* Dicta : correction expliquée, mot par mot.
   Pour chaque faute, on cherche ce qui ne va pas exactement (lettre, accent, majuscule, accord,
   terminaison de verbe, homophone, ponctuation) et on l'explique avec les mots de la dictée,
   comme le ferait un professeur au tableau, avec une astuce pour vérifier.
   Fonctions publiques : alignCopy(ref, got) et explainFault(o, ref). */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const bare = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const low = t => t.toLowerCase();
  const isP = t => /^[«,.;:!?]$/.test(t);
  const B = t => `<b>${esc(t)}</b>`;           // mot en gras
  const Q = t => `« ${esc(t)} »`;              // mot entre guillemets
  const QB = t => `« <b>${esc(t)}</b> »`;

  /* ---------- Distance entre deux mots, pour ne pas comparer des mots sans rapport ---------- */
  function lev(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  const HOMO = [['a', 'à'], ['et', 'est', 'es', 'ai'], ['ou', 'où'], ['son', 'sont'], ['ces', 'ses', "c'est", "s'est", 'sait', 'sais'], ['leur', 'leurs'], ['quand', 'quant', "qu'en"],
    ['on', 'ont', "on n'"], ['ce', 'se'], ['la', "l'a", "l'as", 'là'], ['peu', 'peut', 'peux'], ['mes', 'mais', 'met', 'mets'], ['ni', "n'y"], ['sans', "s'en", "c'en"], ['dans', "d'en"],
    ['si', "s'y"], ['quel', 'quelle', 'quels', 'quelles', "qu'elle", "qu'elles"], ['ma', "m'a"], ['ta', "t'a"], ['près', 'prêt', 'prête', 'prêts', 'prêtes'], ['tout', 'tous', 'toute', 'toutes'], ['même', 'mêmes'],
    ['du', 'dû'], ['des', 'dès'], ['au', 'aux', 'aux', 'eau', 'haut'], ['vend', 'vent', 'vends'], ['sert', 'sers', 'serre'], ['sur', 'sûr'], ['mur', 'mûr'], ['ça', 'sa'], ['cet', 'cette', 'sept'], ['vers', 'vert', 'verre', 'ver'], ['fois', 'foie', 'foi'], ['mer', 'mère', 'maire'], ['cour', 'cours', 'court', 'courent'],
    ['voix', 'voie', 'vois', 'voit'], ['fin', 'faim', 'feint'], ['plus tôt', 'plutôt'], ['quoi que', 'quoique'], ['davantage', "d'avantage"], ['plein', 'plain'], ['cent', 'sang', 'sans', 'sent'], ['pain', 'pin', 'peint']];
  const homoSet = (a, b) => HOMO.find(s => s.includes(low(a)) && s.includes(low(b)));
  function similar(e, g) {
    if (isP(e) || isP(g)) return isP(e) && isP(g) ? 0.6 : 0;
    if (bare(e) === bare(g)) return 1;
    if (homoSet(e, g)) return 0.95;
    const a = bare(e).replace(/['-]/g, ''), b = bare(g).replace(/['-]/g, '');
    if (a === b) return 0.95;
    const d = lev(a, b), L = Math.max(a.length, b.length);
    // même début de mot (radical) : très probablement le même mot mal écrit
    const pre = (() => { let k = 0; while (k < a.length && k < b.length && a[k] === b[k]) k++; return k; })();
    let s = 1 - d / L;
    if (pre >= 3 || (pre >= 2 && L <= 5)) s += 0.2; else if (pre >= 2) s += 0.15;
    return s;
  }

  // orthographes acceptées toutes les deux (rectifications de 1990, variantes)
  const VARIANT = (e, g) => { const a = low(e), b = low(g); return a !== b && (a.replace(/aie/g, 'aye') === b || b.replace(/aie/g, 'aye') === a || a.replace(/î/g, 'i') === b && /(aît|oît|aîtr)/.test(a)); };
  /* ---------- Alignement de la copie sur le texte ---------- */
  function alignCopy(a, b) {
    const n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
      L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const out = []; let i = 0, j = 0, del = [], ins = [];
    const flush = () => {
      if (!del.length && !ins.length) return;
      // mots collés ou séparés : « grand mère » / « grand-mère », « l aube » / « l'aube », « au dessus » / « au-dessus »
      const glue = (x, y) => bare(x + y).replace(/['-]/g, '');
      for (let x = 0; x < del.length; x++) {
        const e = del[x].t; if (isP(e)) continue;
        for (let y = 0; y + 1 < ins.length; y++) {
          if (isP(ins[y]) || isP(ins[y + 1])) continue;
          if (glue(ins[y], ins[y + 1]) === bare(e).replace(/['-]/g, '') && /['-]/.test(e)) { ins.splice(y, 2, ins[y] + ' ' + ins[y + 1]); break; }
        }
      }
      // Appariement des mots oubliés et des mots écrits par ressemblance (programmation dynamique).
      const D = del.length, I = ins.length, S = Array.from({ length: D + 1 }, () => new Float32Array(I + 1)), P = Array.from({ length: D + 1 }, () => new Int8Array(I + 1));
      for (let x = D - 1; x >= 0; x--) for (let y = I - 1; y >= 0; y--) {
        const sim = similar(del[x].t, ins[y]), take = sim >= 0.45 ? S[x + 1][y + 1] + sim : -1;
        const best = Math.max(take, S[x + 1][y], S[x][y + 1]);
        S[x][y] = best; P[x][y] = best === take ? 0 : best === S[x + 1][y] ? 1 : 2;
      }
      let x = 0, y = 0;
      while (x < D || y < I) {
        if (x < D && y < I && P[x][y] === 0) { out.push({ t: 'sub', e: del[x].t, g: ins[y], at: del[x].at }); x++; y++; }
        else if (x < D && (y === I || P[x][y] === 1)) { out.push({ t: 'miss', e: del[x].t, at: del[x].at }); x++; }
        else { out.push({ t: 'extra', g: ins[y], at: x < D ? del[x].at : (del.length ? del[D - 1].at + 1 : i) }); y++; }
      }
      del = []; ins = [];
    };
    while (i < n || j < m) {
      if (i < n && j < m && a[i] === b[j]) { flush(); out.push({ t: 'ok', e: a[i], at: i }); i++; j++; }
      else if (j < m && (i === n || L[i][j + 1] >= L[i + 1][j])) ins.push(b[j++]);
      else { del.push({ t: a[i], at: i }); i++; }
    }
    flush();
    out.forEach(o => {
      const tok = o.e || o.g;
      if (o.t === 'sub' && VARIANT(o.e, o.g)) { o.variant = true; o.w = 0; return; }
      o.w = o.t === 'ok' ? 0 : isP(tok) ? 0.5
        : (o.t === 'sub' && (bare(o.e) === bare(o.g) || bare(o.e).replace(/['-]/g, '') === bare(o.g).replace(/['\s-]/g, ''))) ? 0.5 : 1;
    });
    return out;
  }

  /* ---------- Contexte dans le texte de la dictée ---------- */
  const END = /^[.!?]$/;
  function sentenceOf(ref, at) {
    let s = at; while (s > 0 && !END.test(ref[s - 1])) s--;
    let e = at; while (e < ref.length - 1 && !END.test(ref[e])) e++;
    return { s, e };
  }
  // « j'ai » compte pour deux mots : « j' » et « ai »
  const parts = t => { const m = /^((?:\p{L}+'){1,2})(.+)$/u.exec(t); return m ? [m[1], m[2]] : [t]; };
  const wordsBefore = (ref, at, k = 6) => { const { s } = sentenceOf(ref, at); const r = []; for (let i = at - 1; i >= s && r.length < k; i--) if (!isP(ref[i])) parts(ref[i]).reverse().forEach(t => r.push({ t, i })); return r.slice(0, k); };
  const wordsAfter = (ref, at, k = 4) => { const { e } = sentenceOf(ref, at); const r = []; for (let i = at + 1; i <= e && r.length < k; i++) if (!isP(ref[i])) r.push({ t: ref[i], i }); return r; };
  const startsSentence = (ref, at) => { let i = at - 1; while (i >= 0 && ref[i] === '«') i--; return i < 0 || END.test(ref[i]) || (ref[i] === ':' && ref[i + 1] === '«'); };
  // petit extrait de la phrase autour du mot, avec le mot remplacé si besoin
  const exq = (ref, at, repl, span) => '« ' + excerpt(ref, at, repl, span).replace(/[.]$/, '') + ' »';
  function excerpt(ref, at, repl, span = 3) {
    const { s, e } = sentenceOf(ref, at), a = Math.max(s, at - span), b = Math.min(e, at + span);
    let q = 0; const out = [];
    for (let i = a; i <= b; i++) { let t = ref[i] === '«' ? (q++ % 2 ? '»' : '«') : ref[i]; if (i === at && repl != null) t = repl; out.push(i === at ? `<b>${esc(t)}</b>` : esc(t)); }
    return (a > s ? '… ' : '') + out.join(' ').replace(/ ((?:<b>)?[,.])/g, '$1').replace(/ ((?:<b>)?[;:!?»])/g, '&nbsp;$1').replace(/« /g, '«&nbsp;') + (b < e ? ' …' : '');
  }

  const DET_PL = /^(les|des|ces|mes|tes|ses|nos|vos|leurs|plusieurs|quelques|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|cinquante|cent|mille|aux|certains|certaines|tous|toutes|nombreux|nombreuses|de|d')$/i;
  const DET_SG = /^(le|la|l'|un|une|ce|cet|cette|mon|ma|ton|ta|son|sa|notre|votre|leur|du|au|chaque)$/i;
  const DET_F = /^(la|une|cette|ma|ta|sa|chaque)$/i;
  const PRON = { je: '1s', "j'": '1s', tu: '2s', il: '3s', elle: '3s', on: '3s', nous: '1p', vous: '2p', ils: '3p', elles: '3p' };
  const AUX_AVOIR = /^(a|ai|as|avons|avez|ont|avait|avais|avions|aviez|avaient|aura|aurai|auras|aurons|aurez|auront|aurait|auraient|eu|eut|eurent|ayant)$/i;
  const AUX_ETRE = /^(est|es|suis|sommes|êtes|sont|était|étais|étions|étiez|étaient|sera|serai|seras|serons|serez|seront|serait|seraient|été|fut|furent|étant)$/i;
  const PREPO = /^(à|de|d'|pour|sans|par|avant|après)$/i;
  const SEMI = /^(va|vais|vas|allons|allez|vont|allait|allaient|doit|dois|doivent|devait|devaient|peut|peux|peuvent|pouvait|pouvaient|veut|veux|veulent|voulait|voulaient|faut|fallait|fait|font|faisait|aime|aiment|aimait|sait|savent|savait|laisse|laissent|vient|viennent|venait|voit|voient|entend|entendent|ose|osent|préfère|semble|semblent|souhaite|espère|pense|commence|continue|cherche|apprend|réussit|essaie|recommence)$/i;

  // groupe sujet le plus proche avant le mot (pour expliquer un accord)
  function findSubject0(ref, at) {
    const bw = wordsBefore(ref, at, 10);
    for (let k = 0; k < bw.length; k++) {
      const t = low(bw[k].t);
      if (PRON[t]) return { at: bw[k].i, txt: bw[k].t.replace(/'$/, 'e'), pers: PRON[t] };
      if (/^\p{Lu}/u.test(bw[k].t) && !startsSentence(ref, bw[k].i) && !DET_SG.test(t) && !DET_PL.test(t)) return { at: bw[k].i, txt: bw[k].t, pers: '3s', proper: true };
      if (t === 'qui' && bw[k + 1]) { const n = bw[k + 1], d = bw[k + 2]; return { at: bw[k].i, txt: (d && (DET_PL.test(d.t) || DET_SG.test(d.t)) ? d.t + ' ' : '') + n.t, pers: /s$|x$/.test(n.t) || (d && DET_PL.test(d.t)) ? '3p' : '3s', qui: true }; }
      const grp = () => { const w = [bw[k].t]; for (let x = k - 1; x >= 0 && w.length < 3; x--) { if (AUX_AVOIR.test(bw[x].t) || AUX_ETRE.test(bw[x].t) || /^(se|s'|ne|n'|qui|que|qu'|du|des|de|d'|au|aux|à|en|dans|sur|sous|avec|pour)$/i.test(bw[x].t)) break; w.push(bw[x].t); } return w.join(' ').replace(/' /g, "'"); };
      if (/^(des|du)$/i.test(t) && bw[k + 2] && (DET_PL.test(bw[k + 2].t) || DET_SG.test(bw[k + 2].t))) continue; // complément du nom : les rires des enfants
      if (DET_PL.test(t) && !/^(de|d')$/i.test(t) && bw[k - 1]) return { at: bw[k].i, txt: grp(), pers: '3p' };
      if (DET_SG.test(t) && bw[k - 1] && !/^(au|du)$/i.test(t)) return { at: bw[k].i, txt: grp(), pers: '3s', fem: DET_F.test(t) };
      if (k === bw.length - 1 && /^\p{Lu}/u.test(bw[k].t) && (!startsSentence(ref, bw[k].i) || !(DET_SG.test(t) || DET_PL.test(t) || PRON[t] || INVAR.test(t) || /^(quand|lorsque|si|mais|puis|alors|ici|là|chaque|dans|sur|sous|avec|en|à|au|aux|pour|par|ce|cet|il|on|ensuite|comme|depuis|pendant|cependant|pourtant|enfin|soudain|aujourd'hui|demain|hier)$/i.test(t)))) return { at: bw[k].i, txt: bw[k].t, pers: '3s', proper: true };
    }
    return null;
  }
  function findSubject(ref, at, wantPl) {
    let pos = at, first = null;
    for (let n = 0; n < 4; n++) {
      const c = findSubject0(ref, pos); if (!c) break;
      if (!first) first = c;
      if (wantPl == null || /p$/.test(c.pers) === wantPl) return c;
      if (c.at >= pos) break; pos = c.at;
    }
    return first;
  }
  // déterminant ou nom qui commande l'accord d'un nom ou d'un adjectif
  function findNounHead(ref, at) {
    const bw = wordsBefore(ref, at, 4);
    for (let k = 0; k < bw.length; k++) {
      const t = low(bw[k].t);
      if (DET_PL.test(t) || DET_SG.test(t)) return { det: bw[k].t, pl: DET_PL.test(t) && !/^(de|d')$/i.test(t) ? true : DET_SG.test(t) ? false : null, fem: DET_F.test(t), k };
    }
    return null;
  }
  const BASE_PERS = { '1s': 'je', '2s': 'tu', '3s': 'il / elle', '1p': 'nous', '2p': 'vous', '3p': 'ils / elles' };

  /* ---------- Différence lettre à lettre ---------- */
  function charOps(e, g) { // opérations pour passer de g (écrit) à e (attendu)
    const a = [...e], b = [...g], n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const ops = []; let i = 0, j = 0;
    while (i < n || j < m) {
      if (i < n && j < m && a[i] === b[j]) { ops.push({ o: '=', c: a[i] }); i++; j++; }
      else if (j < m && (i === n || L[i][j + 1] >= L[i + 1][j])) { ops.push({ o: '+', c: b[j] }); j++; } // lettre en trop dans la copie
      else { ops.push({ o: '-', c: a[i] }); i++; }                                                      // lettre manquante
    }
    return ops;
  }
  function markWords(e, g) {
    const ops = charOps(e, g);
    const gh = ops.filter(x => x.o !== '-').map(x => x.o === '+' ? `<mark class="lx">${esc(x.c)}</mark>` : esc(x.c)).join('');
    const eh = ops.filter(x => x.o !== '+').map(x => x.o === '-' ? `<mark class="lv">${esc(x.c)}</mark>` : esc(x.c)).join('');
    return { gh, eh };
  }
  function describeLetters(e, g) {
    const ops = charOps(low(e), low(g)), miss = [], extra = [], swaps = [];
    for (let k = 0; k < ops.length; k++) {
      const o = ops[k], n = ops[k + 1];
      if (o.o === '+' && n && n.o === '-') { swaps.push([o.c, n.c]); k++; }
      else if (o.o === '-' && n && n.o === '+') { swaps.push([n.c, o.c]); k++; }
      else if (o.o === '-') miss.push(o.c); else if (o.o === '+') extra.push(o.c);
    }
    const L = x => x === ' ' ? 'une espace' : x === '-' ? 'le trait d’union' : x === "'" ? 'l’apostrophe' : `la lettre ${B(x)}`;
    const parts = [];
    if (miss.length) parts.push(miss.length === 1 ? `il manque ${L(miss[0])}` : `il manque les lettres ${miss.map(B).join(', ')}`);
    if (extra.length) parts.push(extra.length === 1 ? `${L(extra[0])} est en trop` : `les lettres ${extra.map(B).join(', ')} sont en trop`);
    swaps.forEach(([w, r]) => parts.push(`tu as écrit ${B(w)} au lieu de ${B(r)}`));
    return { parts, miss, extra, swaps };
  }

  /* ---------- Explications par sorte de faute ---------- */
  const nb = h => h == null ? h : String(h).replace(/« /g, '«&nbsp;').replace(/ »/g, '&nbsp;»').replace(/ ([:;!?])(?=\s|$|<)/g, '&nbsp;$1');
  const R = (cat, rule, expl, tip) => ({ cat, rule, expl: nb(expl), tip: nb(tip) });

  function explainPunct(o, ref) {
    const e = o.e, g = o.g, NAME = { ',': 'la virgule', '.': 'le point', ';': 'le point-virgule', ':': 'les deux-points', '?': "le point d'interrogation", '!': "le point d'exclamation", '«': 'les guillemets' };
    if (o.t === 'extra') return R('Ponctuation en trop', null, `Tu as ajouté ${NAME[g] || Q(g)} alors que le professeur ne l'a pas dicté ici.`, "En dictée, la ponctuation est toujours dite à voix haute (« virgule », « point »…). N'en ajoute pas d'autre.");
    const why = (() => {
      const { s } = sentenceOf(ref, o.at), before = ref.slice(s, o.at).filter(t => !isP(t));
      if (e === '.') return R('Ponctuation', 'points', `Il faut un point : la phrase se termine ici. ${(() => { const nx = ref.slice(o.at + 1).find(t => !isP(t)); return nx ? `Après le point, la phrase suivante commence par une majuscule (${B(nx)}).` : 'C’est le point final de la dictée : il ne faut jamais l’oublier.'; })()}`, 'Le professeur dit « point » à la fin de chaque phrase, et « point final » à la fin du texte.');
      if (e === '?') return R('Ponctuation', 'points', "Il faut un point d'interrogation : la phrase pose une question.", null);
      if (e === '!') return R('Ponctuation', 'points', `Il faut un point d'exclamation : la phrase exprime un sentiment fort (joie, surprise, colère) : ${excerpt(ref, o.at, null, 4)}`, null);
      if (e === ':') return R('Ponctuation', 'dialogue', `Il faut deux-points : ils annoncent une explication, une énumération ou des paroles. Ici : ${excerpt(ref, o.at, null, 5)}`, null);
      if (e === ';') return R('Ponctuation', 'virgule', 'Il faut un point-virgule : il sépare deux parties de phrase qui vont ensemble, avec une pause plus longue qu’une virgule.', null);
      if (e === '«') return R('Ponctuation', 'dialogue', 'Il faut des guillemets : ils encadrent les paroles de quelqu’un. On les ouvre « au début des paroles et on les ferme » à la fin.', 'Le professeur dit « ouvrez les guillemets » puis « fermez les guillemets ».');
      // virgule : on regarde sa place dans la phrase
      const commas = []; for (let i = s; i < ref.length && !END.test(ref[i]); i++) if (ref[i] === ',') commas.push(i);
      const k = commas.indexOf(o.at), next = ref[o.at + 1], prevC = commas[k - 1], nextC = commas[k + 1];
      const seg = (x, y) => ref.slice(x, y).filter(t => !isP(t)).join(' ');
      if (k === 0 && /^(lorsque|lorsqu'|quand|si|s'|comme|pendant|dès|bien|puisque|puisqu'|parce|tandis|alors|avant|après|depuis)$/i.test(before[0] || '') && before.length > 2) return R('Ponctuation', 'virgule', `Il faut une virgule après ${Q(seg(s, o.at))} : cette partie de phrase commence par ${QB(ref[s])} et indique quand, pourquoi ou à quelle condition. Placée en tête, elle est séparée de la suite par une virgule.`, 'Quand une phrase commence par « Lorsque…, Quand…, Pendant que…, Si… », on met une virgule avant la partie principale.');
      if (k === 0 && before.length <= 5 && !(nextC && nextC - o.at <= 4)) return R('Ponctuation', 'virgule', `Il faut une virgule après ${Q(seg(s, o.at))} : ce groupe est placé en tête de phrase, avant le sujet et le verbe. La virgule le sépare du reste.`, 'Quand une phrase commence par un complément de temps ou de lieu (« Le matin, », « Au loin, »), on met une virgule après.');
      if ((prevC != null && o.at - prevC <= 4) || (nextC != null && nextC - o.at <= 4)) {
        const a = prevC != null && o.at - prevC <= 4 ? prevC + 1 : o.at + 1, b = prevC != null && o.at - prevC <= 4 ? o.at : nextC;
        return R('Ponctuation', 'virgule', `Il faut une virgule : ${Q(seg(a, b))} est mis à part, entre deux virgules. On pourrait l'enlever et la phrase resterait correcte.`, 'Un mot ou un groupe « entre parenthèses » s’encadre de deux virgules.');
      }
      if (next && /^(et|ou|ni)$/i.test(ref[o.at + 2] || '') || commas.length >= 2) return R('Ponctuation', 'virgule', `Il faut une virgule : elle sépare les éléments d'une énumération : ${excerpt(ref, o.at, null, 4)}`, 'Dans une énumération, on met une virgule entre chaque élément, sauf devant le dernier s’il y a « et ».');
      return R('Ponctuation', 'virgule', `Il faut une virgule ici, dictée par le professeur : ${excerpt(ref, o.at, null, 4)}`, 'La virgule marque une petite pause dans la phrase.');
    })();
    if (o.t === 'sub') why.expl = `Tu as mis ${Q(g === '«' ? '« »' : g)} au lieu de ${Q(e === '«' ? '« »' : e)}. ` + why.expl;
    return why;
  }

  // Explication des homophones à partir de la forme attendue, avec le test de remplacement.
  function explainHomo(e, g, ref, at) {
    const le = low(e), ex = r => exq(ref, at, r && startsSentence(ref, at) ? r[0].toUpperCase() + r.slice(1) : r, 3);
    const H = {
      'a': ["C'est le verbe <b>avoir</b> (il a, elle a).", `Remplace par « avait » : ${ex('avait')} se dit, donc on écrit « a » sans accent.`, 'a'],
      'à': ["C'est une <b>préposition</b> (comme « dans », « vers »), pas le verbe avoir.", `Remplace par « avait » : ${ex('avait')} ne se dit pas, donc on écrit « à » avec un accent.`, 'a'],
      'et': ['C’est le mot de liaison <b>et</b>, qui relie deux mots ou deux groupes.', `Remplace par « et puis » : ${ex('et puis')} se dit, donc on écrit « et ».`, 'et'],
      'est': ['C’est le verbe <b>être</b> (il est).', `Remplace par « était » : ${ex('était')} se dit, donc on écrit « est ».`, 'et'],
      'ou': ['C’est <b>ou</b> qui marque un choix.', `Remplace par « ou bien » : ${ex('ou bien')} se dit, donc « ou » sans accent.`, 'ou'],
      'où': ['C’est <b>où</b> qui indique un lieu ou un moment.', `On ne peut pas dire « ou bien » ici : ${ex('ou bien')} ne veut rien dire, donc « où » avec un accent.`, 'ou'],
      'son': ['C’est le déterminant possessif <b>son</b> (à lui, à elle), devant un nom.', `Remplace par « mon » : ${ex('mon')} se dit, donc « son ».`, 'son'],
      'sont': ['C’est le verbe <b>être</b> au pluriel (ils sont).', `Remplace par « étaient » : ${ex('étaient')} se dit, donc « sont ».`, 'son'],
      'on': ['C’est le pronom sujet <b>on</b> (= quelqu’un, nous).', `Remplace par « il » : ${ex('il')} se dit, donc « on ».`, 'on-ont'],
      'ont': ['C’est le verbe <b>avoir</b> au pluriel (ils ont).', `Remplace par « avaient » : ${ex('avaient')} se dit, donc « ont ».`, 'on-ont'],
      'ce': ['<b>ce</b> est un déterminant devant un nom (ce jour) ou veut dire « cela ».', `Remplace par « cela » ou mets le nom au pluriel (ces) : si ça marche, c’est « ce ».`, 'ce-se'],
      'se': ['<b>se</b> fait partie d’un verbe pronominal (se lever, se ranger).', `Conjugue avec « je » : on dirait « me ». Si on peut dire « me », on écrit « se ».`, 'ce-se'],
      'ces': ['<b>ces</b> est le pluriel de « ce, cet, cette » : il montre des choses.', 'Mets au singulier : « ce, cet, cette » marche, donc « ces ».', 'ces'],
      'ses': ['<b>ses</b> veut dire « les siens, les siennes » : c’est un possessif.', 'Remplace par « mes » : si ça marche, c’est « ses ».', 'ces'],
      "c'est": ["<b>c'est</b> = « cela est ».", "Remplace par « cela est » ou « c'était » : si ça marche, c'est « c'est ».", 'ces'],
      "s'est": ["<b>s'est</b> fait partie d'un verbe pronominal au passé composé (il s'est levé).", "Conjugue avec « je » : on dirait « je me suis » : donc « s'est ».", 'ces'],
      'leur': ['<b>leur</b> devant un verbe veut dire « à eux » : il ne prend jamais de -s.', `Remplace par « lui » : ${ex('lui')} se dit, donc « leur » sans s.`, 'leur'],
      'leurs': ['<b>leurs</b> est un possessif devant un nom au pluriel (leurs vacances = les vacances à eux).', 'Le nom qui suit est au pluriel, donc « leurs » prend un -s.', 'leur'],
      'quand': ['<b>quand</b> indique le temps (= lorsque).', `Remplace par « lorsque » : ${ex('lorsque')} se dit, donc « quand » avec un d.`, 'quand'],
      'la': ['<b>la</b> est un déterminant (la ville) ou un pronom (je la vois).', 'Remplace par « le » ou « une » : si ça marche, c’est « la ».', 'la-la'],
      'là': ['<b>là</b> indique un lieu (= ici).', 'Remplace par « ici » : si ça marche, c’est « là » avec un accent.', 'la-la'],
      "l'a": ["<b>l'a</b> = « le » ou « la » + verbe avoir.", "Remplace par « l'avait » : si ça marche, c'est « l'a ».", 'la-la'],
      'peu': ['<b>peu</b> veut dire « pas beaucoup ».', 'Remplace par « beaucoup » : si ça marche, c’est « peu ».', 'peu'],
      'peut': ['<b>peut</b> est le verbe pouvoir (il peut).', 'Remplace par « pouvait » : si ça marche, c’est « peut ».', 'peu'],
      'mes': ['<b>mes</b> est un possessif (les miens).', 'Remplace par « tes » : si ça marche, c’est « mes ».', 'mes-mais'],
      'mais': ['<b>mais</b> marque une opposition.', 'Remplace par « cependant » : si ça marche, c’est « mais ».', 'mes-mais'],
      'ni': ['<b>ni</b> s’emploie dans une négation qui énumère (ni… ni…).', null, 'ni-ny'],
      "n'y": ["<b>n'y</b> = « ne » + « y » (là-bas).", null, 'ni-ny'],
      'sans': ['<b>sans</b> est une préposition (le contraire de « avec »).', 'Remplace par « avec » : si ça marche, c’est « sans ».', 'sans-sen'],
      'dans': ['<b>dans</b> indique un lieu ou un moment (à l’intérieur de).', null, 'dans-den'],
      'si': ['<b>si</b> marque une condition ou veut dire « tellement ».', null, 'si-sy'],
      'quel': ['<b>quel</b> est un déterminant qui s’accorde avec le nom.', null, 'quel'],
      'quelle': ['<b>quelle</b> est un déterminant qui s’accorde avec le nom féminin qui suit.', `Ici il accompagne ${B((wordsAfter(ref, at, 1)[0] || {}).t || 'le nom')}, féminin singulier : « quelle ».`, 'quel'],
      "qu'elle": ["<b>qu'elle</b> = « que » + « elle ».", "Remplace par « qu'il » : si ça marche, c'est « qu'elle ».", 'quel'],
      'ma': ['<b>ma</b> est un possessif devant un nom féminin.', 'Remplace par « ta » : si ça marche, c’est « ma ».', 'ma-ma'],
      "m'a": ["<b>m'a</b> = « me » + verbe avoir.", "Remplace par « m'avait » : si ça marche, c'est « m'a ».", 'ma-ma'],
      'près': ['<b>près</b> veut dire « à côté de », il est invariable.', null, 'pres-pret'],
      'prêt': ['<b>prêt</b> est un adjectif (= préparé), il s’accorde.', null, 'pres-pret'],
      'tout': ['<b>tout</b> s’accorde avec le nom qu’il accompagne : ici, masculin singulier.', null, 'tout'],
      'toute': ['<b>toute</b> s’accorde avec le nom féminin singulier qu’il accompagne.', `Ici : ${ex()}`, 'tout'],
      'tous': ['<b>tous</b> s’accorde avec le nom masculin pluriel qu’il accompagne.', null, 'tout'],
      'toutes': ['<b>toutes</b> s’accorde avec le nom féminin pluriel qu’il accompagne.', null, 'tout'],
      'même': ['Ici <b>même</b> veut dire « aussi » ou « en personne » : il ne prend pas de -s.', null, 'meme'],
      'dû': ['<b>dû</b> est le participe passé du verbe <b>devoir</b> (j’ai dû, ils ont dû) : il prend un accent circonflexe, pour ne pas le confondre avec le déterminant « du ».', `Remplace par « pu » (verbe pouvoir) : ${ex('pu')} se dit, donc c’est le verbe devoir : « dû ».`, null],
      'du': ['<b>du</b> est un déterminant (= de le) : pas d’accent.', null, null],
      'sûr': ['<b>sûr</b> veut dire « certain » : il prend un accent circonflexe.', null, null],
      'sur': ['<b>sur</b> indique une position (= dessus) : pas d’accent.', null, null],
      'mûr': ['<b>mûr</b> (un fruit prêt à manger) prend un accent circonflexe, au féminin aussi : mûre, mûres.', null, null],
      'ça': ['<b>ça</b> veut dire « cela » : il prend une cédille et un accent sur le a.', 'Remplace par « cela » : si ça marche, c’est « ça ».', null],
      'sa': ['<b>sa</b> est un possessif devant un nom féminin (sa maison).', 'Remplace par « ma » : si ça marche, c’est « sa ».', null],
      'faim': ['<b>faim</b> (avec a-i-m) est le besoin de manger : avoir faim.', 'Pense à « famine » ou « affamé » : on y retrouve le m.', null],
      'fin': ['<b>fin</b> veut dire la fin, le bout de quelque chose (ou « mince »).', null, null],
      'dès': ['<b>dès</b> avec un accent grave veut dire « à partir de », « depuis » : il indique un moment.', `Remplace par « depuis » : ${ex('depuis')} se dit, donc on écrit « dès ».`, null],
      'des': ['<b>des</b> sans accent est un déterminant, devant un nom au pluriel (des fruits).', `Mets au singulier : « un » ou « une » marche, donc on écrit « des ».`, null],
      'au': ['<b>au</b> = « à le » : il se met devant un nom masculin singulier.', `Le nom qui suit est au singulier, donc « au » sans x.`, null],
      'aux': ['<b>aux</b> = « à les » : il se met devant un nom au pluriel, et prend un -x.', `Ici le nom qui suit est au pluriel${wordsAfter(ref, at, 1)[0] ? ` (${B(wordsAfter(ref, at, 1)[0].t)})` : ''}, donc « aux » avec un x. Au singulier on dirait « au ».`, null],
      'vend': ['<b>vend</b> est le verbe <b>vendre</b> conjugué (elle vend). Le <b>vent</b> avec un t, c’est l’air qui souffle.', `Remplace par « vendait » : ${ex('vendait')} se dit, donc c’est le verbe : « vend », avec le d de vendre.`, null],
      'vent': ['<b>vent</b> est le nom (l’air qui souffle), avec un t comme dans « venteux ».', `On peut mettre « le » devant : c’est un nom, donc « vent ».`, null],
      'sert': ['<b>sert</b> est le verbe <b>servir</b> conjugué avec il / elle : terminaison -t.', `Le sujet est à la 3e personne (il / elle${(() => { const s = findSubject(ref, at); return s ? ' : ' + esc(s.txt) : ''; })()}) : au présent, les verbes comme servir font je sers, tu sers, il sert.`, null],
      'sers': ['<b>sers</b> est le verbe <b>servir</b> avec je ou tu : terminaison -s.', 'Je sers, tu sers, il sert : avec je et tu, -s ; avec il / elle, -t.', null]
    };
    // leur : pronom (devant un verbe) ou déterminant (devant un nom) ?
    if (le === 'leur' || le === 'leurs') {
      const prev = wordsBefore(ref, at, 1)[0], next = wordsAfter(ref, at, 1)[0];
      const pron = (prev && /^(je|j'|tu|il|elle|on|nous|vous|ils|elles|ne|n'|qui|les|la|le|me|te|se)$/i.test(prev.t)) || (next && (AUX_AVOIR.test(next.t) || AUX_ETRE.test(next.t)));
      if (pron) H.leur = ['Ici <b>leur</b> est un <b>pronom</b>, placé devant un verbe : il veut dire « à eux, à elles ». Ce pronom ne prend <b>jamais</b> de -s.', `Remplace par « lui » : ${ex('lui')} se dit, donc « leur » sans s.`, 'leur'];
      else if (le === 'leur') H.leur = [`Ici <b>leur</b> est un <b>déterminant</b> devant le nom ${B(next ? next.t : '')}, qui est au <b>singulier</b> : chacun a un seul ${esc(next ? next.t : 'objet')}. Le déterminant s’accorde avec le nom : singulier, donc pas de -s.`, `Remplace par « son » : ${ex('son')} se dit, donc c’est un déterminant au singulier : « leur ».`, 'leur'];
      else H.leurs = [`Ici <b>leurs</b> est un <b>déterminant</b> devant le nom ${B(next ? next.t : '')}, qui est au <b>pluriel</b> : il prend un -s comme le nom.`, `Remplace par « ses » : ${ex('ses')} se dit, donc « leurs » au pluriel.`, 'leur'];
    }
    // tout / tous : pronom ou déterminant
    if (/^(tout|tous|toute|toutes)$/.test(le)) {
      const next = ref[at + 1], nw = wordsAfter(ref, at, 1)[0];
      if (le === 'tout' && (!next || isP(next))) H.tout = ['Ici <b>tout</b> est un <b>pronom</b> qui veut dire « toutes les choses ». Il n’accompagne aucun nom : il reste au masculin singulier, sans s.', `Remplace par « cela » : ${ex('cela')} se dit, donc c’est « tout » sans s.`, 'tout'];
      else if (nw) { const n2 = (DET_SG.test(nw.t) || DET_PL.test(nw.t)) && wordsAfter(ref, at, 2)[1] ? nw.t + ' ' + wordsAfter(ref, at, 2)[1].t : nw.t; H[le] = [`<b>${esc(e)}</b> accompagne ${B(n2.replace(/' /g, "'"))} et s’accorde avec lui : ${le === 'tout' ? 'masculin singulier' : le === 'toute' ? 'féminin singulier' : le === 'tous' ? 'masculin pluriel' : 'féminin pluriel'}.`, 'Regarde le nom qui suit (avec son déterminant) : tout le, toute la, tous les, toutes les.', 'tout']; }
    }
    const h = H[le];
    if (!h) return R('Homophone', null, `${QB(e)} et ${Q(g)} se prononcent de la même façon mais ne veulent pas dire la même chose. Dans cette phrase, il faut ${QB(e)} : ${excerpt(ref, at)}`, 'Pour choisir entre deux mots qui se prononcent pareil, demande-toi ce que le mot veut dire dans la phrase.');
    return R('Homophone', h[2], `Tu as écrit ${Q(g)}, mais ici il faut ${QB(e)}. ${h[0]}`, h[1]);
  }

  function explainCase(e, g, ref, at) {
    const pe = /^((?:\p{L}')+)(.+)$/u.exec(e), pg = /^((?:\p{L}')+)(.+)$/u.exec(g);
    if (pe && pg && low(pe[1]) === low(pg[1]) && pe[2][0] !== pg[2][0] && low(pe[2]) === low(pg[2])) {
      if (pe[2][0] === pe[2][0].toUpperCase()) return R('Majuscule', 'majuscules', `Il faut une majuscule à ${B(pe[2])} dans ${QB(e)} : c'est un nom propre (le nom d'une personne, d'une ville, d'un quartier, d'un pays). L'apostrophe devant ne change rien : la majuscule se met sur la première lettre du nom.`, "On écrit d'Abidjan, l'Afrique, d'Adjamé : petite lettre pour d', l', grande lettre pour le nom propre.");
      return R('Majuscule', 'majuscules', `Pas de majuscule à ${B(pe[2])} dans ${QB(e)} : c'est un nom commun.`, null);
    }
    if (e[0] !== g[0] && low(e[0]) === low(g[0]) && e.slice(1) === g.slice(1)) {
      if (e[0] === e[0].toUpperCase()) {
        if (startsSentence(ref, at)) return R('Majuscule', 'majuscules', `Il faut une majuscule à ${QB(e)} : c'est le premier mot de la phrase.`, 'Après un point (ou au début de la dictée), on commence toujours par une majuscule.');
        return R('Majuscule', 'majuscules', `Il faut une majuscule à ${QB(e)} : c'est un nom propre (le nom d'une personne, d'une ville, d'un pays, d'un lieu).`, 'Les noms propres prennent toujours une majuscule, même au milieu de la phrase.');
      }
      return R('Majuscule', 'majuscules', `Pas de majuscule à ${QB(e)} : ${startsSentence(ref, at) ? '' : 'il est au milieu de la phrase et '}c'est un nom commun, pas un nom propre.`, 'Au milieu d’une phrase, seuls les noms propres prennent une majuscule.');
    }
    return null;
  }

  const ACC_NAME = { 'é': 'un accent aigu (é)', 'è': 'un accent grave (è)', 'ê': 'un accent circonflexe (ê)', 'à': 'un accent grave (à)', 'ù': 'un accent grave (ù)', 'â': 'un accent circonflexe (â)', 'î': 'un accent circonflexe (î)', 'ô': 'un accent circonflexe (ô)', 'û': 'un accent circonflexe (û)', 'ë': 'un tréma (ë)', 'ï': 'un tréma (ï)', 'ü': 'un tréma (ü)', 'ç': 'une cédille (ç)' };
  function explainAccent(e, g, ref, at) {
    const a = [...low(e)], b = [...low(g)]; let k = 0; while (k < a.length && a[k] === b[k]) k++;
    const want = a[k], had = b[k], word = B(e), after = a.slice(k + 1).join('');
    if (want === 'ç') return R('Cédille', 'c-cedille', `Dans ${word}, il faut une cédille sous le c : ç. Devant a, o, u, le c se prononce [k] (« ca » comme dans « carte ») ; pour entendre [s], on ajoute la cédille.`, 'ça, garçon, reçu, leçon : la cédille ne se met que devant a, o, u.');
    if (had === 'ç') return R('Cédille', 'c-cedille', `Pas de cédille dans ${word} : devant e et i, le c se prononce déjà [s].`, 'ce, ci : jamais de cédille.');
    if (want === 'e' && /[éèê]/.test(had)) {
      const why = /^[^aeiouyéèêë]{2}/.test(after) || /^(x)/.test(after) ? `parce qu'il est suivi de deux consonnes (${B(after.slice(0, 2))}) ou d'un x` : after.length <= 2 && /^[rzdt]/.test(after) ? `parce qu'il est suivi d'une consonne finale (${B(after)})` : '';
      return R('Accent', 'accents', `Pas d'accent sur ce e dans ${word}${why ? ', ' + why : ''}. Tu as écrit ${Q(g)}.`, 'Un e devant deux consonnes (mer-ci, res-ter) ou devant une consonne finale (nez, avec) ne prend pas d’accent.');
    }
    if (want === 'é') {
      const tip = /^(r|s|z|t)?$/.test(after) ? null : 'Le son [é] fermé, comme dans « été », s’écrit é.';
      return R('Accent', 'accents', `Dans ${word}, il faut ${ACC_NAME['é']}${had && had !== 'e' ? ` et non ${ACC_NAME[had] || Q(had)}` : ''} : on entend le son [é], fermé, comme dans « été ».`, tip || 'En fin de mot, -é se prononce [é] : un participe passé (trouvé) ou un nom (la beauté).');
    }
    if (want === 'è') return R('Accent', 'accents', `Dans ${word}, il faut ${ACC_NAME['è']}${had && had !== 'e' ? ` et non ${ACC_NAME[had] || Q(had)}` : ''} : on entend le son [è], ouvert, comme dans « mère ».`, `Devant une syllabe qui se termine par un e muet, on met un accent grave : ${B(e)}, mère, il lève, il emmène.`);
    if (want === 'ê') return R('Accent', 'accents', `Dans ${word}, il faut ${ACC_NAME['ê']}. Il remplace souvent un ancien s, qu'on retrouve dans un mot de la même famille.`, 'forêt → forestier, fête → festin, tête → testament. Ces mots s’apprennent par cœur.');
    if (ACC_NAME[want]) return R('Accent', 'accents', `Dans ${word}, il faut ${ACC_NAME[want]}${had && ACC_NAME[had] ? ` et non ${ACC_NAME[had]}` : ''}. Ce mot s'écrit ainsi : il faut l'apprendre.`, 'Écris-le dans ton carnet de mots et relis-le.');
    if (ACC_NAME[had]) return R('Accent', 'accents', `Pas ${ACC_NAME[had].replace(/^un |^une /, d => d === 'un ' ? "d'" : 'de ')} dans ${word}. Tu as écrit ${Q(g)}.`, null);
    return R('Accent', 'accents', `Attention aux accents : on écrit ${word}, pas ${Q(g)}.`, null);
  }

  // test de remplacement : on remet le mot dans sa phrase (sauf mot à apostrophe, où ce serait bizarre)
  const ELI = { "m'": 'me ', "t'": 'te ', "s'": 'se ', "l'": 'le ', "d'": 'de ', "j'": 'je ', "n'": 'ne ', "qu'": 'que ' };
  const swapT = (ref, at, e, w) => /^\p{L}'/u.test(e) ? exq(ref, at, (ELI[low(e.slice(0, e.indexOf("'") + 1))] || '') + w, 3) : exq(ref, at, startsSentence(ref, at) ? w[0].toUpperCase() + w.slice(1) : w, 3);
  const PART = /(é|i|u)e?s?$|(it|is|ert|eint|aint|uit|ort|ous|out)e?s?$/;

  // terminaisons de verbes : -er / -é / -ait / -ez
  function explainVerbEnding(e, g, ref, at) {
    const le = low(e), lg = low(g), stem = s => s.replace(/(er|ez|ée?s?|ai[st]?|aient)$/, '');
    if (stem(le) !== stem(lg) || le === lg) return null;
    const isInf = /er$/.test(le), isPP = /ée?s?$/.test(le), isImp = /(ait|ais|aient)$/.test(le);
    if (!(isInf || isPP || isImp) || !/(er|ez|ée?s?|ait|ais|aient)$/.test(lg)) return null;
    if (isPP && /ée?s?$/.test(lg)) return null;                 // -é / -ées : c'est un accord, pas une terminaison
    if (isImp && /(ait|ais|aient)$/.test(lg)) return null;
    const bw = wordsBefore(ref, at, 3), p1 = bw[0] && low(bw[0].t), p2 = bw[1] && low(bw[1].t);
    const aux = bw.find(x => AUX_AVOIR.test(x.t) || AUX_ETRE.test(x.t));
    if (le === 'été') return R('Participe passé du verbe être', 'er', `Il faut ${QB(e)} : c'est le participe passé du verbe <b>être</b>. Avec l'auxiliaire ${aux ? QB(aux.t) : 'avoir'}, on forme le passé composé : ${aux ? B(aux.t + ' été') : B('ont été')}. Tu as écrit ${Q(g)}, qui est une autre forme du verbe (imparfait) : on ne peut pas mettre deux verbes conjugués à la suite.`, 'Après a, as, ai, avons, avez, ont, on écrit le participe passé : été, eu, fait, pris…');
    // un nom en -é (le marché, la beauté) : pas un verbe
    if (isPP && !aux && p1 && (DET_SG.test(p1) || DET_PL.test(p1) || /^(grand|petit|beau|bon|vieux|joli|gros|nouveau|premier|dernier)$/i.test(p1)) && !/^(de|d')$/i.test(p1))
      return R('Nom en -é', null, `${QB(e)} est ici un <b>nom</b> (${esc(bw[0].t)} ${esc(e)}), pas un verbe : il se termine par ${B('-é')}. La terminaison -er n'existe que pour les verbes à l'infinitif. Tu as écrit ${Q(g)}.`, 'Si tu peux mettre « le » ou « un » devant, c’est un nom : pas de -er.');
    if (isInf) {
      const why = p1 && PREPO.test(p1) ? `après la préposition ${QB(bw[0].t)}, le verbe reste à l'infinitif` : p1 && (SEMI.test(p1) || (p2 && SEMI.test(p2))) ? `quand deux verbes se suivent, le second est à l'infinitif (${B((SEMI.test(p1) ? bw[0] : bw[1]).t)} + ${B(e)})` : 'ici le verbe est à l’infinitif';
      return R('Infinitif en -er', 'er', `Il faut ${QB(e)} : ${why}. Tu as écrit ${Q(g)} : le participe passé (-é) ne va pas ici.`, `Remplace par un verbe comme « vendre » : ${swapT(ref, at, e, 'vendre')}. Si on peut dire « vendre » (et pas « vendu »), c'est l'infinitif : -er.`);
    }
    if (isPP) {
      if (aux) return R('Participe passé en -é', 'er', `Il faut ${QB(e)} : après l'auxiliaire ${QB(aux.t)}, c'est un participe passé (temps composé). Tu as écrit ${Q(g)}.`, `Remplace par « vendu » : ${swapT(ref, at, e, 'vendu')}. Si on peut dire « vendu » (et pas « vendre »), c'est le participe passé : -é.`);
      const nn = agreeWith(ref, at, /s$/.test(le));
      return R('Participe passé en -é', 'pp-seul', `Il faut ${QB(e)} : c'est un participe passé employé sans auxiliaire, comme un adjectif${nn ? `. Il se rapporte à ${QB(nn.txt)} et s'accorde avec lui${/ées?$/.test(le) ? ' (féminin' + (/s$/.test(le) ? ' pluriel)' : ')') : /és$/.test(le) ? ' (pluriel)' : ''}` : ''}. Tu as écrit ${Q(g)} : l'infinitif (-er) ne va pas ici.`, `Remplace par « vendu » ou « pris » : si ça marche, c'est le participe passé : -é (et il s'accorde avec le nom).`);
    }
    const sj = findSubject(ref, at, /aient$/.test(le));
    return R('Imparfait', 'e-ait', `Il faut ${QB(e)} : le verbe est conjugué à l'imparfait (une action qui dure dans le passé)${sj ? `, avec le sujet ${QB(sj.txt)}` : ''}. Tu as écrit ${Q(g)}.`, `Remplace par « vendait » : si ça marche, c'est l'imparfait (-ais avec je et tu, -ait avec il / elle, -aient avec ils / elles).`);
  }

  // conjugaison : terminaison selon la personne, futur / conditionnel
  function explainConj(e, g, ref, at) {
    const le = low(e), lg = low(g);
    // futur (je -rai) / conditionnel (je -rais)
    const sj0 = findSubject(ref, at), je = sj0 && sj0.pers === '1s';
    if (je && /rai$/.test(le) && lg === le + 's') return R('Futur ou conditionnel', 'futur-conditionnel', `Il faut ${QB(e)} : c'est le <b>futur</b> (une action à venir, sûre). Avec « je », le futur se termine par ${B('-ai')}. Avec ${B('-ais')} (${Q(g)}), ce serait le conditionnel (une action qui dépend d'une condition : « je reviendrais si… »).`, 'Remplace « je » par « nous » : « nous reviendrons » (futur) → -ai ; « nous reviendrions » (conditionnel) → -ais.');
    if (je && /rais$/.test(le) && lg + 's' === le) return R('Futur ou conditionnel', 'futur-conditionnel', `Il faut ${QB(e)} : c'est le <b>conditionnel</b> (une action qui dépend d'une condition ou un souhait poli). Avec « je », il se termine par ${B('-ais')}. ${Q(g)} serait le futur.`, 'Remplace « je » par « nous » : « nous -rions » (conditionnel) → -ais ; « nous -rons » (futur) → -ai.');
    // futur au pluriel : -ont (ils) / -ons (nous)
    if (/ont$/.test(le) && lg === le.slice(0, -1) + 's' || /ons$/.test(le) && lg === le.slice(0, -1) + 't') {
      const sj = findSubject(ref, at, /ont$/.test(le));
      return R('Conjugaison : terminaison', 'futur', `Il faut ${QB(e)} : le sujet est ${sj ? QB(sj.txt) : 'au pluriel'}${/ont$/.test(le) ? ' (= ils / elles)' : ''}. Avec ils / elles, le verbe se termine par ${B('-ont')} (ils seront, ils ont, ils vont) ; avec nous, par ${B('-ons')} (nous serons). Tu as écrit ${Q(g)}.`, 'Remplace le sujet par un pronom : « elles » → -ont ; « nous » → -ons.');
    }
    // présent : -s (je, tu), -t / -d (il, elle)
    const re = /([stdx])$/, me = re.exec(le);
    if (!(me || /[iu]$/.test(le)) || !(le.slice(0, -1) === lg.slice(0, -1) && /[stdxe]$/.test(lg) || le.slice(0, -1) === lg || lg.slice(0, -1) === le)) return null;
    // participe passé après l'auxiliaire : pris, reçu, fini…
    const b1 = wordsBefore(ref, at, 2), ax = b1.find(x => AUX_AVOIR.test(x.t) || AUX_ETRE.test(x.t));
    if (ax && /(i|u|is|it|t)$/.test(le) && le.length >= 3 && (lg === le + 't' || le.slice(0, -1) === lg.slice(0, -1) && /[st]$/.test(lg) && /[st]$/.test(le))) {
      const fe = /[st]$/.test(le) ? le + 'e' : le + 'e';
      return R('Participe passé', 'pp-seul', `Après l'auxiliaire ${QB(ax.t)}, il faut le <b>participe passé</b> : ${QB(e)}. ${Q(g)} est une autre forme du verbe (${/t$/.test(lg) ? 'le passé simple ou le présent' : 'le présent'}), qu'on ne met pas après un auxiliaire.`, `Pour trouver la dernière lettre d'un participe passé, mets-le au féminin : ${esc(fe)} → ${esc(le)}${/[st]$/.test(le) ? ` (on entend le ${le.slice(-1)} au féminin)` : ' (pas de lettre muette)'}.`);
    }
    if (!me || ALWAYS_S.test(le)) return null;
    if (ALWAYS_S.test(le) || INVAR.test(le) || /(é|i|u)e?s?$/.test(le) && !/(it|is)$/.test(le) || /^(de|d')$/i.test((wordsBefore(ref, at, 1)[0] || {}).t || '')) return null;
    const pb = wordsBefore(ref, at, 1)[0];
    if (pb && (DET_SG.test(pb.t) || DET_PL.test(pb.t) || PREPO.test(pb.t))) return null;
    const sj = findSubject(ref, at), fin = me[1];
    if (!sj || sj.at < at - 4) return null;
    const imp = /(ais|ait)$/.test(le) && le.length > 4;
    if (/[sx]$/.test(fin) && !(sj.pers === '1s' || sj.pers === '2s')) return null;
    if (!sj || !PRON[low(sj.txt).replace(/e$/, "'")] && !sj.proper && sj.pers !== '3s') {
      if (!sj) return null;
    }
    const who = sj.pers === '1s' ? 'je' : sj.pers === '2s' ? 'tu' : 'il / elle';
    const ending = fin === 's' || fin === 'x' ? `-${fin}` : fin === 't' ? '-t' : '-d';
    const why = imp ? `à l'imparfait, on écrit ${B('-ais')} avec je et tu, et ${B('-ait')} avec il / elle. Ici c'est « ${who} », donc ${B(ending)}.`
      : (sj.pers === '1s' || sj.pers === '2s') ? `avec « ${who} », le verbe au présent se termine par ${B(ending)} (je finis, tu écris, je veux).`
      : fin === 'd' ? `avec « il / elle », les verbes en -dre gardent le ${B('d')} de l'infinitif (vendre → il vend, prendre → il prend).`
      : `avec « il / elle », le verbe au présent se termine par ${B('-t')} (il finit, il écrit, il sert).`;
    return R('Conjugaison : terminaison', imp ? 'imparfait' : 'present-23', `Il faut ${QB(e)} : le sujet est ${QB(sj.txt)}${sj.pers === '3s' && !/^(il|elle|on)$/i.test(sj.txt) ? ' (= il / elle)' : ''}, et ${why} Tu as écrit ${Q(g)}.`, imp ? 'Imparfait : je chantais, tu chantais, il chantait, ils chantaient.' : 'Cherche le sujet du verbe : avec je et tu → -s (ou -x) ; avec il / elle → -t, ou -d pour les verbes en -dre.');
  }

  /* ---------- Accords ---------- */
  const INVAR = /^(ensemble|toujours|jamais|souvent|parfois|beaucoup|trop|très|bien|mal|vite|aussi|ainsi|alors|après|avant|depuis|pendant|puis|ensuite|enfin|déjà|encore|ici|loin|près|dehors|dedans|partout|autour|demain|hier|aujourd'hui|maintenant|longtemps|tard|tôt|moins|plus|assez|peu|tant|autant|comme|chez|sans|sous|vers|parmi|malgré|selon|soudain|debout|exprès|\p{L}+ment)$/u;
  const ALWAYS_S = /^(frais|gris|épais|mauvais|bas|gros|gras|las|dos|bras|temps|corps|fois|pays|repas|mois|prix|voix|choix|noix|croix|bois|cours|jus|nez|paradis|riz|poids|héros|os|propos|fils|ananas|tapis|souris|avis|puits|progrès|succès|accès|palais|marais|relais|matelas|tas|pas|mais|jamais|toujours|alors|dehors|après|très|près|depuis|moins|plus|sans|sous|vers|parfois|autrefois|ailleurs|plusieurs|divers|heureux|joyeux|courageux|paresseux|silencieux|nombreux|délicieux|merveilleux|précieux|soigneux|vieux|doux|faux|roux|jaloux|creux)$/;
  const FEM = { sec: 'sèche', blanc: 'blanche', frais: 'fraîche', doux: 'douce', long: 'longue', vieux: 'vieille', beau: 'belle', nouveau: 'nouvelle', gentil: 'gentille', bon: 'bonne', gros: 'grosse', fou: 'folle', faux: 'fausse', roux: 'rousse', neuf: 'neuve', vif: 'vive', public: 'publique', grec: 'grecque', favori: 'favorite', jaloux: 'jalouse', bas: 'basse', gras: 'grasse', épais: 'épaisse', cher: 'chère', fier: 'fière', premier: 'première', dernier: 'dernière', léger: 'légère', ancien: 'ancienne', gras_: '' };
  const gn = (pl, f) => (f ? 'féminin' : 'masculin') + ' ' + (pl ? 'pluriel' : 'singulier');
  const isPlW = t => /[sx]$/i.test(t) && !ALWAYS_S.test(low(t));
  // nom auquel se rapporte un adjectif ou un participe (le plus proche qui a le bon nombre)
  function agreeWith(ref, at, pl) {
    const bw = wordsBefore(ref, at, 12); let first = null;
    for (let k = 0; k < bw.length; k++) {
      const w = bw[k], d = bw[k + 1];
      if (isP(w.t) || DET_PL.test(w.t) || DET_SG.test(w.t) || PREPO.test(w.t) || /^(et|ou|qui|que|qu'|ne|n'|pas)$/i.test(w.t)) continue;
      const proper = /^\p{Lu}/u.test(w.t) && !startsSentence(ref, w.i);
      const d2 = bw[k + 2];
      if (d && !(DET_PL.test(d.t) || DET_SG.test(d.t)) && d2 && (DET_PL.test(d2.t) || DET_SG.test(d2.t)) && /^(grand|gros|petit|beau|bel|joli|jeune|vieux|vieil|bon|mauvais|lourd|long|haut|nouveau|nouvel|premier|dernier|autre|vrai|faux|large|seul|meilleur|pauvre|cher|fin|doux|bref|vaste|immense|ancien)(e|s|es|x|le|les|ne|nes|lle|lles)?$/i.test(d.t)) { const c = { txt: (d2.t + ' ' + d.t + ' ' + w.t).replace(/' /g, "'").replace(/^(de |d')/i, ''), pl: DET_PL.test(d2.t) && !/^(de|d')$/i.test(d2.t) ? true : DET_SG.test(d2.t) ? false : isPlW(w.t), fem: DET_F.test(d2.t) ? true : /^(le|un|ce|cet|mon|ton|son|du|au)$/i.test(d2.t) ? false : null }; if (!first) first = c; if (c.pl === pl) return c; continue; }
      if (d && (DET_PL.test(d.t) || DET_SG.test(d.t)) || proper || PRON[low(w.t)]) {
        const wpl = PRON[low(w.t)] ? /p$/.test(PRON[low(w.t)]) : d && DET_PL.test(d.t) && !/^(de|d')$/i.test(d.t) ? true : d && DET_SG.test(d.t) ? false : isPlW(w.t);
        const c = { txt: (d && !PRON[low(w.t)] && !proper ? d.t + ' ' : '') + w.t, pl: wpl, fem: d && DET_F.test(d.t) || /^elles?$/i.test(w.t) ? true : d && /^(le|un|ce|cet|mon|ton|son|du|au)$/i.test(d.t) || /^ils?$/i.test(w.t) ? false : null };
        c.txt = c.txt.replace(/' /g, "'").replace(/^(de |d')/i, '');
        if (!first) first = c;
        if (wpl === pl) return c;
      }
    }
    if (!first) { const fw = wordsAfter(ref, at, 10).find(x => PRON[low(x.t)] || /^\p{Lu}/u.test(x.t)); if (fw) return { txt: fw.t, pl: PRON[low(fw.t)] ? /p$/.test(PRON[low(fw.t)]) : false, fem: /^elles?$/i.test(fw.t) ? true : /^ils?$/i.test(fw.t) ? false : null }; }
    return first;
  }
  // antécédent de « que » : le groupe du nom placé juste avant
  function anteQue(bw2, q) {
    for (let k = q + 1; k < Math.min(bw2.length, q + 5); k++) if (DET_PL.test(bw2[k].t) || DET_SG.test(bw2[k].t)) {
      const d = bw2[k]; return { txt: bw2.slice(q + 1, k + 1).reverse().map(x => x.t).join(' ').replace(/' /g, "'").replace(/^(de |d')/i, ''), pl: DET_PL.test(d.t), fem: DET_F.test(d.t) ? true : /^(le|un|ce|cet|mon|ton|son|du|au)$/i.test(d.t) ? false : null };
    }
    return bw2[q + 1] ? { txt: bw2[q + 1].t, pl: isPlW(bw2[q + 1].t), fem: null } : null;
  }

  function explainAgreement(e, g, ref, at) {
    const le = low(e), lg = low(g);
    // mots invariables (adverbes, prépositions)
    if (INVAR.test(le) && (lg === le + 's' || lg === le + 'x' || lg === le + 'e' || lg === le + 'es')) return R('Mot invariable', null, `${QB(e)} est un mot <b>invariable</b> : il ne change jamais, ni au pluriel ni au féminin. Il ne prend donc pas de ${B(lg.slice(le.length))}, même si les mots autour sont au pluriel.`, 'ensemble, toujours, jamais, souvent, beaucoup, très, aussi, et les mots en -ment ne s’accordent jamais.');
    // mots qui finissent toujours par -s ou -x
    if (/[iu]s$/.test(le) && lg === le.slice(0, -1) + 't' && !/^(je|j'|tu)$/i.test((wordsBefore(ref, at, 1)[0] || {}).t || '')) {
      const n = agreeWith(ref, at, true);
      return R('Accord : pluriel', 'pluriel-adj', `${QB(e)} est ici un participe passé employé comme adjectif : il se rapporte à ${n ? QB(n.txt) : 'un nom au pluriel'} et prend un ${B('-s')} au pluriel. Le participe de ce verbe se termine par ${B(le.slice(-2, -1))} (${esc(le.slice(0, -1))}), sans t. Tu as écrit ${Q(g)}.`, `Mets-le au féminin : ${esc(le.slice(0, -1))}e. On n'entend pas de t, donc pas de t.`);
    }
    if (ALWAYS_S.test(le) && lg === le.slice(0, -1)) return R('Lettre finale', 'muettes', `${QB(e)} s'écrit <b>toujours</b> avec un ${B(le.slice(-1))} à la fin, même au singulier (${/x$/.test(le) ? 'un plat délicieux, un vieux pagne, un enfant heureux' : 'un air frais, un temps gris, un repas'}). Ce n'est pas une marque de pluriel.`, `Pense au féminin ou à un mot de la même famille : frais → fraîche, gris → grise, gros → grosse.`);
    // féminins irréguliers (sec / sèche)
    for (const [m, f] of Object.entries(FEM)) {
      if (!f) continue;
      const pair = (x, y) => [m, m + 's'].includes(x) && [f, f + 's'].includes(y);
      if (pair(le, lg) || pair(lg, le)) {
        const fem = [f, f + 's'].includes(le), pl = /s$/.test(le) && le !== 'frais' && le !== 'gros' && le !== 'bas' || /x$/.test(le) && fem, n = agreeWith(ref, at, pl);
        return R(fem ? 'Accord : féminin' : 'Accord : masculin', 'feminin', `${QB(e)} se rapporte à ${n ? QB(n.txt) : 'un nom'}, qui est ${fem ? 'féminin' : 'masculin'}. Ce mot a une forme spéciale : ${B(m)} au masculin, ${B(f)} au féminin. Ici il faut le ${fem ? 'féminin' : 'masculin'} : ${B(e)}. Tu as écrit ${Q(g)}.`, `Retiens les deux formes : un vent sec / une saison sèche, un pagne blanc / une robe blanche.`);
      }
    }
    // verbe au pluriel (-ent / -aient / -ont)
    const root = s => s.replace(/(ent|es|e|s|x|t)$/, '');
    if ((/ent$/.test(le) && root(le) === root(lg) || /aient$/.test(le) && /ai[st]?$/.test(lg) && le.slice(0, -5) === lg.replace(/ai[st]?$/, '')) && le !== lg && !/ment$/.test(le)) {
      const sj = findSubject(ref, at, true);
      return R('Accord du verbe', sj && sj.qui ? 'sujet-piege' : 'sujet-verbe', `Le verbe ${QB(e)} se termine par ${B(/aient$/.test(le) ? '-aient' : '-ent')} parce que son sujet${sj ? ' ' + QB(sj.txt) + (sj.qui ? ` (« qui » remplace ${Q(sj.txt)})` : '') : ''} est au <b>pluriel</b> (= ils / elles). Tu as écrit ${Q(g)}, la forme du singulier.`, 'Pour trouver le sujet, pose la question « qui est-ce qui ? » devant le verbe. S’il est au pluriel, le verbe prend -ent, qui ne s’entend pas.');
    }
    if (/ent$/.test(lg) && root(le) === root(lg) && !/ent$/.test(le)) {
      const sj = findSubject(ref, at, false);
      return R('Accord du verbe', 'sujet-verbe', `Le verbe ${QB(e)} ne prend pas -ent : son sujet ${sj ? QB(sj.txt) + ' ' : ''}est au singulier (= il / elle). Tu as écrit ${Q(g)}.`, 'Cherche le sujet avec la question « qui est-ce qui ? ». Au singulier, pas de -ent.');
    }
    const rs = s => s.replace(/e?s$|x$/, '').replace(/e$/, '');
    // pronom sujet il / ils
    if (/^(il|ils|elle|elles)$/.test(le) && /^(il|ils|elle|elles)$/.test(lg)) {
      const pl = /s$/.test(le), nx = wordsAfter(ref, at, 1)[0];
      return R('Pronom sujet', 'sujet-verbe', `Il faut ${QB(e)}${pl ? ' avec un s' : ' sans s'} : ce pronom remplace ${pl ? 'des personnes ou des choses déjà nommées, au <b>pluriel</b>' : 'une seule personne ou chose, au <b>singulier</b>'}${nx ? `. D'ailleurs, le verbe qui suit (${B(nx.t)}) est au ${pl ? 'pluriel' : 'singulier'}` : ''}. Tu as écrit ${Q(g)}.`, 'Demande-toi qui fait l’action : une seule personne (il, elle) ou plusieurs (ils, elles) ? Ils et elles prennent un s.');
    }
    // mot composé : chaque partie variable s'accorde (grands-parents)
    if (/-/.test(le) && le.replace(/s(?=-|$)/g, '') === lg.replace(/s(?=-|$)/g, '')) {
      const pe = le.split('-'), pg = lg.split('-'), k = pe.findIndex((x, i) => x !== pg[i]);
      return R('Pluriel des noms composés', 'pluriel-composes', `${QB(e)} est un nom composé. Au pluriel, ses parties qui sont des noms ou des adjectifs prennent la marque du pluriel : ici ${B(pe[k])}${k === 0 && /^(grand|petit|bel|beau|nouveau)s?$/.test(pe[0]) ? ' (un adjectif)' : ''} prend aussi un s. Tu as écrit ${Q(g)}.`, 'des grands-parents, des grands-mères, des choux-fleurs : nom + adjectif ou nom + nom, les deux parties s’accordent. Un verbe ou un mot invariable ne s’accorde pas (des tire-bouchons).');
    }
    // déterminants pluriels (quelques, plusieurs…)
    if (/^(quelques|plusieurs|certains|certaines|nombreux|nombreuses|leurs|mes|tes|ses|ces)$/.test(le) && lg === le.replace(/s$/, '')) {
      const nx = wordsAfter(ref, at, 1)[0];
      return R('Accord du déterminant', 'accord-gn', `${QB(e)} est un déterminant devant le nom ${nx ? B(nx.t) : ''}, qui est au pluriel : il prend un -s, comme le nom. Tu as écrit ${Q(g)}.`, 'quelques minutes = plusieurs minutes : « quelques » prend un s devant un nom au pluriel.');
    }
    const fx = lg.startsWith(le) ? lg.slice(le.length) : le.startsWith(lg) ? le.slice(lg.length) : null;
    if ((rs(le) !== rs(lg) && !['e', 's', 'es', 'x'].includes(fx)) || le === lg) return null;
    const plE = /[sx]$/.test(le), plG = /[sx]$/.test(lg), femE = /e$/.test(le.replace(/s$/, '')), femG = /e$/.test(lg.replace(/s$/, ''));
    const gnx = (pl, f, nf) => femE !== femG ? gn(pl, f) : nf === true ? gn(pl, true) : nf === false && !/e$/.test(le.replace(/s$/, '')) ? gn(pl, false) : (pl ? 'au pluriel' : 'au singulier');
    const mark = plE !== plG && femE !== femG ? `${plE ? 'le -s du pluriel' : 'pas de -s'} et ${femE ? 'le -e du féminin' : 'pas de -e'}` : plE !== plG ? (plE ? `la marque du pluriel (${B(le.slice(-1))})` : 'pas de marque du pluriel') : femE ? `le ${B('-e')} du féminin` : 'pas de -e (masculin)';
    const bw = wordsBefore(ref, at, 4), aux = bw.find((x, k) => k < 3 && (AUX_AVOIR.test(x.t) || AUX_ETRE.test(x.t)));
    // participe passé ou adjectif après un auxiliaire
    if (aux) {
      const ai = bw.indexOf(aux), etre = AUX_ETRE.test(aux.t), aux2 = bw[ai + 1] && AUX_AVOIR.test(bw[ai + 1].t) && low(aux.t) === 'été' ? bw[ai + 1] : null;
      if (etre) {
        const sj = findSubject(ref, (aux2 || aux).i, plE), isPart = PART.test(le), vb = aux2 ? `${aux2.t} été` : aux.t;
        const narr = sj && /^(je|j'|tu|nous|vous)$/i.test(low(sj.txt).replace(/e$/, "'").replace(/^je'$/, 'je')) && femE ? ` Ici, « ${esc(sj.txt)} » désigne une <b>fille</b> ou une femme (la personne qui ${/^tu$/i.test(sj.txt) ? 'reçoit la lettre' : 'parle ou écrit'}) : on accorde au féminin.` : '';
        const what = isPart ? `le participe passé ${QB(e)}` : `l'adjectif ${QB(e)}`;
        return R(isPart ? 'Accord du participe passé' : "Accord de l'adjectif", isPart ? 'ppetre' : 'accord-gn', `Après le verbe être (${B(vb)}), ${what} s'accorde avec le sujet${sj ? ' ' + QB(sj.txt) : ''} : ${gnx(plE, femE, sj && sj.fem)}, donc ${mark}.${narr} Tu as écrit ${Q(g)}.`, isPart ? 'Avec être, le participe passé s’accorde avec le sujet, comme un adjectif : demande-toi « qui est-ce qui est… ? ».' : 'Un adjectif placé après « être, sembler, devenir… » s’accorde avec le sujet : « les semaines ont été difficiles ».');
      }
      if (PART.test(le) || /é/.test(le)) {
        // avoir : COD placé avant ?
        const pro = bw[ai + 1] && /^(l'|les|la|le|nous|vous|m'|t'|me|te)$/i.test(bw[ai + 1].t) && !(/^nous$/i.test(bw[ai + 1].t) && /^(avons|avions|aurons|aurions)$/i.test(aux.t)) && !(/^vous$/i.test(bw[ai + 1].t) && /^(avez|aviez|aurez|auriez)$/i.test(aux.t)) ? bw[ai + 1] : null;
        const bw2 = wordsBefore(ref, aux.i, 6), q = bw2.findIndex(x => /^(que|qu')$/i.test(x.t));
        if (pro || q >= 0) {
          const ante = pro ? null : anteQue(bw2, q);
          const who = pro ? (/^(m'|me)$/i.test(pro.t) ? `${QB(pro.t)} (= me, la personne qui parle${femE ? ', ici une fille' : ''})` : /^(t'|te)$/i.test(pro.t) ? `${QB(pro.t)} (= te)` : QB(pro.t)) : `« que », qui remplace ${ante ? QB(ante.txt) : 'le nom d’avant'}`;
          if (plE || femE) return R('Accord du participe passé', 'ppavoir', `Avec l'auxiliaire avoir (${B(aux.t)}), le participe passé s'accorde avec le complément d'objet direct (COD) quand ce COD est placé <b>avant</b> le verbe. Ici le COD est ${who}, ${gnx(plE, femE, ante && ante.fem)} : donc ${B(e)}, avec ${mark}. Tu as écrit ${Q(g)}.`, 'Pose la question « quoi ? » ou « qui ? » après le verbe. Si la réponse est placée avant le verbe, le participe s’accorde avec elle.');
          return R('Accord du participe passé', 'ppavoir', `Avec l'auxiliaire avoir (${B(aux.t)}), le participe passé s'accorde avec le COD placé avant le verbe. Ici le COD est ${who}, qui est <b>masculin singulier</b> : donc ${B(e)}, sans -e ni -s. Tu as écrit ${Q(g)}. Attention : on n'accorde jamais avec le sujet${(() => { const s = findSubject(ref, aux.i); return s ? ` (${esc(s.txt)})` : ''; })()}.`, 'Avec avoir : jamais d’accord avec le sujet. Cherche le COD : s’il est avant le verbe, accorde avec lui.');
        }
        const sj = findSubject(ref, aux.i);
        return R('Accord du participe passé', 'ppavoir', `Avec l'auxiliaire avoir (${B(aux.t)}), le participe passé ne s'accorde <b>jamais</b> avec le sujet${sj ? ' (' + QB(sj.txt) + ')' : ''}. Ici, il n'y a pas de COD placé avant le verbe : on écrit ${B(e)}, sans accord. Tu as écrit ${Q(g)}.`, 'Avec avoir, n’accorde jamais avec le sujet. Accorde seulement si le COD est placé avant le verbe.');
      }
    }
    // nom, adjectif ou participe sans auxiliaire
    const head = findNounHead(ref, at), prevW = bw[0], isNoun = head && head.k === 0;
    const sing = le.replace(/[sx]$/, '');
    const PRENOM = /^(grand|gros|petit|beau|bel|joli|jeune|vieux|vieil|bon|mauvais|lourd|long|haut|nouveau|nouvel|premier|dernier|autre|vrai|faux|large|seul|meilleur|pauvre|cher|fin|doux|grave|bref|vaste|immense|énorme|minuscule|magnifique|superbe|terrible|excellent|ancien|fameux)$/;
    const nx0 = wordsAfter(ref, at, 1)[0];
    if (isNoun && PRENOM.test(rs(le).replace(/x$/, '')) && nx0 && (plE !== plG || femE !== femG)) {
      return R(plE !== plG ? 'Accord : pluriel' : 'Accord : féminin', 'pluriel-adj', `${QB(e)} est un <b>adjectif</b> placé devant le nom ${B(nx0.t)}. Il s'accorde avec ce nom : ${gnx(plE, femE, null)}, donc ${mark}${/^(de|d')$/i.test(head.det) ? ` (« ${esc(head.det)} ${esc(e)} ${esc(nx0.t)} » = des ${esc(nx0.t)} ${esc(e)})` : ''}. Tu as écrit ${Q(g)}.`, 'L’adjectif prend le genre et le nombre du nom qu’il accompagne, qu’il soit placé avant ou après lui.');
    }
    if (isNoun) {
      if (plE !== plG) {
        if (plE) {
          const de = /^(de|d')$/i.test(head.det);
          return R('Accord : pluriel', 'pluriel-noms', de ? `Il faut ${B(e)} au pluriel : « ${esc(head.det)} ${esc(e)} » veut dire ici qu'il y en a <b>plusieurs</b> (des étals pleins de ${esc(e)}). Après « de », le nom se met au pluriel quand on parle de plusieurs choses que l'on peut compter.` : `Il faut ${B(e)} avec ${mark} : le déterminant ${QB(head.det)} est au pluriel, et le nom s'accorde avec lui. Tu as écrit ${Q(g)}.`, de ? 'Demande-toi : « un seul ou plusieurs ? ». Des étals de mangues (plusieurs mangues), un panier de riz (le riz ne se compte pas).' : 'Dans le groupe du nom, tout s’accorde : les, des, ces, mes, leurs… → le nom prend -s (ou -x).');
        }
        return R('Accord : singulier', 'accord-gn', `${B(e)} est au singulier : le déterminant ${QB(head.det)} est au singulier. Tu as ajouté une marque du pluriel : ${Q(g)}.`, 'Regarde le déterminant devant le nom : le, la, un, une, ce, son… indiquent le singulier.');
      }
      if (femE !== femG) return femE
        ? R('Nom féminin', 'feminin', `${B(e)} : ce nom est au féminin ici${head.fem ? ` (le déterminant ${QB(head.det)} est féminin)` : ''}, il se termine par ${B('-e')}. Tu as écrit ${Q(g)}.`, 'Mets « un » ou « une » devant le nom pour trouver son genre.')
        : R('Nom masculin', 'feminin', `${B(e)} : ce nom est <b>masculin</b> (on dit « un ${esc(sing)} »), il ne prend pas de -e à la fin. Tu as écrit ${Q(g)}.`, 'Mets « un » ou « une » devant le nom pour trouver son genre. Un étal, un pagne, un marché : masculins.');
    }
    // adjectif / participe : on cherche le nom auquel il se rapporte
    const n = agreeWith(ref, at, plE), isPart = PART.test(le);
    const what = isPart ? 'Le participe passé' : "L'adjectif";
    if (plE !== plG || femE !== femG) {
      const cat = femE !== femG ? (femE ? 'Accord : féminin' : 'Accord : masculin') : (plE ? 'Accord : pluriel' : 'Accord : singulier');
      if (!n && isPart && plE === plG) { const sj = findSubject(ref, at, plE); if (sj) return R(cat, 'feminin', `${what} ${QB(e)} se rapporte à ${QB(sj.txt)} : il s'accorde avec lui, donc ${mark}. Tu as écrit ${Q(g)}.`, null); }
      return R(cat, plE !== plG ? 'pluriel-adj' : 'feminin', `${what} ${QB(e)} se rapporte à ${n ? QB(n.txt) : 'un nom'}${n ? `, qui est ${gnx(plE, femE, n.fem)}` : ''} : il s'accorde avec lui, donc ${mark}. Tu as écrit ${Q(g)}.`, `Demande-toi « qui est-ce qui est ${esc(sing.replace(/e$/, ''))}… ? » : la réponse te donne le nom, et l'adjectif prend son genre et son nombre.`);
    }
    return null;
  }

  // un même son, plusieurs façons de l'écrire
  const SOUNDS = [['[f]', ['f', 'ff', 'ph']], ['[k]', ['c', 'k', 'qu', 'ch', 'cc', 'ck', 'q']], ['[an]', ['an', 'en', 'am', 'em']], ['[in]', ['in', 'ain', 'ein', 'im', 'un', 'yn', 'en']],
    ['[è]', ['è', 'ê', 'ai', 'ei', 'e', 'et', 'ë', 'aî']], ['[o]', ['o', 'au', 'eau', 'ô']], ['[s]', ['s', 'ss', 'c', 'ç', 't', 'sc']], ['[j] (comme dans « yeux »)', ['y', 'ill', 'il', 'i', 'll']],
    ['[z]', ['s', 'z']], ['[j] (comme dans « jour »)', ['j', 'g', 'ge']], ['[é]', ['é', 'er', 'ez', 'ai', 'et', 'ée']], ['[ou]', ['ou', 'où', 'oo']], ['[oi]', ['oi', 'oy', 'oî']], ['[t]', ['t', 'tt', 'th']], ['[r]', ['r', 'rr', 'rh']]];
  function soundOf(le, lg) {
    if (le.slice(0, -1) === lg.slice(0, -1) && /[stdx]$/.test(le) && /[stdxe]$/.test(lg)) return null;
    let p = 0; while (p < le.length && le[p] === lg[p]) p++;
    let q = 0; while (q < le.length - p && q < lg.length - p && le[le.length - 1 - q] === lg[lg.length - 1 - q]) q++;
    for (let l = 0; l <= 2; l++) for (let r = 0; r <= 2; r++) {
      if (p - l < 0 || q - r < 0) continue;
      const a = le.slice(p - l, le.length - q + r), b = lg.slice(p - l, lg.length - q + r);
      if (!a || !b || a === b) continue;
      const S = SOUNDS.find(([, set]) => set.includes(a) && set.includes(b));
      if (S) return { son: S[0], set: S[1], a, b };
    }
    return null;
  }

  // orthographe d'usage : on dit précisément quelle lettre pose problème
  function explainUsage(e, g, ref, at) {
    const le = low(e), lg = low(g), d = describeLetters(e, g), word = B(e);
    const base = `On écrit ${word} : ${d.parts.join(', ') || 'regarde bien chaque lettre'}.`;
    // m devant m, b, p
    if (/m[mbp]/.test(le) && lg.includes(le.replace(/m([mbp])/g, 'n$1').slice(0, le.search(/m[mbp]/) + 2))) return R('m devant m, b, p', 'm-mbp', `${base} Devant les lettres m, b et p, le n se change en ${B('m')}.`, 'emmener, ambulance, temps, sympathique : m devant m, b, p.');
    // s / ss
    if (le.replace(/ss/g, 's') === lg.replace(/ss/g, 's')) return R('s ou ss', 's-ss', `${base} ${/ss/.test(le) ? 'Entre deux voyelles, un seul s se prononce [z] (rose) : pour entendre [s], on double le s.' : 'Ici on entend [z] : entre deux voyelles, un seul s suffit.'}`, 'poison [z] / poisson [s].');
    // g / ge / gu
    if (le.replace(/ge(?=[aou])|gu(?=[ei])/g, 'g') === lg.replace(/ge(?=[aou])|gu(?=[ei])/g, 'g')) return R('g, ge ou gu', 'g-ge-gu', `${base} Devant a, o, u le g est dur [g] ; pour entendre [j] on ajoute un e (mangeons). Devant e, i, le g se prononce [j] ; pour entendre [g] on ajoute un u (guide).`, null);
    // consonne double / simple
    if (le.replace(/(\w)\1/g, '$1') === lg.replace(/(\w)\1/g, '$1')) {
      const dbl = (le.match(/([bcdfglmnprt])\1/) || [])[0];
      return R('Consonne double', null, `${base} ${dbl ? `Ce mot s'écrit avec deux ${B(dbl[0])}.` : 'Ce mot ne prend qu’une seule consonne à cet endroit.'} Il n'y a pas de règle simple : ce mot s'apprend par cœur.`, 'Écris-le dans ton carnet et cherche des mots de la même famille (terre → terrain, atterrir).');
    }
    // lettre muette en fin de mot
    if (le.startsWith(lg) && /^[tdspxc]{1,2}$/.test(le.slice(lg.length))) {
      const m = le.slice(lg.length);
      return R('Lettre muette', 'muettes', `${base} La lettre finale ${B(m)} ne s'entend pas, mais elle s'écrit.`, `Pour trouver une lettre muette, pense au féminin ou à un mot de la même famille : petit → petite, chant → chanter, bois → boisé.`);
    }
    // h muet
    if (le.replace(/h/g, '') === lg.replace(/h/g, '')) return R('Lettre h', null, `${base} Le ${B('h')} ne se prononce pas, mais il fait partie du mot.`, 'Ce mot s’apprend par cœur : écris-le dans ton carnet.');
    // apostrophe / trait d'union / mots collés
    if (bare(le).replace(/['\s-]/g, '') === bare(lg).replace(/['\s-]/g, '')) {
      if (e.includes("'")) return R('Apostrophe', null, `On écrit ${word} avec une apostrophe : devant une voyelle ou un h muet, « le, la, de, que, ne, se… » perdent leur voyelle (c'est l'élision).`, "l'aube, d'ignames, qu'elle, s'arrêtent.");
      if (e.includes('-')) return R('Trait d’union', 'pluriel-composes', `${word} est un mot composé : ses parties sont reliées par un trait d'union.`, 'grand-mère, au-dessus, petit-déjeuner, elle-même, répète-t-elle.');
      if (/\s/.test(g)) return R('Mot coupé', null, `${word} s'écrit en un seul mot. Tu l'as coupé en deux : ${Q(g)}.`, null);
      return R('Mots collés', null, `Il faut séparer les mots : ${word}. Tu les as collés : ${Q(g)}.`, null);
    }
    // nom en -é / -ée, -eur
    if (/té$/.test(le) && /tée$/.test(lg)) return R('Nom en -té', 'noms-ee', `${word} se termine par ${B('-té')} sans e, même s'il est féminin.`, 'Les noms féminins en -té ou -tié ne prennent pas de e (la beauté, l’amitié), sauf la dictée, la montée, la portée…');
    if (le.slice(0, -1) === lg.slice(0, -1) && /[stdx]$/.test(le) && /[stdxe]$/.test(lg)) return R('Lettre muette', 'muettes', `${base} La dernière lettre de ${word} ne s'entend pas : il faut la connaître.`, 'Pour trouver une lettre muette, pense au féminin ou à un mot de la même famille : petit → petite, chant → chanter, bois → boisé. Pour un verbe, regarde son sujet.');
    if (lg.replace(/oe/g, 'œ') === le) return R('Lettre œ', null, `On écrit ${word} avec ${B('œ')} : le o et le e sont collés (« e dans l'o »).`, 'sœur, cœur, œuf, nœud, bœuf, œil : o et e collés.');
    const snd = soundOf(le, lg);
    if (snd) return R('Son et lettres', null, `On écrit ${word}. Le son ${snd.son} peut s'écrire de plusieurs façons (${snd.set.map(B).join(', ')}). Dans ${word}, il s'écrit ${B(snd.a)}, pas ${B(snd.b)}.`, `Ces mots s'apprennent par cœur : écris ${word} dans ton carnet, en soulignant ${B(snd.a)}. Cherche aussi un mot de la même famille, il garde souvent la même lettre.`);
    const tip = 'C’est un mot à apprendre par cœur. Écris-le dans ton carnet de mots et relis-le plusieurs fois.';
    return R("Orthographe d'usage", null, base, tip);
  }

  function explainFault(o, ref) {
    const e = o.e, g = o.g;
    if (o.t === 'missRun') return R('Passage oublié', null, `Tout ce passage manque dans ta copie (${o.cnt} mots).`, 'Si tu as pris du retard, en entraînement appuie sur « Répéter », ou écris au moins les mots que tu as entendus : chaque mot écrit juste compte.');
    if ((e && isP(e)) || (o.t === 'extra' && isP(g))) return explainPunct(o, ref);
    if (o.t === 'miss') {
      const small = /^(le|la|les|l'|un|une|des|de|d'|du|au|aux|et|à|a|en|y|ne|n'|se|s'|que|qu'|qui|il|elle|on)$/i.test(e);
      return R('Mot oublié', null, `Il manque ${QB(e)} : ${excerpt(ref, o.at, null, 3)}`, small ? 'Les petits mots s’oublient vite. Quand le professeur répète le groupe, suis chaque mot avec ton doigt.' : 'Écoute chaque groupe jusqu’au bout et vérifie pendant la répétition.');
    }
    if (o.t === 'extra') return R('Mot en trop', null, `${QB(g)} n'est pas dans le texte dicté${o.at != null && ref[o.at] ? `, ici : ${excerpt(ref, Math.min(o.at, ref.length - 1), null, 3)}` : ''}.`, 'Relis ta copie pendant la relecture du professeur et barre ce qui n’a pas été dit.');
    // mot mal écrit
    if (o.variant) return R('Orthographe acceptée', null, `Tu as écrit ${Q(g)} : c'est aussi accepté. Le texte donne ${QB(e)}, mais les deux orthographes sont correctes.`, null);
    const at = o.at;
    const h = homoSet(e, g); if (h && low(e) !== low(g)) return explainHomo(e, g, ref, at);
    const c = explainCase(e, g, ref, at); if (c) return c;
    if (bare(e) === bare(g)) { // même lettres : accent (et peut-être majuscule)
      const r = explainAccent(e, g, ref, at);
      if (e[0] !== g[0] && e[0] === e[0].toUpperCase() && g[0] !== g[0].toUpperCase()) r.expl += ' Il faut aussi une majuscule au début.';
      return r;
    }
    if (low(e) !== low(g) && e[0] !== g[0] && low(e[0]) === low(g[0])) { // majuscule + autre faute
      const rest = explainFault({ ...o, g: e[0] + g.slice(1) }, ref);
      rest.expl = (startsSentence(ref, at) ? 'Il faut une majuscule (début de phrase). ' : '') + rest.expl;
      return rest;
    }
    const chain = gg => explainVerbEnding(e, gg, ref, at) || explainConj(e, gg, ref, at) || explainAgreement(e, gg, ref, at);
    // accent faux dans le radical + autre faute à la fin (mèle → mêlent) : on explique les deux
    const ea = [...e], ga = [...g], be = [...bare(e)], bg = [...bare(g)];
    if (ea.length === be.length && ga.length === bg.length) {
      let k = 0; while (k < be.length && k < bg.length && be[k] === bg[k]) k++;
      const acc = []; for (let i = 0; i < k; i++) if (low(ea[i]) !== low(ga[i])) acc.push(i);
      if (acc.length && k < Math.max(be.length, bg.length)) {
        const g2 = ea.slice(0, k).join('') + ga.slice(k).join(''), r = chain(g2);
        if (r) {
          const i = acc[0], w = low(ea[i]), h = low(ga[i]);
          r.expl = r.expl.split(nb(Q(g2))).join(nb(Q(g))) + ` <br>Attention aussi à l'accent : dans ${B(e)}, il faut ${ACC_NAME[w] ? ACC_NAME[w] : `un ${B(w)} sans accent`}${ACC_NAME[h] ? ` et non ${ACC_NAME[h]}` : ''}.`;
          return r;
        }
      }
    }
    return chain(g) || explainUsage(e, g, ref, at);
  }

  window.alignCopy = alignCopy;
  window.explainFault = explainFault;
  window.markWords = markWords;
})();
