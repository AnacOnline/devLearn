# DevLearn — Plateforme d'Apprentissage Web

Plateforme moderne et minimaliste d'apprentissage du développement web (HTML, CSS, JavaScript) avec quiz interactifs, chronomètre et outils de pratique.

**Site en ligne :** https://anaconline.github.io/devLearn/

## Stack

- [React 18](https://react.dev/) + [Vite 6](https://vite.dev/)
- [React Router 7](https://reactrouter.com/) (`HashRouter`, compatible avec l'hébergement statique GitHub Pages)
- ESLint

## Développement local

```bash
npm install
npm run dev
```

Le site est servi sur `http://localhost:5173/devLearn/` (la base Vite est `/devLearn/`).

## Scripts

| Commande | Description |
| --- | --- |
| `npm run dev` | Serveur de développement Vite |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Prévisualisation du build |
| `npm run lint` | Analyse ESLint |

## Déploiement

Le déploiement sur GitHub Pages est automatique : chaque push sur la branche `master` déclenche le workflow GitHub Actions [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), qui construit le site et le publie sur GitHub Pages.

Pages est configuré avec la source **GitHub Actions** (et non plus « Deploy from a branch »). Le build utilise `base: "/devLearn/"` défini dans `vite.config.js` pour que les assets soient servis sous `/devLearn/`.
