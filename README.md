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

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## SEO and static generation

All public pages, help articles, blog posts and the sitemap are prerendered by `npm run build`. These SEO changes do not require a database or new runtime service. The existing Next.js deployment and image optimization configuration are preserved; this is not a conversion to `output: "export"`.

The canonical origin is `https://www.spentify.app`, defined in `src/lib/site.ts`. `public/robots.txt` must use the same origin. Help and blog sitemap entries are generated from their content data. No modification dates are invented for help pages.

Before deploying:

- Configure a permanent 301/308 redirect from `spentify.app` to `www.spentify.app` in the hosting/domain settings, preserving paths and queries. The audit found a temporary 307 redirect. Domain redirects belong to the host when serving static files.
- Deploy the build, then check the homepage, a help topic/article and a blog post for a direct 200 response and matching www canonical.
- Verify `/sitemap.xml` contains the 80 current public pages, then submit `https://www.spentify.app/sitemap.xml` in Google Search Console.
- Inspect representative URLs in Search Console and run Google's Rich Results Test. Parsable JSON-LD alone does not guarantee rich-result eligibility. The app rating and unverified offers were removed; app markup remains on the homepage without claiming review eligibility.
- Check field LCP, INP and CLS when data is available. The original audit could not retrieve field CWV, so no performance pass or 100/100 score is claimed.

Remaining content work requires real editorial information: identify actual authors/reviewers, add accurate biographies and cite sources for substantive financial claims. Do not invent credentials, ratings or review counts to fill schema fields.
