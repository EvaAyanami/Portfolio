// ============================================================
//  MODIFIE CE FICHIER POUR PERSONNALISER TON PORTFOLIO
// ============================================================

const PORTFOLIO = {
  pseudo: "YELLONOS",
  nom: "Prénom Nom",
  formation: "BTS SIO",
  option: "SISR", // "SISR" ou "SLAM"
  etablissement: "Lycée / École — Ville",
  promo: "2025 — 2027",
  accroche:
    "Étudiant en BTS Services Informatiques aux Organisations. Je construis, je casse, je documente, je recommence.",
  email: "ton.email@exemple.com",
  cv: "", // ex : "assets/cv.pdf" (vide = bouton masqué)

  liens: {
    GitHub: "https://github.com/EvaAyanami",
    LinkedIn: "",
    X: "https://twitter.com/ayaevangelion",
  },

  competences: {
    "Systèmes & réseaux": ["Windows Server", "Linux (Debian)", "Active Directory", "VLAN / routage", "pfSense"],
    "Développement": ["HTML / CSS", "JavaScript", "Python", "PHP", "SQL"],
    "Outils": ["Git / GitHub", "VirtualBox / Proxmox", "GLPI", "Packet Tracer"],
  },

  // Bloc 1 du BTS SIO : compétences du référentiel couvertes par chaque projet
  projets: [
    {
      titre: "Mise en place d'un Active Directory",
      contexte: "Projet de 1re année — Situation professionnelle",
      description:
        "Déploiement d'un domaine Windows Server avec OU, GPO et partages réseau pour une PME fictive.",
      tags: ["Windows Server", "AD DS", "GPO"],
      competences: ["Gérer le patrimoine informatique", "Mettre à disposition un service"],
      lien: "",
      doc: "", // ex : "assets/projet-ad.pdf"
    },
    {
      titre: "Supervision avec Zabbix",
      contexte: "Stage — Entreprise X",
      description:
        "Installation d'un serveur de supervision, ajout des hôtes et création d'alertes.",
      tags: ["Linux", "Zabbix", "SNMP"],
      competences: ["Répondre aux incidents", "Travailler en mode projet"],
      lien: "",
      doc: "",
    },
    {
      titre: "Ce portfolio",
      contexte: "Projet personnel",
      description:
        "Site statique hébergé sur GitHub Pages, sans framework, entièrement personnalisable via un fichier de données.",
      tags: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      competences: ["Développer la présence en ligne", "Organiser son développement professionnel"],
      lien: "https://github.com/EvaAyanami/Portfolio",
      doc: "",
    },
  ],

  veille: {
    sujet: "Sujet de ta veille technologique",
    description:
      "Explique ici pourquoi tu as choisi ce sujet, ce qu'il change pour les organisations et comment tu le suis.",
    outils: ["Feedly", "Google Alertes", "Newsletters", "Reddit / forums", "YouTube"],
    articles: [
      {
        date: "2026-11",
        titre: "Titre de l'article ou de la ressource",
        source: "Nom du site",
        resume: "Résumé en deux phrases de ce que tu en retiens.",
        lien: "",
      },
      {
        date: "2026-10",
        titre: "Deuxième ressource",
        source: "Nom du site",
        resume: "Ce que cette actualité apporte à ton sujet.",
        lien: "",
      },
      {
        date: "2026-09",
        titre: "Troisième ressource",
        source: "Nom du site",
        resume: "Ton analyse personnelle, même courte.",
        lien: "",
      },
    ],
  },
};
