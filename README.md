# LE 67 — Nation intergalactique officielle

Site statique (HTML / CSS / JavaScript), sans étape de build.

## Mettre en ligne avec GitHub Pages

1. Créez un dépôt GitHub et envoyez-y **le contenu de ce dossier** (`index.html` doit être à la racine du dépôt).
2. Dans le dépôt : **Settings → Pages**.
3. *Build and deployment* → Source : **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**.
4. Après une minute environ, le site est disponible sur `https://<utilisateur>.github.io/<depot>/`.

## Notes

- `.nojekyll` désactive Jekyll pour que tous les fichiers soient servis tels quels.
- `404.html` est la page d’erreur affichée par GitHub Pages.
- GitHub Pages distingue les majuscules des minuscules : les images doivent garder des noms identiques à ceux de `data-img` dans les pages (ex. `banner-nation.jpg`).
- Les images manquantes (affichées « IMAGE À GÉNÉRER ») se remplacent en déposant un fichier `.webp`, `.jpg` ou `.png` du même nom dans `assets/img/`.

## Structure

```
index.html, nation.html, sisi.html, gouv.html, justice.html,
lois.html, culture.html, eco.html, actu.html, 404.html
css/style.css    js/main.js
assets/img/      assets/pigeons/
```
