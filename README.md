# Austin Stephens portfolio

My personal 'get to know me' website, built with [React](https://react.dev), [Vite](https://vite.dev) and TypeScript.

## Development

```sh
npm install
npm run dev       # local dev server
npm run build     # type-check and build to dist/
npm run preview   # preview the production build
```

## Deployment

Pushes to `master` build the site and deploy `dist/` to GitHub Pages via
`.github/workflows/static.yml`. In the repo settings, set **Pages → Source** to **GitHub Actions**.

## Updating the profile photo

Replace `public/img/other/photo_me_3.png` (or change the `src` of `.me-photo` in `index.html`).
