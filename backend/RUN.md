# How to run the backend (Windows PowerShell)

**1. Start MongoDB**  
Make sure MongoDB is running on `localhost:27017` (e.g. start MongoDB service or run `mongod`).

**2. Open terminal in the `backend` folder and run these one by one:**

```powershell
cd "d:\Work in the company task\A_B2b Website\my-fullstack-project\backend"
npm install
node scripts/seedUsers.js
node scripts/seedCategoriesAndProducts.js
npm run dev
```

**Note:** Use semicolon `;` instead of `&&` if you put multiple commands on one line in PowerShell:
```powershell
cd "d:\Work in the company task\A_B2b Website\my-fullstack-project\backend"; npm install; node scripts/seedUsers.js; node scripts/seedCategoriesAndProducts.js; npm run dev
```

**If you see "MongoServerSelectionError" or connection timeout:**  
MongoDB is not running. Start MongoDB first (e.g. Windows: Services → MongoDB, or run `mongod` in a separate terminal).

**Expected output:**
- `seedUsers.js`: "Connected to MongoDB." then "Seeded admin ... and store ..."
- `seedCategoriesAndProducts.js`: "Connected to MongoDB." then "Seeded 5 categories." and "Seeded 6 products."
- `npm run dev`: "MongoDB Connected: ..." and "Server running on port 5000"
