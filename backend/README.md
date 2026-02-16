# B2B Backend API

- **MongoDB**: `mongodb://localhost:27017/Ecommerce`
- **Login**: No sign-up. Users are created by admin only (bulk/company accounts). Login via `POST /api/auth/login` with `loginId` and `password`.

## Setup

1. Install: `npm install`
2. Start MongoDB (localhost:27017).
3. Seed users (run once): `node scripts/seedUsers.js`  
   Creates: `superadmin` / `admin123` (superadmin), `employee1` / `user123` (employee).
4. Seed categories + products for store (optional, run once): `node scripts/seedCategoriesAndProducts.js`
5. Start server: `npm run dev` (port 5000)

## API

- **Auth**: `POST /api/auth/login` — body: `{ "loginId", "password" }` → returns `{ user: { id, username, role, companyName } }`
- **Categories**: `GET /api/categories`, `POST /api/categories` (admin). Category has `name`, `slug`, `imageUrl` (set from AWS when admin uploads).
- **Products**: `GET /api/products`, `GET /api/products/:id`, `GET /api/products/category/:categoryId` (slug or id), `POST /api/products`, `PUT /api/products/:id`, `DELETE /api/products/:id`
- **Orders**: `GET /api/orders`, `GET /api/orders/:id`, `POST /api/orders`, `PUT /api/orders/:id`

**Used by:** Unified frontend (login), Admin panel (products, categories, orders), Store (categories, products). CORS allows frontend origin (e.g. http://localhost:5173).

Env: `MONGO_URI` (default `mongodb://localhost:27017/Ecommerce`), `PORT` (default 5000).
