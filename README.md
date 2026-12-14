# Portfolio — Alexandre Rigaud

Site statique publié sur GitHub Pages : https://evaayanami.github.io/Portfolio/

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil |
| `profil.html` | Profil et CV |
| `projets-personnels.html` | Projets personnels |
| `projets-bts.html` | Projets BTS SIO internes |
| `competences.html` | Compétences : serveurs, stockage, IA locale, Linux |
| `veille.html` | Veille technologique |
| `contact.html` | Contact |
| `css/style.css` | Styles communs à toutes les pages |
| `js/theme.js`, `js/main.js` | Mode sombre, menu, encarts PDF |
| `ico/` | Icônes |
| `docs/cv-apercu.jpg` | Miniature du CV affichée sur l'accueil, à régénérer quand le CV change |
| `docs/cv.html`, `docs/cv-photo.jpg` | Source du CV : à modifier puis imprimer en PDF vers `docs/cv.pdf` (A4, sans marges, arrière-plans activés) |
| `docs/` | `cv.pdf` est affiché sur la page Profil |

Le menu est répété dans chaque page : pour ajouter ou renommer une page, le modifier dans tous les fichiers HTML.

Chaque push sur `main` republie le site.

Après une modification de `css/style.css` ou des fichiers `js/`, augmenter le numéro `?v=` de leurs liens dans toutes les pages HTML, pour que les navigateurs rechargent la nouvelle version.
