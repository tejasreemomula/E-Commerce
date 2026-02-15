# Frontend (Simple E-Commerce)

## Quick start

1. Open a terminal in `Frontend/`
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev` (runs on http://localhost:5173 and proxies `/api` to backend at http://localhost:3000)

Make sure your backend is running (`cd backend && npm start`).

## Build for production

1. `npm run build` — produces a `dist/` folder
2. To serve with your current Express server (which serves `../Frontend`), copy the `dist/*` contents into `../Frontend/` (the folder served by Express) or update the Express static middleware to point to `dist/`.

## Seed demo products

There's a simple Node script `seed-products.js` that will POST some demo products to `http://localhost:3000/api/products`. Run it with `node seed-products.js` while your backend is running.

## Notes

- Authentication uses JWT returned by backend; token is stored in `localStorage` and attached automatically to `/api` requests.
- This is minimal, clean UI for prototyping and integration. Feel free to ask for design adjustments or new features.
