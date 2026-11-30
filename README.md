# ADAURA — Feel the Aura

Storefront for Adaura Perfumery (Lucknow), built with React, Vite, and Tailwind CSS.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Configuration

- **Catalog & Store Settings:** `src/data/products.js`
- **Environment Variables:** Copy `.env.example` to `.env` for EmailJS and Razorpay keys when deploying.
- **Serverless Payment Routes:** `api/create-razorpay-order.js` and `api/verify-razorpay-payment.js` (deployed on Vercel).
