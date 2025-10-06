# Shop Setup Backend

Minimal Express + MongoDB backend scaffold for the Shop Setup project.

Quick start

1. Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
2. Install dependencies: `npm install`.
3. Start dev server: `npm run dev`.

APIs
- POST /api/auth/register
- POST /api/auth/login
- GET /api/products
- POST /api/products (protected)
- GET /api/products/:id
- POST /api/cart (protected)
- GET /api/cart (protected)
- POST /api/orders (protected)

This scaffold includes placeholders for email notifications and admin dashboard features.
