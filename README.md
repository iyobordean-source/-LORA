# ÉLORA

A React and Vite boutique site for an ÉLORA watches, handbags and jewelry concept. Product names, prices, descriptions and stock photography are sample content; replace them with confirmed product information and campaign photography before using the site as a live shop.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Set `VITE_WHATSAPP_NUMBER` to the business number in international format, digits only (for example, country code followed by the number). Set `VITE_INSTAGRAM_URL` to the brand account URL.
4. Start the site with `npm run dev`.

Build a production bundle with `npm run build`, then preview it using `npm run preview`.

## Content

- Edit the shared product list, prices, descriptions, categories and image paths in `src/data/products.js`.
- WhatsApp and Instagram settings live in `src/config.js` and are read from the root `.env.local` file.
- Image source and photographer details are listed in [PHOTO_CREDITS.md](./PHOTO_CREDITS.md).
