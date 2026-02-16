# Integration Test Guide
## Frontend-Store → Backend → Frontend-Admin

### Prerequisites
- MongoDB running locally (default port 27017)
- Node.js installed
- All dependencies installed in backend, frontend-store, and frontend-admin

---

## Step 1: Start Backend Server

```bash
cd backend
npm install  # if not done already
npm start    # or node server.js
```

**Expected Output:**
```
Server running on port 5000
MongoDB Connected
```

**Backend URL:** http://localhost:5000

---

## Step 2: Start Frontend-Store (Customer Interface)

```bash
cd frontend-store
npm install  # if not done already
npm run dev
```

**Expected Output:**
```
VITE ready in XXX ms
➜ Local: http://localhost:5173/
```

**Store URL:** http://localhost:5173

---

## Step 3: Start Frontend-Admin (Admin Panel)

```bash
cd frontend-admin
npm install  # if not done already
npm run dev
```

**Expected Output:**
```
VITE ready in XXX ms
➜ Local: http://localhost:5174/  (or another port)
```

**Admin URL:** Check the terminal output for the actual port

---

## Step 4: Test Customer Order Flow

### In Frontend-Store (http://localhost:5173):

1. **Browse Products:**
   - Navigate to different categories (Building Signs, Vehicle Graphics, etc.)
   - Click on any product to open detail modal

2. **Add to Cart:**
   - In product modal, select:
     - Material (e.g., "Vinyl", "Aluminum")
     - Size (e.g., "24x36 in", "Custom")
     - Quantity
   - Click "Add to Cart"
   - Verify cart badge in header updates with item count

3. **Review Cart:**
   - Click cart icon in header or navigate to /checkout
   - Verify your items appear with:
     - Product name, image
     - Material & size selections
     - Quantity (can adjust with +/- buttons)
     - Individual price and subtotal

4. **Complete Checkout:**
   - Fill out the form:
     - Company Name
     - Email
     - Phone
     - Shipping Address (street, city, state, zip)
     - Payment Method (select Card/Bank/PayPal/Other)
   - Click "Place Order"
   - Wait for success message: "Order placed successfully!"
   - Cart should clear automatically

---

## Step 5: Verify in Admin Panel

### In Frontend-Admin:

1. **Navigate to Orders:**
   - Go to Admin URL (from Step 3)
   - Click "Orders" in the left sidebar
   - Or navigate directly to `/orders`

2. **Check New Order:**
   - Look for your order in the table
   - Should appear with status "New"
   - Verify details match:
     - Customer name (company name from checkout)
     - Email
     - Number of items
     - Total amount
     - Date/time (just created)

3. **View Statistics:**
   - Check right sidebar:
     - "New Orders" count should increment
     - "Total Revenue" should update

4. **View Order Details:**
   - Click "View" button or Order ID link
   - Verify full order information displays

5. **Refresh Orders:**
   - Click the "Refresh" button in header
   - Confirms live data fetching from backend

---

## Troubleshooting

### Backend Issues

**MongoDB Connection Failed:**
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
- **Solution:** Start MongoDB service
  - Windows: `net start MongoDB`
  - Mac: `brew services start mongodb-community`
  - Linux: `sudo systemctl start mongod`

**Port 5000 Already in Use:**
```
Error: listen EADDRINUSE: address already in use :::5000
```
- **Solution:** Change port in `backend/server.js`:
  ```javascript
  const PORT = process.env.PORT || 5001;
  ```
- Update API clients in frontend-store and frontend-admin:
  ```typescript
  const API_BASE_URL = 'http://localhost:5001/api';
  ```

### Frontend-Store Issues

**Cart Not Working:**
- Open browser DevTools → Console
- Check for errors
- Verify `CartContext.tsx` is loaded
- Confirm `Root.tsx` has `<CartProvider>`

**Checkout Submit Fails:**
- Check Network tab in DevTools
- Look for POST to `/api/orders`
- Verify backend is running
- Check console for error messages

**CORS Errors:**
```
Access to fetch blocked by CORS policy
```
- **Solution:** Verify `backend/server.js` has CORS enabled:
  ```javascript
  app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true
  }));
  ```

### Frontend-Admin Issues

**Orders Not Loading:**
- Open DevTools → Network tab
- Check GET request to `/api/orders`
- If 404: Verify backend route exists
- If empty array: Database has no orders yet
- Click "Refresh" button to retry

**"Failed to load orders" Error:**
- Check backend is running
- Verify API_BASE_URL in `frontend-admin/src/app/api/client.ts`
- Check browser console for specific error

---

## Success Indicators

✅ **Backend Running:**
- Terminal shows "Server running on port 5000"
- "MongoDB Connected"

✅ **Frontend-Store Working:**
- Products load from database
- Cart badge shows item count
- Checkout form validates
- Order submission successful

✅ **Frontend-Admin Working:**
- Orders table loads data
- New order appears immediately
- Statistics update correctly
- Order details viewable

✅ **Full Integration:**
1. Order placed in store
2. Stored in MongoDB via backend
3. Visible in admin panel within seconds
4. All data matches (customer, items, total)

---

## API Endpoints Reference

**Backend (http://localhost:5000/api):**

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get single product |
| GET | `/categories` | Get all categories |
| POST | `/orders` | Create new order |
| GET | `/orders` | Get all orders (admin) |
| GET | `/orders/:id` | Get order by ID |

---

## Sample Test Order

Use this data for a quick test:

```
Company: Test Signage Co.
Email: test@example.com
Phone: (555) 123-4567
Street: 123 Main Street
City: Springfield
State: IL
Zip: 62701
Payment: Card

Products:
- LED Channel Letter Sign (Aluminum, 36x48 in, Qty: 5)
- Vehicle Vinyl Wrap (Vinyl, Custom, Qty: 2)
```

Expected Total: Calculate based on product prices × quantities

---

## Next Steps

After confirming the integration works:

1. **User Authentication:** Connect AuthContext in frontend-store to restrict checkout to logged-in users
2. **Order Status Updates:** Implement admin ability to change order status (New → Paid → Shipped)
3. **Email Notifications:** Send confirmation emails on order placement
4. **Payment Integration:** Connect real payment gateway (Stripe, PayPal)
5. **Inventory Management:** Track product stock levels

---

## Database Inspection

**View Orders in MongoDB:**

```bash
mongosh  # or mongo
use ecommerce_db
db.orders.find().pretty()
```

**Count Orders by Status:**
```javascript
db.orders.aggregate([
  { $group: { _id: "$status", count: { $sum: 1 } } }
])
```

---

**Questions or Issues?** Check the error logs in:
- Backend terminal
- Browser DevTools Console
- Network tab for failed requests
