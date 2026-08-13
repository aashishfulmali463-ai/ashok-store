# Live Admin Setup

This package adds a Netlify Functions + Netlify Blobs backend and `/admin.html`.

## Deploy
1. Upload this folder to a GitHub repository.
2. Connect that repository to the Netlify site.
3. In Netlify Site configuration -> Environment variables, add:
   `ADMIN_TOKEN` = a long random secret.
4. Redeploy.
5. Open `https://YOUR-SITE.netlify.app/admin.html`.

## Important
- This is a backend foundation; the existing storefront still needs to be changed to read `/api/store` for live product data.
- Orders are stored as `pending`. Do not treat a UTR alone as proof of payment.
- For automatic payment verification, connect an approved payment gateway webhook to the orders function.
- Keep private product files and keys server-side. Do not put secrets in public JavaScript.
- Use this system for legitimate digital products.
