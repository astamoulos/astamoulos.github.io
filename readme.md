# mynutrihome

Source for [mynutrihome.gr](https://mynutrihome.gr), built with Astro and Tailwind CSS. Based on the [Astroplate](https://github.com/zeon-studio/astroplate) template (MIT).

## Development

Requires the Node version in `.nvmrc` and Yarn.

```bash
yarn install
yarn dev      # local dev server
yarn build    # production build to dist/
npm run check  # type check (not `yarn check`, which is a different command)
```

## Where things live

- `src/content/` – page, blog and homepage text
- `src/config/` – site settings, menus, social links, theme
- `public/images/` – images

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy-to-github-pages.yml`.
