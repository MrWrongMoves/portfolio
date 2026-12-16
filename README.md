# Portfolio (React + Vite)

## Run locally
Needs Node.js 20.19+ or 22.12+.
    npm install
    npm run dev       # development
    npm run build     # output in dist/
    npm run preview

## Update content
Edit `src/content.js`. Put images in `public/` and use paths like `/banha.webp` (compress them first).

## Contact form
No API key is needed. Create a form at formspree.io with your professional email, then:
1. Copy `.env.example` to `.env`.
2. Set `VITE_FORM_ENDPOINT=https://formspree.io/f/your-id`.
3. Restart, send a test message and confirm it arrives.
The endpoint is public by design; your email stays with Formspree. Turn on its spam filtering.
The form also has a honeypot field.

## Deploy
Vercel or Netlify: import the GitHub repo, build `npm run build`, output `dist`,
and add `VITE_FORM_ENDPOINT` in the environment settings. Redeploy after changing it.
For social previews, add `og:url` and `og:image` in `index.html` once you have a domain.

## Security and privacy
No analytics or tracking; fonts are self-hosted. Theme choice stays in the visitor's browser.
Formspree processes submitted messages. Never put secrets in `VITE_` variables or `content.js`,
and check screenshots for names, student IDs or student data before publishing.
