# Marcus Muasa — Portfolio

A responsive Next.js portfolio for Marcus Muasa, positioned as a Senior Software Engineer.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the detected Next.js framework settings and deploy.
4. Add your custom domain in the Vercel project settings when ready.

No environment variables are required. Vercel is the recommended host for this Next.js version. The existing GitHub Pages deployment can remain available separately if you maintain a static-export build. Do not point the same production domain at both hosts at once.

## Before publishing

- Confirm that all five project descriptions accurately reflect Marcus's own contributions.
- Bionova and ShikaSoft Solutions are client projects, not employment entries. Add the exact scope, responsibilities and outcomes for each case study.
- Confirm whether `https://badili.africa` and `https://paylend.africa` are the preferred public links.
- Replace `marcusmuasa.dev` in `app/layout.tsx` with the final portfolio domain.
- Consider adding a downloadable CV and project screenshots with permission.
- The Experience timeline has been replaced with an online resume section and the supplied QR code (`public/resume-qr.png`). The resume link is `https://p8zlk9.staticfast.com/`.
- The footer links to LinkedIn (`https://www.linkedin.com/in/marcus-muasa/`) and GitHub (`https://github.com/bakslash`).


## Project imagery

The project cards use externally hosted image assets: Paylend's published logo, a Badili Kenya smartphone product image, and an Omnivoltaic solution image. Bionova and ShikaSoft currently use clearly labelled preview placeholders because their websites did not expose retrievable page imagery during this update. Replace those placeholders with approved screenshots when available.
