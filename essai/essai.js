// Version d'essai de Dicta dans le navigateur : on garde un échantillon des contenus
// et on ajoute un bandeau qui invite à installer l'application complète.
(function () {
  // Pas d'accueil « Faisons connaissance » dans l'essai : on va droit aux dictées.
  try { if (!localStorage.getItem('dicta.cfg')) localStorage.setItem('dicta.cfg', JSON.stringify({ onboarded: true, classe: '3e' })); } catch (e) {}
  // Garde les n premiers éléments de chaque catégorie (ou de la liste entière si pas de clé).
  const garder = (liste, n, cle) => { const compte = {};
    return liste.filter(x => { const k = cle ? x[cle] : '_'; compte[k] = (compte[k] || 0) + 1; return compte[k] <= n; }); };
  window.DICTEES = window.DICTEES.filter(d => ["marche","pluies"].includes(d.id));
  window.REGLES = garder(window.REGLES, 2, 'cat');
  window.THEMES = garder(window.THEMES, 2);
  const bar = document.createElement('a');
  bar.className = 'essaiBar'; bar.href = '../';
  bar.innerHTML = "<span><b>Version d'essai</b><br><small>L'appli complète a 12 dictées et 110 leçons</small></span><span class='essaiBtn'>Installer</span>";
  bar.setAttribute('data-goatcounter-click', 'essai-bandeau');
  const st = document.createElement('style');
  st.textContent = ".essaiBar{position:sticky;top:0;z-index:25;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 12px;background:#ffd84d;color:#1b3a8c;font:15px/1.3 var(--body);text-decoration:none}" +
    ".essaiBtn{background:#1b3a8c;color:#fff;border-radius:10px;padding:6px 10px;font:700 14px var(--head);white-space:nowrap}body.focus .essaiBar{display:none}";
  document.head.appendChild(st);
  document.body.prepend(bar);
})();
