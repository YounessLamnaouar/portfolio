# Youness Lamnaouar

Personal portfolio built with Vite and React. React renders the components to HTML at build time. The browser loads the interaction code in `src/main.js` and loads EmailJS on form submission.

## Local development

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Run `npm run lint` and `npm test` to check the code and the generated page. Run `npm run build` followed by `npm run preview` to review the production build locally. Static hosting uses the contents of `dist`.

## Editing

- Update experience, education, certifications and projects in `src/data/content.js`. The biography and technology groups are in `src/ui/Hero.jsx` and `src/ui/Skills.jsx`.
- Keep screenshots in `public/images` with 640 and 1280 pixel widths. The portrait uses 540 and 960 pixel square images. Its SVG outline in `Hero.jsx` follows the original photo. Update the outline if you change the portrait.
- The contact form uses the public EmailJS settings `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY`. Never put a private key in client settings.
- The build reads `VITE_SITE_URL` or Vercel’s `VERCEL_PROJECT_PRODUCTION_URL` for canonical links, the social image and the sitemap. For a custom domain set `VITE_SITE_URL` to the public HTTPS origin. Without a production URL the build omits absolute links and the sitemap. Vercel previews use `noindex`.

## Review

Check the project grid and list, arrow keys and Escape in project dialogs, navigation at phone widths, the CV link, and the reduced-motion setting. Use a mocked EmailJS request for automated form tests.
