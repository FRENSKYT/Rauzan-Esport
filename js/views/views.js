/* =========================================================================
   VIEW — Gabarits HTML de chaque section
   -------------------------------------------------------------------------
   Chaque fonction reçoit des données et renvoie du HTML (texte).
   Elles ne lisent jamais le Model directement : c'est le Controller qui
   leur passe ce dont elles ont besoin. Modifiez ce fichier pour changer
   la MISE EN PAGE d'une section (pas son contenu).
   ========================================================================= */
window.SiteViews = (function () {

  // Échappe le texte pour éviter qu'un caractère spécial casse le HTML
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Lien externe (ouvre un nouvel onglet)
  const ext = 'target="_blank" rel="noopener"';

  // Icônes des avantages sponsors
  const icones = {
    maillot: '<path d="M14 5 5 10l3 8 4-2v19h16V16l4 2 3-8-9-5c-1 3-3 5-6 5s-5-2-6-5Z"/>',
    live:    '<rect x="4" y="8" width="32" height="20" rx="3"/><path d="M14 34h12M20 28v6M17 14v8l7-4z"/>',
    eclair:  '<path d="M23 4 9 22h10l-3 14 15-19H21z"/>'
  };

  /* ---------- Logo (image ou éclair par défaut) ---------- */
  function logo(equipe) {
    return equipe.logo
      ? `<img src="${esc(equipe.logo)}" alt="" data-fallback="logo">`
      : `<svg aria-hidden="true"><use href="#b"/></svg>`;
  }

  /* ---------- Navigation ---------- */
  function nav(equipe, menu) {
    return `<div class="wrap">
      <a class="brand" href="#top">${logo(equipe)}${esc(equipe.nom)} ${esc(equipe.nomAccent)}</a>
      <div class="links">${menu.map(l => `<a href="#${esc(l.cible)}">${esc(l.texte)}</a>`).join("")}</div>
    </div>`;
  }

  /* ---------- Héros ---------- */
  function hero(equipe, stats) {
    const centre = equipe.logo
      ? `<img class="logo-img bolt" src="${esc(equipe.logo)}" alt="Logo ${esc(equipe.nom)}" data-fallback="logo">`
      : "";
    return `<div class="wrap">
      <div>
        <span class="tag"><i></i>${esc(equipe.circuit)} · ${esc(equipe.division)}</span>
        <h1>${esc(equipe.nom)} <span>${esc(equipe.nomAccent)}</span></h1>
        <p class="lead">${esc(equipe.description)}</p>
        <div class="score">
          ${stats.map(s => `<div class="stat${s.victoire ? " w" : ""}"><b>${esc(s.valeur)}</b><small>${esc(s.label)}</small></div>`).join("")}
        </div>
        <div class="cta">
          <a class="btn primary" href="#sponsors">Devenir sponsor</a>
          <a class="btn" href="#resultats">Voir nos résultats</a>
        </div>
      </div>
      <div class="art">
        <svg viewBox="0 0 600 520" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#f6c21a" stop-opacity=".45"/><stop offset="1" stop-color="#f6c21a" stop-opacity="0"/></radialGradient>
            <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c21a" stop-opacity="0"/><stop offset="1" stop-color="#f6c21a" stop-opacity=".5"/></linearGradient>
          </defs>
          <g stroke="url(#fl)" stroke-width="1.2" fill="none">
            <path d="M0 380H600M0 410H600M0 445H600M0 485H600M0 520H600"/>
            <path d="M300 350 0 520M300 350 120 520M300 350 220 520M300 350 300 520M300 350 380 520M300 350 480 520M300 350 600 520"/>
          </g>
          <ellipse cx="300" cy="420" rx="190" ry="34" fill="#000" opacity=".55"/>
          <circle cx="300" cy="230" r="230" fill="url(#glow)"/>
          <circle cx="300" cy="230" r="170" fill="none" stroke="#f6c21a" stroke-opacity=".35" stroke-width="2"/>
          <circle cx="300" cy="230" r="196" fill="none" stroke="#f6c21a" stroke-opacity=".15" stroke-width="1" stroke-dasharray="4 10"/>
          ${equipe.logo ? "" : `<g class="bolt"><use href="#b" x="150" y="60" width="300" height="340"/></g>`}
        </svg>
        ${centre}
      </div>
    </div>`;
  }

  /* ---------- Résultats ---------- */
  // matchs : [{ equipeA, scoreA, equipeB, scoreB, division, round, nousA, nousB, victoire }]
  function resultats(section, matchs) {
    let derniere = "";
    const lignes = matchs.map(m => {
      const titreDiv = m.division !== derniere ? `<h3 class="dv">${esc(m.division)}</h3>` : "";
      derniere = m.division;
      const sc = (n, nous) => nous ? `<em>${esc(n)}</em>` : esc(n);
      return titreDiv + `<div class="m${m.victoire ? "" : " loss"}">
        <span class="team${m.nousA ? " us" : ""}">${esc(m.equipeA)}</span>
        <span class="res">${sc(m.scoreA, m.nousA)} – ${sc(m.scoreB, m.nousB)}</span>
        <span class="team right${m.nousB ? " us" : ""}">${esc(m.equipeB)}</span>
        <span class="rd">${esc(m.division)} · ${esc(m.round)} · ${m.victoire ? "Victoire" : "Défaite"}</span>
      </div>`;
    }).join("");

    return `<div class="wrap">
      <h2>${esc(section.titre)}</h2>
      <p class="lead">${esc(section.intro)}</p>
      <div class="matches">${lignes}</div>
      ${section.note ? `<p class="note">${esc(section.note)}</p>` : ""}
    </div>`;
  }

  /* ---------- Roster ---------- */
  function avatar(j) {
    const initiale = esc(j.pseudo.charAt(0));
    return j.photo
      ? `<div class="av" data-initiale="${initiale}"><img src="${esc(j.photo)}" alt="Photo de ${esc(j.pseudo)}" loading="lazy" data-fallback="avatar"></div>`
      : `<div class="av">${initiale}</div>`;
  }

  function carteJoueur(j) {
    const reseaux = (j.reseaux || []).length
      ? `<div class="socials">${j.reseaux.map(r => `<a href="${esc(r.lien)}" ${ext}>${esc(r.nom)}</a>`).join("")}</div>`
      : "";
    return `<div class="joueur">
      ${avatar(j)}
      <h3>${esc(j.pseudo)}</h3>
      <span class="role${j.capitaine ? " cap" : ""}">${esc(j.role || (j.capitaine ? "Capitaine" : "Joueur"))}</span>
      ${reseaux}
    </div>`;
  }

  function roster(section) {
    return `<div class="wrap">
      <h2>${esc(section.titre)}</h2>
      <p class="lead">${esc(section.intro)}</p>
      <div class="roster">${section.joueurs.map(carteJoueur).join("")}</div>
    </div>`;
  }

  /* ---------- Live ---------- */
  function live(l) {
    return `<div class="wrap">
      <div>
        <h2>${esc(l.titre)}</h2>
        <p class="lead">${esc(l.intro)}</p>
        <div class="cta"><a class="btn tw" href="${esc(l.lien)}" ${ext}>${esc(l.bouton)}</a></div>
      </div>
      <div class="screen"><div><span class="dot">Diffusé en live</span><b>${esc(l.texteLien)}</b><small>${esc(l.sousTitre)}</small></div></div>
    </div>`;
  }

  /* ---------- Sponsors ---------- */
  function partenaire(p) {
    const contenu = (p.logo ? `<img src="${esc(p.logo)}" alt="${esc(p.nom)}" loading="lazy">` : "") + `<span>${esc(p.nom)}</span>`;
    return p.lien
      ? `<a class="partner" href="${esc(p.lien)}" ${ext}>${contenu}</a>`
      : `<div class="partner">${contenu}</div>`;
  }

  function sponsors(s) {
    const avantages = s.avantages.map(a => `<div class="o">
        <svg viewBox="0 0 40 40" fill="none" stroke="#f6c21a" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true">${icones[a.icone] || icones.eclair}</svg>
        <h3>${esc(a.titre)}</h3><p>${esc(a.texte)}</p>
      </div>`).join("");
    const partenaires = s.partenaires.length
      ? `<div class="partners">${s.partenaires.map(partenaire).join("")}</div>` : "";
    const slot = s.emplacementLibre && s.emplacementLibre.afficher
      ? `<div class="slot"><b>${esc(s.emplacementLibre.titre)}</b>${esc(s.emplacementLibre.texte)}</div>` : "";

    return `<div class="wrap">
      <h2>${esc(s.titre)}</h2>
      <p class="lead">${esc(s.intro)}</p>
      <div class="offers">${avantages}</div>
      ${partenaires}
      ${slot}
    </div>`;
  }

  /* ---------- Contact ---------- */
  function contact(c) {
    return `<div class="wrap">
      <h2>${esc(c.titre)}</h2>
      <p class="lead">${esc(c.intro)}</p>
      <a class="mail" href="mailto:${esc(c.email)}">${esc(c.email)}</a>
      ${c.note ? `<p class="note">${esc(c.note)}</p>` : ""}
      <div class="cta"><a class="btn primary" href="${esc(c.bouton.lien)}" ${ext}>${esc(c.bouton.texte)}</a></div>
    </div>`;
  }

  /* ---------- Pied de page ---------- */
  function footer(equipe, annee) {
    return `<span>© ${annee} ${esc(equipe.nom)} ${esc(equipe.nomAccent)}</span>
      <span>Circuit compétitif ${esc(equipe.circuit)} · ${esc(equipe.division)}</span>`;
  }

  return { nav, hero, resultats, roster, live, sponsors, contact, footer };
})();
