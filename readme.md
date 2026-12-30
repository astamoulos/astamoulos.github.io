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

### Photos

Save a photo under one of these names (`.jpg`, `.png` or `.webp`) and it appears on the site:

- `public/images/portrait.jpg` – portrait, on the homepage and the about page
- `public/images/office.jpg` – wide photo of the office, on the about page

Missing photos are marked with a dashed frame in `yarn dev` only.

### Articles

The sample articles are drafts. Write the text and set `draft: false`; the "Άρθρα" menu link appears with the first published article.

### Booking form

`src/layouts/partials/BookingForm.astro` posts to the existing Google Form. If a question or option changes in Google Forms, change it there too.

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy-to-github-pages.yml`.
