/* =========================================================================
   CONTROLLER — Relie le Model (données) aux Views (gabarits)
   -------------------------------------------------------------------------
   1. lit les données du Model
   2. prépare ce qui doit être calculé (stats, victoires…)
   3. demande aux Views le HTML et l'insère dans la page
   4. gère les petits comportements (image manquante, année du footer…)
   ========================================================================= */
(function (Model, Views) {
  "use strict";

  const $ = id => document.getElementById(id);
  const nomComplet = `${Model.equipe.nom} ${Model.equipe.nomAccent}`.trim();

  /* ---------- Préparation des données ---------- */

  // Ajoute à chaque match : qui est notre équipe, et si c'est une victoire
  function preparerMatchs(matchs) {
    return matchs.map(m => {
      const nousA = m.equipeA === nomComplet;
      const nousB = m.equipeB === nomComplet;
      const nos = nousA ? m.scoreA : m.scoreB;
      const leurs = nousA ? m.scoreB : m.scoreA;
      return { ...m, nousA, nousB, nos, leurs, victoire: nos > leurs };
    });
  }

  // Calcule les chiffres affichés dans le héros à partir des matchs
  function calculerStats(matchs, equipe) {
    const gagnes = matchs.filter(m => m.victoire).length;
    const perdus = matchs.length - gagnes;
    const manchesG = matchs.reduce((t, m) => t + Number(m.nos), 0);
    const manchesP = matchs.reduce((t, m) => t + Number(m.leurs), 0);
    return [
      { valeur: `${gagnes}–${perdus}`,     label: "Matchs gagnés",     victoire: true },
      { valeur: `${manchesG}–${manchesP}`, label: "Manches",           victoire: true },
      { valeur: equipe.divisionCourte,     label: "Division actuelle", victoire: false }
    ];
  }

  // Ajoute "?v=..." aux images du dossier assets pour que le navigateur
  // affiche toujours la dernière version (même si le fichier garde le même nom)
  const version = Date.now();
  const frais = src => src && !/^https?:/.test(src) ? `${src}?v=${version}` : src;
  Model.equipe.logo = frais(Model.equipe.logo);
  Model.roster.joueurs.forEach(j => { j.photo = frais(j.photo); });
  Model.sponsors.partenaires.forEach(p => { p.logo = frais(p.logo); });

  /* ---------- Rendu ---------- */

  function afficherEntete(equipe, stats) {
    $("nav").innerHTML  = Views.nav(equipe, Model.menu);
    $("top").innerHTML  = Views.hero(equipe, stats);
  }

  function afficher() {
    const matchs = preparerMatchs(Model.resultats.matchs);
    const stats  = calculerStats(matchs, Model.equipe);

    document.title = nomComplet;
    afficherEntete(Model.equipe, stats);
    $("resultats").innerHTML = Views.resultats(Model.resultats, matchs);
    $("roster").innerHTML    = Views.roster(Model.roster);
    $("live").innerHTML      = Views.live(Model.live);
    $("sponsors").innerHTML  = Views.sponsors(Model.sponsors);
    $("contact").innerHTML   = Views.contact(Model.contact);
    $("footer").innerHTML    = Views.footer(Model.equipe, new Date().getFullYear());

    // Si le logo ne se charge pas, on revient à l'éclair par défaut
    gererImagesManquantes(() => afficherEntete({ ...Model.equipe, logo: "" }, stats));
  }

  /* ---------- Comportements ---------- */

  // Une image introuvable (mauvais chemin…) ne doit pas casser l'affichage
  function gererImagesManquantes(logoKo) {
    document.addEventListener("error", e => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement)) return;
      const type = img.dataset.fallback;
      console.warn("Image introuvable :", img.getAttribute("src"));
      if (type === "avatar") {
        img.parentElement.textContent = img.parentElement.dataset.initiale || "?";
      } else if (type === "logo") {
        logoKo();
      } else {
        img.remove();
      }
    }, true); // "true" : capte les erreurs d'images qui ne remontent pas sinon
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", afficher);
  } else {
    afficher();
  }

})(window.SiteModel, window.SiteViews);
