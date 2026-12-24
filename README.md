This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy to GitHub Pages

This project is configured for static export (`output: "export"` in `next.config.ts`).
The `.github/workflows/deploy.yml` workflow builds the site with `npm run build`
on pushes to `main` and deploys the generated `out/` directory to GitHub Pages.

To serve the site at `https://books.bloomoralabs.org`:

1. In the repository settings, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.
2. Point the `books.bloomoralabs.org` DNS record to GitHub Pages and wait for HTTPS certificate provisioning.
3. `public/CNAME` is copied into `out/CNAME` during the build so GitHub Pages uses the custom domain.

For local verification, run `npm ci && npm run build` and inspect `out/`.

## SEO Configuration

The canonical production URL is configured as `https://books.bloomoralabs.org` in `lib/site.ts`.
The app generates page metadata, canonical URLs, Open Graph metadata, JSON-LD
book data, `sitemap.xml`, and `robots.txt`. The sitemap is available at
`/sitemap.xml` after deployment.

## Downloads

Download links point directly to the PDFs in `public/pdfs/`. Static hosting does
not run server API routes, so the former Appwrite download-counter endpoint has
been removed.
