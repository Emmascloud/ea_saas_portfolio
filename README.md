# Emmanuel Adeoba — Portfolio

A responsive Next.js 14 portfolio featuring five project case studies and the supplied project screenshots.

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

## Before publishing

1. If you prefer direct email enquiries, replace the GitHub contact button in `app/page.tsx` with your verified `mailto:` address.
2. Replace any project descriptions or technology tags that do not exactly reflect your implementation.
3. Add verified live URLs to the `href` fields for projects when available.
4. In `app/layout.tsx`, set your real production domain in metadata when ready.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Sign in at https://vercel.com and choose **Add New → Project**.
3. Import the GitHub repository. Vercel detects Next.js automatically.
4. Keep the default build command (`next build`) and output settings.
5. Click **Deploy**. Every push to the connected production branch will trigger a new deployment.

No environment variables are required for this portfolio as currently implemented.
