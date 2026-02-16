# 🎯 Unified Frontend-Store: Complete Test Guide
## Login → Shop → Checkout → Admin Dashboard

---

## ✨ What's New: All-in-One Frontend

The **frontend-store** now includes:
- ✅ **Login System** - User authentication with roles (superadmin/employee)  - ✅ **Shopping Cart** - Add products with material/size customization
- ✅ **Checkout** - Place orders with form validation
- ✅ **Admin Dashboard** - View all orders in real-time (superadmin only)
- ✅ **Order Flow** - Orders placed by customers appear instantly in admin panel

---

## 🚀 Quick Start

### Step 1: Start Backend

```bash
cd backend
npm start
```

**Expected:** ✅ Server running on port 5000, MongoDB Connected

### Step 2: Start Frontend-Store

```bash
cd frontend-store
npm run dev
```

**Expected:** ✅ Vite dev server starts (http://localhost:5173)

---

## 📋 Complete User Journey

### 🔐 PART 1: Login

1. **Open Browser:** http://localhost:5173
2. **You'll be redirected to:** http://localhost:5173/login
3. **Demo Credentials:**

   **For Admin Access (can view orders):**
   ```
   Login ID: admin
   Password: admin123
   ```
   
   **For Customer Access (can shop):**
   ```
   Login ID: customer1
   Password: customer123
   ```

4. **Enter credentials and click "Sign In"**
5. **Success:** Redirected to homepage with user menu visible in header

---

### 🛍️ PART 2: Browse & Add to Cart

1. **Browse Products:**
   - Main page shows product categories (Building Signs, Vehicle Graphics, etc.)
   - Click any category to see products

2. **View Product Details:**
   - Click on any product card
   - Product modal opens with details, images, pricing

3. **Customize & Add to Cart:**
   - Select **Material** (e.g., Vinyl, Aluminum)
   - Select **Size** (e.g., 24x36 in, 48x96 in, Custom)
   - Set **Quantity** (use +/- buttons or type directly)
   - Click **"Add to Cart"**
   - Success message appears

4. **Verify Cart Badge:**
   - Look at top-right header
   - Cart icon shows item count (e.g., "3")

5. **Add More Items:**
   - Browse other categories
   - Add different products with various materials/sizes
   - Cart badge updates automatically

---

### 💳 PART 3: Checkout & Place Order

1. **Go to Checkout:**
   - Click **shopping cart icon** in header
   - Or navigate to: http://localhost:5173/checkout

2. **Review Cart Items:**
   - See all products with:
     - Product name & image
     - Selected material & size
     - Quantity (can adjust with +/- buttons)
     - Price per unit
     - Subtotal
   - Can remove items with trash icon
   - See total at bottom

3. **Fill Order Form:**
   ```
   Company Name: Test Signage Corp
   Contact Person: John Smith
   Email: john@testsignage.com
   Phone: (555) 123-4567
   Street Address: 123 Main Street
   City: Springfield
   State: IL
   Zip Code: 62701
   Payment Method: Card (or Net 30, Bank Transfer, etc.)
   ```

4. **Submit Order:**
   - Click **"Place Order"** button
   - Wait for confirmation (button shows loading spinner)
   - **Success Screen** appears with:
     - ✅ Green checkmark
     - Order ID (e.g., #A3F8B2E1)
     - Confirmation message

5. **Next Steps:**
   - Click "Back to Store" to shop more
   - Or click "Track Order" to view order status

---

### 👨‍💼 PART 4: Admin Dashboard (Superadmin Only)

1. **Access Admin Panel:**
   - Click **user avatar** in top-right header
   - Dropdown menu appears
   - Click **"Admin Dashboard"**
   - Or navigate to: http://localhost:5173/admin/orders

2. **View Orders:**
   - See all orders in table:
     - Order ID (e.g., #A3F8B2E1)
     - Customer name & email
     - Number of items
     - Total amount
     - Date & time placed
     - Status (New/Paid/Shipped)
     - Payment method

3. **Order Statistics:**
   - Top cards show:
     - **Total Orders** - All orders count
     - **New Orders** - Unprocessed orders (orange)
     - **Paid Orders** - Paid orders (green)
     - **Total Revenue** - Sum of all orders

4. **Filter Orders:**
   - Click filter buttons: **All**, **New**, **Paid**, **Shipped**
   - Table updates to show filtered results
   - Filter counts update in real-time

5. **Refresh Data:**
   - Click **"Refresh"** button
   - Orders reload from database
   - Loading spinner appears during fetch

6. **View Order Details:**
   - Scroll down to "Recent Order Details" section
   - See expanded view of last 3 orders with:
     - Full item list
     - SKU codes
     - Quantities × Prices
     - Subtotals
     - Shipping destination
     - Grand total

7. **Return to Store:**
   - Click **"Back to Store"** in top-left
   - Returns to shopping homepage

---

## 🎭 User Roles & Access

### Employee/Customer Role
- ✅ Can login
- ✅ Can browse products
- ✅ Can add to cart
- ✅ Can place orders
- ❌ Cannot access admin dashboard

### Superadmin Role
- ✅ All employee permissions +
- ✅ Can access admin dashboard
- ✅ Can view all orders
- ✅ Can see revenue statistics

---

## 🧪 Test Scenarios

### Scenario 1: Complete Order Flow (Customer)
```
1. Login as customer1
2. Navigate to "Building Signs" category
3. Add "LED Channel Letter Sign" (Aluminum, 36x48 in, Qty: 5)
4. Navigate to "Vehicle Graphics" category
5. Add "Vehicle Vinyl Wrap" (Vinyl, Custom, Qty: 2)
6. Go to checkout
7. Fill form with company details
8. Place order
9. Verify success screen
```

### Scenario 2: Admin View (Superadmin)
```
1. Login as admin
2. Click user menu → Admin Dashboard
3. Verify order from Scenario 1 appears
4. Check "New Orders" count increased by 1
5. Check "Total Revenue" updated
6. Filter by "New" status
7. Click Refresh to reload
8. Verify order details in expanded section
```

### Scenario 3: Multi-User Flow
```
1. Browser 1: Login as customer1 → Place order
2. Browser 2: Login as admin → View order immediately
3. Browser 1: Logout → Login as different customer → Place another order
4. Browser 2: Click Refresh → See both orders
```

### Scenario 4: Authentication Flow
```
1. Open http://localhost:5173 (not logged in)
2. Verify redirect to /login
3. Try to access /checkout directly
4. Verify redirect back to /login
5. Login successfully
6. Verify redirect to homepage
7. Can now access /checkout
8. Logout → Redirected to login
```

---

## 🔍 What to Look For

### ✅ Success Indicators

**Login:**
- User menu appears in header with username
- Role badge shows (superadmin/employee)
- Admin Dashboard link visible (if superadmin)

**Shopping Cart:**
- Cart badge updates with item count
- Products retain material/size selections
- Quantities can be adjusted
- Cart persists across page navigation

**Checkout:**
- Form pre-fills company name from user profile
- Validation prevents empty required fields
- Loading spinner during submission
- Success screen shows order ID
- Cart clears after successful order

**Admin Dashboard:**
- Orders appear immediately after placement
- Statistics calculate correctly
- Filters work properly
- Refresh reloads latest data
- Back button returns to store

### ❌ Error Scenarios to Test

**Authentication Errors:**
- Wrong password → Shows error message
- Empty fields → Validation error
- Non-existent user → Invalid credentials error

**Checkout Errors:**
- Empty cart → "Cart is empty" error
- Missing required fields → Validation error
- Backend down → Network error message

**Admin Access:**
- Employee trying to access /admin/orders → Redirects to home
- Not logged in → Redirects to login

---

## 🐛 Troubleshooting

### Issue: Can't login

**Check:**
1. Backend is running on port 5000
2. MongoDB is connected
3. Users exist in database

**Run seed script if needed:**
```bash
cd backend
node scripts/seedUsers.js
```

**Default users created:**
- `admin` / `admin123` (superadmin)
- `customer1` / `customer123` (employee)

---

### Issue: Orders not appearing in admin

**Check:**
1. Order actually placed successfully (check success screen)
2. Admin panel is refresh (click Refresh button)
3. No filter hiding orders (click "All" filter)

**Verify in MongoDB:**
```bash
mongosh
use ecommerce_db
db.orders.find().pretty()
```

---

### Issue: Cart not working

**Check:**
1. Browser console for errors (F12 → Console tab)
2. SessionStorage has cart data (F12 → Application → Session Storage)
3. CartContext is loaded (should see provider in React DevTools)

**Clear cart:**
```javascript
// In browser console:
sessionStorage.removeItem('b2b_cart');
location.reload();
```

---

### Issue: "CORS error" in console

**Fix backend CORS:**
```javascript
// backend/server.js
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));
```

---

## 📊 Database Inspection

**View all orders:**
```bash
mongosh
use ecommerce_db
db.orders.find().pretty()
```

**Count orders by status:**
```javascript
db.orders.aggregate([
  { $group: { _id: "$status", count: { $sum: 1 } } }
])
```

**Total revenue:**
```javascript
db.orders.aggregate([
  { $group: { _id: null, total: { $sum: "$total" } } }
])
```

**View users:**
```javascript
db.users.find({}, { loginId: 1, role: 1, companyName: 1 }).pretty()
```

---

## 🎯 Expected Results Summary

| Action | Expected Outcome |
|--------|------------------|
| Open app (not logged in) | Redirects to /login |
| Login with valid credentials | Redirects to home, shows user menu |
| Browse categories | Products load from database |
| Add item to cart | Badge shows count, success message |
| Go to checkout (not logged in) | Redirects to /login |
| Go to checkout (logged in) | Shows cart items, form prefilled |
| Submit order | Success screen, cart clears, order ID shown |
| Admin: View orders | Table shows all orders with correct data |
| Admin: Filter by status | Only matching orders displayed |
| Admin: Refresh | Loads latest data from database |
| Employee: Access /admin/orders | Redirected to home (no access) |
| Logout | User menu disappears, redirects to login |

---

## 🔗 Important URLs

| URL | Purpose | Access |
|-----|---------|--------|
| http://localhost:5173 | Homepage | All users |
| http://localhost:5173/login | Login page | Public |
| http://localhost:5173/checkout | Checkout | Authenticated only |
| http://localhost:5173/admin/orders | Admin dashboard | Superadmin only |
| http://localhost:5173/category/:id | Category products | All users |
| http://localhost:5000/api/orders | Orders API | Backend |

---

## 🎉 Success Criteria

✅ **Complete Flow Works:**
1. User logs in
2. Browses products
3. Adds items to cart
4. Proceeds to checkout
5. Fills form and submits
6. Receives order confirmation
7. Admin sees order immediately
8. Statistics update correctly
9. User can logout

✅ **Authentication Works:**
- Login protects routes
- User sessions persist on refresh
- Logout clears session
- Role-based access control works

✅ **Data Flows Correctly:**
- Frontend → Backend → MongoDB
- Orders saved with all details
- Admin fetches real data
- Real-time updates work

---

## 📅 Next Steps

After confirming everything works:

1. **Order Status Management** - Add ability for admin to update order status
2. **Email Notifications** - Send confirmation emails on order placement
3. **Order History** - Show customer their past orders
4. **Product Search** - Implement search functionality in header
5. **File Uploads** - Allow customers to upload design files with orders
6. **Invoices** - Generate PDF invoices for orders
7. **Payment Integration** - Connect Stripe, PayPal for real payments

---

**Need Help?** Check:
- Backend terminal for API errors
- Browser console (F12) for frontend errors
- Network tab for failed HTTP requests
- MongoDB logs for database issues

**Everything Working?** 🎉 You now have a complete B2B e-commerce system with authentication, shopping cart, checkout, and admin panel!
