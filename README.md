# Portfolio BTS — Alexandre Rigaud

Site portfolio statique conçu pour être hébergé gratuitement sur **GitHub Pages** (aucune compilation requise, chemins relatifs).

## Structure du dossier

- `index.html` — Contenu du portfolio (À propos, BTS SIO, Compétences, Projets, Stages, Veille, Contact)
- `styles.css` — Mise en page responsive et thème clair / sombre
- `script.js` — Navigation mobile, filtres de projets, modale de détails, copie e-mail, formulaire `mailto:`
- `assets/` — Dossier prévu pour vos fichiers PDF (CV, tableau de synthèse) et images
- `.nojekyll` — Indique à GitHub Pages de servir les fichiers statiques directement sans Jekyll

## Éléments à personnaliser avant publication

1. **Identité & parcours (`index.html`)** : renseignez votre établissement, votre Baccalauréat, votre spécialité exacte (SLAM / SISR) et vos liens GitHub / LinkedIn.
2. **Documents PDF (`assets/`)** : placez vos PDF dans `assets/` puis remplacez `href="#"` sur les boutons *Télécharger mon CV* et *Tableau de synthèse* par `href="assets/cv-alexandre-rigaud.pdf"` et `href="assets/tableau-synthese-bts-sio.pdf"`.
3. **Projets, stages & veille (`index.html`)** : remplacez les exemples par vos propres projets, captures, dépôts GitHub, stages et articles de veille.
4. **Contact (`index.html`)** : remplacez `alexandre.rigaud@exemple.fr` par votre adresse e-mail.

## Déployer sur GitHub Pages

1. Créez un dépôt sur GitHub (par exemple `portfolio` ou `<votre-pseudo>.github.io`).
2. Envoyez les fichiers de ce dossier sur la branche `main` :
   ```bash
   git init
   git add .
   git commit -m "Initialisation du portfolio BTS"
   git branch -M main
   git remote add origin https://github.com/<votre-pseudo>/<votre-depot>.git
   git push -u origin main
   ```
3. Sur GitHub, ouvrez **Settings → Pages**.
4. Dans **Build and deployment**, choisissez **Deploy from a branch**, sélectionnez `main` et `/ (root)`, puis cliquez sur **Save**.
5. Après 1 à 2 minutes, votre site sera en ligne à l'adresse indiquée par GitHub Pages.
