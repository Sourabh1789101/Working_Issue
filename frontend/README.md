# Unified B2B Frontend (Login → Admin or Store)

One frontend with **login**. After signing in with **Login ID** and **password**, you are taken to either the **Admin** app or the **Store** app depending on your credentials.

## Backend required

All data (login, products, categories, orders) comes from the backend (MongoDB `localhost:27017`, db `Ecommerce`).

1. Start MongoDB (e.g. on `localhost:27017`).
2. Run backend and seed data (once):

```bash
cd backend
npm install
npm run seed        # creates users: superadmin/admin123, employee1/user123
npm run seed:data   # creates categories + sample products for the store
npm run dev         # API on port 5000
```

3. Run unified frontend:

```bash
cd frontend
cp .env.example .env   # optional: edit if API is not on localhost:5000
npm install
npm run dev
```

4. Open http://localhost:5173 → login. **Admin** (admin/admin123) → Admin panel (products, orders, categories from API). **Store** (store/store123) → Store (categories & products from API).

## Flow

1. **/** or **/login** → Login page (Login ID + Password).
2. After login:
   - **admin** / admin123 → redirects to **/admin** (Admin dashboard).
   - **store** / store123 → redirects to **/store** (B2B Store).
3. Session is kept in `sessionStorage`; refresh keeps you in the same app until you log out (logout can be added in each app).
