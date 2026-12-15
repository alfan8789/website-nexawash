# SakaCarWash — Official Website

Multi-page static website for SakaCarWash, built for deployment to Cloudflare Workers Static Assets.

## Pages
- `/` Home
- `/tentang.html` About SakaCarWash
- `/produk.html` Car wash equipment and technology
- `/layanan.html` Installation, maintenance and support
- `/artikel/` Educational articles
- `/kontak.html` Contact

## Deploy
This project uses Wrangler and Cloudflare Workers Static Assets. Set the Cloudflare build command to `npm run deploy`, or use `npx wrangler deploy` as the deploy command where the dashboard separates build and deploy commands.

Before public launch, set the real production domain in `public/robots.txt` and `public/sitemap.xml`, and replace the contact placeholders in `public/kontak.html`.
