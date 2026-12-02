/* =========================================================================
   MODEL — Toutes les données du site
   -------------------------------------------------------------------------
   👉 C'est LE fichier à modifier pour mettre le site à jour.
      Vous n'avez normalement pas besoin de toucher aux autres fichiers.

   Images : déposez vos fichiers dans le dossier /assets puis indiquez
   leur chemin ici, par exemple  photo: "assets/joueurs/frenskyt.jpg".
   Laissez  ""  (vide) pour garder l'affichage par défaut
   (éclair doré pour le logo, initiale pour les joueurs).
   ========================================================================= */
window.SiteModel = {

  /* ---------- Équipe ---------- */
  equipe: {
    nom: "Rauzan",
    nomAccent: "Esport",                   // partie du titre affichée en doré
    logo: "assets/logo/logo.png",                              // ex : "assets/logo/logo.png"
    circuit: "EVA",
    division: "Division 1",
    divisionCourte: "D1",
    description: "Équipe esport en réalité virtuelle engagée sur le circuit compétitif EVA. Quatre joueurs, un capitaine, et une montée de la Division 3 à la Division 1 sans perdre une seule manche."
  },

  /* ---------- Menu ---------- */
  // "cible" = id de la section vers laquelle le lien fait défiler la page
  menu: [
    { texte: "Résultats", cible: "resultats" },
    { texte: "Roster",    cible: "roster" },
    { texte: "Live",      cible: "live" },
    { texte: "Sponsors",  cible: "sponsors" },
    { texte: "Contact",   cible: "contact" }
  ],

  /* ---------- Résultats ---------- */
  // Mettez les matchs du plus récent au plus ancien.
  // Les scores du héros (matchs gagnés, manches) sont calculés automatiquement.
  resultats: {
    titre: "Notre parcours",
    intro: "Six matchs, six victoires 2–0 en Division 3 puis en Division 2 : aucune manche concédée sur la route de la Division 1.",
    note: "Résultats du circuit compétitif EVA, Divisions 3 et 2.",
    matchs: [
      { equipeA: "JPTT",                 scoreA: 0, equipeB: "Rauzan Esport",        scoreB: 2, division: "Division 2", round: "Round 3" },
      { equipeA: "Rauzan Esport",        scoreA: 2, equipeB: "French Special Force", scoreB: 0, division: "Division 2", round: "Round 2" },
      { equipeA: "Revengers",            scoreA: 0, equipeB: "Rauzan Esport",        scoreB: 2, division: "Division 2", round: "Round 1" },
      { equipeA: "Rauzan Esport",        scoreA: 2, equipeB: "RetourLobby",          scoreB: 0, division: "Division 3", round: "Round 3" },
      { equipeA: "Rauzan Esport",        scoreA: 2, equipeB: "Vortex Esport",        scoreB: 0, division: "Division 3", round: "Round 2" },
      { equipeA: "Rauzan Esport",        scoreA: 2, equipeB: "Contrôle Fiscal",      scoreB: 0, division: "Division 3", round: "Round 1" }
    ]
  },

  /* ---------- Roster ---------- */
  // photo    : chemin de l'image (carrée de préférence), ou "" pour l'initiale
  // role     : texte affiché sous le pseudo
  // capitaine: true pour mettre le badge doré
  // reseaux  : liens optionnels, ex : [{ nom: "Twitch", lien: "https://twitch.tv/..." }]
  roster: {
    titre: "Le roster",
    intro: "Quatre joueurs soudés, menés par leur capitaine FRENSKYT.",
    joueurs: [
      { pseudo: "FRENSKYT", role: "Capitaine", capitaine: true, photo: "assets/logo/frenskyt.jpg", reseaux: [] },
      { pseudo: "Nefusiau", role: "Joueur",                     photo: "assets/logo/nefusiau.jpg", reseaux: [] },
      { pseudo: "Kpushh",   role: "Joueur",                     photo: "assets/logo/kpushh.jpg", reseaux: [] },
      { pseudo: "Wazzzaaa", role: "Joueur",                     photo: "assets/logo/waza.jpg", reseaux: [] }
    ]
  },

  /* ---------- Live ---------- */
  live: {
    titre: "Suivez nos matchs en direct",
    intro: "Nos rencontres sont diffusées sur la chaîne Twitch d'EVA Amiens. Pour un sponsor, c'est une visibilité devant une audience passionnée de compétition.",
    lien: "https://www.twitch.tv/eva_amiens",
    texteLien: "twitch.tv/eva_amiens",
    sousTitre: "Matchs officiels EVA",
    bouton: "Regarder sur Twitch"
  },

  /* ---------- Sponsors ---------- */
  sponsors: {
    titre: "Pourquoi nous sponsoriser",
    intro: "Une jeune équipe qui gagne, un sport en pleine croissance et un partenaire mis en avant partout où l'équipe joue.",
    // icone : "maillot", "live" ou "eclair"
    avantages: [
      { icone: "maillot", titre: "Votre logo sur nos maillots", texte: "Votre marque figure sur le merch de l'équipe, porté en match et lors des événements." },
      { icone: "live",    titre: "Exposition en live",           texte: "Nos matchs sont retransmis sur Twitch : vos couleurs sont visibles à chaque rencontre diffusée." },
      { icone: "eclair",  titre: "Une équipe qui monte",         texte: "De la Division 3 à la Division 1 sans perdre une manche : associez votre marque à une équipe en pleine progression." }
    ],
    // Vos partenaires actuels. Ex :
    // { nom: "Boutique Gaming", logo: "assets/sponsors/boutique.png", lien: "https://..." }
    partenaires: [],
    // Encadré « Votre logo ici » (affiché en plus des partenaires)
    emplacementLibre: {
      afficher: true,
      titre: "Votre logo ici",
      texte: "Cet emplacement est réservé à nos futurs partenaires."
    }
  },

  /* ---------- Contact ---------- */
  contact: {
    titre: "Parlons partenariat",
    intro: "Vous êtes une marque, une boutique ou une entreprise de la région et vous souhaitez soutenir l'équipe ? Contactez notre capitaine FRENSKYT.",
    email: "contact@rauzan-esport.fr",
    note: "Adresse d'exemple, à remplacer par votre vraie adresse de contact.", // mettez "" pour la masquer
    bouton: { texte: "Nous voir jouer", lien: "https://www.twitch.tv/eva_amiens" }
  }
};
