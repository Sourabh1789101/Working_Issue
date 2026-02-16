# 🛒 Complete B2B E-Commerce System Guide
## Unified Frontend with Login, Cart, Checkout & Admin Dashboard

---

## 📋 System Overview

This is a **complete B2B signage e-commerce platform** with:
- ✅ **User Authentication** - Login system with role-based access (superadmin/employee)
- ✅ **Product Catalog** - Browse products by category from MongoDB
- ✅ **Shopping Cart** - Add items with material/size customization
- ✅ **Checkout System** - Complete order form with validation
- ✅ **Admin Dashboard** - Real-time order management (superadmin only)
- ✅ **Full Data Flow** - Frontend → Backend → MongoDB → Admin Panel

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│            Frontend-Store (Port 5173)                    │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Login Page (/login)                             │  │
│  │  → AuthContext (session management)              │  │
│  └──────────────────────────────────────────────────┘  │
│                        ↓                                 │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Store Pages (/, /category/:id)                  │  │
│  │  → Browse products, view by category             │  │
│  │  → ProductDetailModal (material/size selection)  │  │
│  └──────────────────────────────────────────────────┘  │
│                        ↓                                 │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Cart System (CartContext)                       │  │
│  │  → Add items, update quantity, remove items      │  │
│  │  → Cart badge in header shows item count         │  │
│  └──────────────────────────────────────────────────┘  │
│                        ↓                                 │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Checkout Page (/checkout)                       │  │
│  │  → Protected route (requires login)              │  │
│  │  → Order form with validation                    │  │
│  │  → Submit order to backend                       │  │
│  └──────────────────────────────────────────────────┘  │
│                        ↓                                 │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Admin Dashboard (/admin/orders)                 │  │
│  │  → Superadmin only                               │  │
│  │  → View all orders, statistics, filters          │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           ↕
┌─────────────────────────────────────────────────────────┐
│              Backend API (Port 5000)                     │
│  /api/auth/login     - User authentication              │
│  /api/products       - Get all products                 │
│  /api/categories     - Get all categories               │
│  /api/orders         - Create/list orders               │
└─────────────────────────────────────────────────────────┘
                           ↕
┌─────────────────────────────────────────────────────────┐
│                MongoDB Database                          │
│  - users collection (authentication)                    │
│  - products collection (catalog)                        │
│  - categories collection (organization)                 │
│  - orders collection (transactions)                     │
└─────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start Guide

### **Prerequisites**
- Node.js installed (v16+)
- MongoDB running locally or connection string
- Git Bash or PowerShell terminal

---

### **Step 1: Prepare Database**

#### Start MongoDB (if not running)
```powershell
# Windows (if MongoDB installed as service)
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

#### Seed Initial Data
```powershell
# Navigate to backend folder
cd backend

# Install dependencies (if not already done)
npm install

# Seed users (admin and customer accounts)
node scripts/seedUsers.js

# Seed categories and products
node scripts/seedCategoriesAndProducts.js
```

**Expected Output:**
```
✓ MongoDB Connected
✓ Created 2 users
✓ Created 8 categories
✓ Created 10+ products
✓ Seeding complete!
```

---

### **Step 2: Start Backend Server**

```powershell
# From backend folder
npm start

# OR if not in backend folder
cd backend
npm start
```

**Expected Output:**
```
Server running on port 5000
MongoDB Connected
```

**Verify Backend:**
- Open browser: http://localhost:5000/api/products
- Should see JSON array of products

---

### **Step 3: Start Frontend-Store**

```powershell
# Open new terminal
cd frontend-store

# Install dependencies (first time only)
npm install

# Start development server
npm run dev
```

**Expected Output:**
```
VITE v6.3.5  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

**Verify Frontend:**
- Open browser: http://localhost:5173
- Should redirect to login page

---

## 🧪 Complete Testing Flow

### **Test 1: Customer Login & Shopping**

#### 1.1 Login as Customer
1. **Open:** http://localhost:5173
2. **Auto-redirect to:** http://localhost:5173/login
3. **Enter credentials:**
   ```
   Login ID: customer1
   Password: customer123
   ```
4. **Click:** "Sign In"
5. **Success:** Redirected to homepage, user menu shows "customer1" in header

#### 1.2 Browse Products
1. **Homepage shows categories:** Building Signs, Vehicle Graphics, etc.
2. **Click category:** e.g., "Building Signs"
3. **See products:** LED Channel Letters, Monument Signs, etc.
4. **Click product card** to open detail modal

#### 1.3 Add to Cart
1. **In product modal:**
   - Select **Material:** (e.g., Aluminum)
   - Select **Size:** (e.g., 36x48 in)
   - Set **Quantity:** 5
2. **Click:** "Add to Cart"
3. **Verify:** Success message appears
4. **Check header:** Cart badge shows "5"

#### 1.4 Add Multiple Items
1. **Go back** to browse
2. **Navigate to:** "Vehicle Graphics" category
3. **Select:** Vehicle Vinyl Wrap
4. **Configure:** Vinyl, Custom size, Qty 2
5. **Add to cart**
6. **Check badge:** Now shows "7" (5+2)

#### 1.5 Review Cart & Checkout
1. **Click cart icon** in header
2. **Redirected to:** /checkout
3. **See cart summary:**
   - 2 different products
   - Materials and sizes listed
   - Quantities adjustable with +/- buttons
   - Individual prices and subtotals
   - Grand total at bottom

#### 1.6 Complete Order Form
Fill in the form:
```
Company Name: Test Signage Corp
Contact Person: John Smith
Email: john@testsignage.com
Phone: (555) 123-4567
Street Address: 123 Main Street
City: Springfield
State: IL
Zip Code: 62701
Payment Method: Net 30
```

#### 1.7 Submit Order
1. **Click:** "Place Order"
2. **Wait:** Button shows loading spinner
3. **Success screen appears:**
   - ✅ Green checkmark
   - Order ID displayed (e.g., #A3F8B2E1)
   - Confirmation message
4. **Cart badge:** Resets to 0
5. **SessionStorage:** Cart cleared

---

### **Test 2: Admin Dashboard Access**

#### 2.1 Logout Customer
1. **Click user avatar** in top-right
2. **Click:** "Logout"
3. **Redirected to:** /login

#### 2.2 Login as Admin
1. **Enter credentials:**
   ```
   Login ID: admin
   Password: admin123
   ```
2. **Click:** "Sign In"
3. **Success:** Redirected to homepage
4. **User menu shows:** "admin" with "superadmin" role

#### 2.3 Access Admin Dashboard
1. **Click user avatar** dropdown
2. **See option:** "Admin Dashboard" (only visible to superadmin)
3. **Click:** "Admin Dashboard"
4. **Navigate to:** /admin/orders

#### 2.4 View Orders
**Statistics Cards (top):**
- **Total Orders:** Shows count of all orders
- **New Orders:** Shows "New" status count (should be 1)
- **Paid Orders:** Shows "Paid" status count
- **Total Revenue:** Sum of all order totals

**Orders Table:**
| Order ID | Customer | Items | Total | Date | Status | Payment |
|----------|----------|-------|-------|------|--------|---------|
| #A3F8B2E1 | Test Signage Corp | 2 items (7 units) | $X,XXX.XX | Feb 16, 2026 | New | Net 30 |

#### 2.5 Filter Orders
1. **Click filter buttons:** All, New, Paid, Shipped
2. **Table updates** to show only matching orders
3. **Counts update** in filter button labels

#### 2.6 Refresh Data
1. **Click:** "Refresh" button
2. **Spinner appears** briefly
3. **Table reloads** latest data from database

#### 2.7 View Order Details
**Scroll to "Recent Order Details" section:**
- Shows expanded view of last 3 orders
- Each order shows:
  - Customer name and email
  - Status badge
  - Full item list with SKUs
  - Quantities × Prices
  - Subtotals
  - Shipping city
  - Grand total

---

### **Test 3: Authentication & Authorization**

#### 3.1 Protected Routes
1. **Logout completely**
2. **Try to access:** http://localhost:5173/checkout
3. **Redirected to:** /login
4. **After login:** Redirected back to homepage (not checkout directly)

#### 3.2 Role-Based Access
1. **Login as customer1** (employee role)
2. **User menu:** No "Admin Dashboard" option visible
3. **Try direct URL:** http://localhost:5173/admin/orders
4. **Redirected to:** Homepage (access denied)
5. **Logout, login as admin** (superadmin role)
6. **Now can access:** /admin/orders successfully

---

### **Test 4: Cart Persistence**

#### 4.1 Cart Survives Refresh
1. **Login as customer**
2. **Add 3 products to cart**
3. **Cart badge shows:** 3
4. **Refresh browser** (F5)
5. **Cart badge still shows:** 3
6. **Go to checkout:** Items still there

#### 4.2 Cart Clears After Order
1. **Add items to cart**
2. **Complete checkout**
3. **Order placed successfully**
4. **Cart badge resets to:** 0
5. **SessionStorage:** Cart data removed

#### 4.3 Cart Survives Navigation
1. **Add items to cart**
2. **Navigate between pages:** Home → Category → Product
3. **Cart badge:** Maintains count throughout
4. **Click cart icon:** All items still present

---

## 🔌 API Endpoints Reference

### Authentication APIs
| Method | Endpoint | Purpose | Body/Params | Response |
|--------|----------|---------|-------------|----------|
| POST | `/api/auth/login` | User login | `{ loginId, password }` | `{ user, token }` |

**Example:**
```json
// Request
POST http://localhost:5000/api/auth/login
{
  "loginId": "admin",
  "password": "admin123"
}

// Response
{
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "loginId": "admin",
    "role": "superadmin",
    "companyName": "Admin Corp"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Product APIs
| Method | Endpoint | Purpose | Body/Params | Response |
|--------|----------|---------|-------------|----------|
| GET | `/api/products` | Get all products | - | `{ data: Product[], count }` |
| GET | `/api/products/:id` | Get single product | productId | `Product` |
| GET | `/api/products/category/:id` | Get products by category | categoryId | `{ data: Product[], count }` |

**Product Schema:**
```typescript
{
  _id: string;
  name: string;
  sku?: string;
  code?: string;
  category: string;
  price: number;
  priceMin?: number;
  priceMax?: number;
  imageUrl?: string;
  description?: string;
  materials?: string[];
  sizes?: { name: string; dimensions: string }[];
}
```

---

### Category APIs
| Method | Endpoint | Purpose | Body/Params | Response |
|--------|----------|---------|-------------|----------|
| GET | `/api/categories` | Get all categories | - | `{ data: Category[], count }` |

**Category Schema:**
```typescript
{
  _id: string;
  name: string;
  slug: string;
  imageUrl?: string;
  order?: number;
  icon?: string;
  color?: string;
}
```

---

### Order APIs
| Method | Endpoint | Purpose | Body/Params | Response |
|--------|----------|---------|-------------|----------|
| POST | `/api/orders` | Create new order | OrderRequest | `Order` |
| GET | `/api/orders` | Get all orders (admin) | - | `{ data: Order[], count }` |
| GET | `/api/orders/:id` | Get order by ID | orderId | `Order` |

**OrderRequest Schema:**
```typescript
{
  customer: string;           // Company name
  email: string;
  items: [
    {
      productId: string;
      name: string;
      sku: string;
      qty: number;
      price: number;
    }
  ];
  total: number;
  shippingAddress?: {
    company?: string;
    contactPerson?: string;
    address?: string;
    city?: string;
    zipCode?: string;
  };
  paymentMethod?: string;     // "Card", "Net 30", "Bank Transfer", etc.
}
```

**Order Response Schema:**
```typescript
{
  _id: string;
  customer: string;
  email: string;
  items: OrderItem[];
  total: number;
  status: "New" | "Paid" | "Shipped" | "Refunded";
  createdAt: string;
  shippingAddress?: ShippingAddress;
  paymentMethod?: string;
}
```

---

## 📁 Project File Structure

### **Overview**

```
my-fullstack-project/
├── 📂 backend/              # Node.js + Express API Server (Port 5000)
├── 📂 frontend-store/       # React + Vite Customer & Admin UI (Port 5173) ⭐ PRIMARY
├── 📂 frontend-admin/       # Separate Admin Interface (Optional - Not Used)
├── 📂 frontend/             # Simple Frontend (Initial Version - Not Used)
└── 📄 Documentation Files
```

**⭐ Active Applications:**
- **backend/** - REST API server connecting to MongoDB
- **frontend-store/** - Unified customer store + admin dashboard

---

### **Backend Structure** (`backend/`)

```
backend/
├── 📂 config/
│   └── db.js                         # 🔌 MongoDB connection configuration
│                                     # Connects to: mongodb://localhost:27017/ecommerce_db
│
├── 📂 controllers/                   # 🎮 Business Logic Layer
│   ├── authController.js             # → User authentication (login, token generation)
│   ├── categoryController.js         # → CRUD operations for categories
│   ├── orderController.js            # → Create/list/update orders
│   └── productController.js          # → CRUD operations for products
│
├── 📂 middleware/
│   └── authMiddleware.js             # 🔐 JWT token verification middleware
│                                     # Protects routes requiring authentication
│
├── 📂 models/                        # 📊 MongoDB Schemas (Mongoose)
│   ├── User.js                       # → User schema: loginId, password (hashed), role, companyName
│   ├── Category.js                   # → Category schema: name, slug, imageUrl, order, icon
│   ├── Product.js                    # → Product schema: name, SKU, price, category, materials, sizes
│   └── Order.js                      # → Order schema: customer, email, items[], total, status
│
├── 📂 routes/                        # 🛣️ API Route Definitions
│   ├── authRoutes.js                 # → POST /api/auth/login
│   ├── categoryRoutes.js             # → GET /api/categories
│   ├── orderRoutes.js                # → POST /api/orders, GET /api/orders, GET /api/orders/:id
│   └── productRoutes.js              # → GET /api/products, GET /api/products/category/:id
│
├── 📂 scripts/                       # 🌱 Database Seeding Scripts
│   ├── seedUsers.js                  # → Creates demo users (admin, customer1)
│   └── seedCategoriesAndProducts.js  # → Creates demo categories & products
│
├── 📄 .env                           # 🔑 Environment Variables
│   │                                 # Contains: MONGODB_URI, JWT_SECRET, PORT
│   │
├── 📄 server.js                      # 🚀 Main Express Application Entry Point
│   │                                 # - Initializes Express app
│   │                                 # - Connects to MongoDB
│   │                                 # - Registers routes
│   │                                 # - Starts server on port 5000
│   │
├── 📄 package.json                   # 📦 Backend Dependencies
│   │                                 # Key: express, mongoose, bcryptjs, jsonwebtoken, cors
│   │
├── 📄 README.md                      # 📖 Backend documentation
└── 📄 RUN.md                         # 🏃 Quick start guide
```

**Key Backend Files Explained:**

| File | Purpose | Used By |
|------|---------|---------|
| `server.js` | Main entry point, starts Express server | `npm start` |
| `config/db.js` | MongoDB connection logic | `server.js` |
| `authController.js` | Handles login, password verification, JWT generation | Auth routes |
| `orderController.js` | Creates orders, fetches all orders | Frontend checkout & admin |
| `productController.js` | Returns products for store display | Frontend store pages |
| `authMiddleware.js` | Verifies JWT tokens in requests | Protected routes |
| `seedUsers.js` | Creates admin & customer accounts | Setup/testing |
| `seedCategoriesAndProducts.js` | Populates product catalog | Setup/testing |

---

### **Frontend-Store Structure** (`frontend-store/`) ⭐

**This is the primary application that includes everything:**
- Customer store interface
- Shopping cart
- Checkout system
- Admin dashboard

```
frontend-store/
├── 📂 src/
│   ├── 📂 app/                       # Application Core
│   │   │
│   │   ├── 📂 api/                   # 🌐 Backend Communication
│   │   │   └── client.ts             # → API wrapper with typed functions
│   │   │                             # Functions: getProducts(), createOrder(), 
│   │   │                             # getCategories(), login()
│   │   │                             # Auto-injects JWT token from sessionStorage
│   │   │
│   │   ├── 📂 components/            # 🧩 React Components
│   │   │   │
│   │   │   ├── 🔐 Authentication
│   │   │   │   ├── Login.tsx         # Login page with demo credentials
│   │   │   │   └── ProtectedRoute.tsx # Route guard (redirects if not logged in)
│   │   │   │
│   │   │   ├── 🏠 Store Pages (Customer-Facing)
│   │   │   │   ├── DashboardHome.tsx      # Homepage with categories
│   │   │   │   ├── DashboardLayout.tsx    # Layout wrapper with sidebar
│   │   │   │   ├── CategoryView.tsx       # Products by category
│   │   │   │   ├── CategorySidebar.tsx    # Category navigation
│   │   │   │   ├── ProductDetailModal.tsx # Product customization modal
│   │   │   │   ├── FeaturedProducts.tsx   # Featured products section
│   │   │   │   ├── Hero.tsx               # Homepage hero section
│   │   │   │   ├── Features.tsx           # Features showcase
│   │   │   │   ├── CTA.tsx                # Call-to-action sections
│   │   │   │   └── Footer.tsx             # Site footer
│   │   │   │
│   │   │   ├── 🛒 Shopping Cart & Checkout
│   │   │   │   ├── PortalHeader.tsx       # Main header with cart badge & user menu
│   │   │   │   ├── Checkout.tsx           # Complete checkout page
│   │   │   │   │                          # - Shows cart items
│   │   │   │   │                          # - Order form with validation
│   │   │   │   │                          # - Submits order to backend
│   │   │   │   │                          # - Success/error handling
│   │   │   │   └── OrderTracking.tsx      # Order tracking page
│   │   │   │
│   │   │   ├── 👨‍💼 Admin Dashboard (Superadmin Only)
│   │   │   │   ├── AdminOrders.tsx        # Complete admin orders dashboard
│   │   │   │   │                          # - Orders table with filters
│   │   │   │   │                          # - Statistics cards
│   │   │   │   │                          # - Real-time data fetching
│   │   │   │   │                          # - Refresh functionality
│   │   │   │   └── AdminPanel.tsx         # Admin panel hub
│   │   │   │
│   │   │   ├── 🎨 UI Components (Reusable)
│   │   │   │   └── ui/                    # Shadcn/ui components
│   │   │   │       ├── button.tsx         # Button variants
│   │   │   │       ├── card.tsx           # Card layouts
│   │   │   │       ├── input.tsx          # Form inputs
│   │   │   │       ├── badge.tsx          # Status badges
│   │   │   │       ├── dialog.tsx         # Modal dialogs
│   │   │   │       └── ... (40+ UI components)
│   │   │   │
│   │   │   └── 📸 Figma Components
│   │   │       └── figma/
│   │   │           └── ImageWithFallback.tsx  # Image with loading states
│   │   │
│   │   ├── 📂 context/                   # ⚡ React Context (Global State)
│   │   │   │
│   │   │   ├── AuthContext.tsx           # 🔐 Authentication State
│   │   │   │                             # Manages: login, logout, user, isAuthenticated, isAdmin
│   │   │   │                             # Storage: sessionStorage (b2b_user, b2b_token)
│   │   │   │                             # Usage: const { user, login, logout, isAdmin } = useAuth();
│   │   │   │
│   │   │   ├── CartContext.tsx           # 🛒 Shopping Cart State
│   │   │   │                             # Manages: items[], addToCart, removeFromCart, 
│   │   │   │            updateQuantity, clearCart, totalItems, totalPrice
│   │   │   │                             # Storage: sessionStorage (b2b_cart)
│   │   │   │                             # Persists: across page refresh, lost on logout/order
│   │   │   │                             # Usage: const { items, addToCart, totalPrice } = useCart();
│   │   │   │
│   │   │   └── CategoriesContext.tsx     # 📂 Categories State
│   │   │                                 # Fetches and caches categories from API
│   │   │                                 # Usage: const { categories } = useCategories();
│   │   │
│   │   ├── 📂 data/
│   │   │   └── products.ts               # Static product data (fallback)
│   │   │
│   │   ├── 📂 hooks/                     # 🪝 Custom React Hooks
│   │   │   ├── useCategories.ts          # Hook to fetch categories
│   │   │   └── useProducts.ts            # Hook to fetch products
│   │   │
│   │   ├── 📂 lib/
│   │   │   └── icons.tsx                 # Icon definitions
│   │   │
│   │   ├── 📄 App.tsx                    # 🎯 Main App Component
│   │   │                                 # Returns: <RouterProvider router={router} />
│   │   │
│   │   ├── 📄 Root.tsx                   # 🌳 Root Layout Component
│   │   │                                 # Wraps app with providers:
│   │   │                                 # <AuthProvider>
│   │   │                                 #   <CartProvider>
│   │   │                                 #     <CategoriesProvider>
│   │   │                                 #       <PortalHeader />
│   │   │                                 #       <Outlet />
│   │   │
│   │   └── 📄 routes.ts                  # 🗺️ Route Definitions
│   │                                     # /login          → Login page (public)
│   │                                     # /               → DashboardHome (public)
│   │                                     # /category/:id   → CategoryView (public)
│   │                                     # /checkout       → Checkout (auth required)
│   │                                     # /admin/orders   → AdminOrders (superadmin only)
│   │
│   ├── 📂 styles/                        # 🎨 Global Styles
│   │   ├── index.css                     # Main stylesheet
│   │   ├── tailwind.css                  # Tailwind directives
│   │   ├── theme.css                     # CSS variables for theming
│   │   └── fonts.css                     # Font imports
│   │
│   ├── 📄 main.tsx                       # 🚀 Application Entry Point
│   │                                     # ReactDOM.createRoot(...).render(<App />)
│   │
│   └── 📄 vite-env.d.ts                  # 🔧 TypeScript Environment Types
│                                         # Defines: ImportMetaEnv with VITE_API_URL
│
├── 📄 index.html                         # 🌐 HTML Entry Point
├── 📄 vite.config.ts                     # ⚙️ Vite Configuration
├── 📄 postcss.config.mjs                 # 🎨 PostCSS Config (Tailwind)
├── 📄 package.json                       # 📦 Frontend Dependencies
│                                         # Key: react, react-router, lucide-react, tailwindcss
├── 📄 README.md                          # 📖 Frontend documentation
└── 📄 ATTRIBUTIONS.md                    # 📜 Third-party attributions
```

---

### **Component Relationships & Data Flow**

```
┌─────────────────────────────────────────────────────────┐
│                      App.tsx                             │
│                          ↓                               │
│                   RouterProvider                         │
└─────────────────────────────────────────────────────────┘
                           ↓
┌─────────────────────────────────────────────────────────┐
│                      Root.tsx                            │
│  ┌───────────────────────────────────────────────────┐  │
│  │           AuthProvider (AuthContext)              │  │
│  │  ┌─────────────────────────────────────────────┐  │  │
│  │  │       CartProvider (CartContext)            │  │  │
│  │  │  ┌───────────────────────────────────────┐  │  │  │
│  │  │  │  CategoriesProvider                   │  │  │  │
│  │  │  │  ┌─────────────────────────────────┐  │  │  │  │
│  │  │  │  │      PortalHeader               │  │  │  │  │
│  │  │  │  │  - User menu (login/logout)    │  │  │  │  │
│  │  │  │  │  - Cart badge (item count)     │  │  │  │  │
│  │  │  │  │  - Admin dashboard link        │  │  │  │  │
│  │  │  │  └─────────────────────────────────┘  │  │  │  │
│  │  │  │  ┌─────────────────────────────────┐  │  │  │  │
│  │  │  │  │          <Outlet />             │  │  │  │  │
│  │  │  │  │  (Child routes render here)     │  │  │  │  │
│  │  │  │  └─────────────────────────────────┘  │  │  │  │
│  │  │  └───────────────────────────────────────┘  │  │  │
│  │  └─────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                           ↓
      ┌────────────────────┴────────────────────┐
      ↓                                          ↓
┌────────────┐                          ┌────────────────┐
│   Public   │                          │  Protected     │
│   Routes   │                          │    Routes      │
├────────────┤                          ├────────────────┤
│ /login     │                          │ /checkout      │
│ /          │                          │ /admin/orders  │
│ /category  │                          │    (admin)     │
└────────────┘                          └────────────────┘
```

---

### **Context Providers Hierarchy**

**File: `Root.tsx`**

```typescript
<AuthProvider>           // 🔐 Manages user authentication
  <CartProvider>         // 🛒 Manages shopping cart
    <CategoriesProvider> // 📂 Manages categories data
      <div>
        <PortalHeader />  // Uses: useAuth(), useCart()
        <Outlet />        // Child routes render here
      </div>
    </CategoriesProvider>
  </CartProvider>
</AuthProvider>
```

**Provider Access:**
- Components can access contexts using hooks:
  - `useAuth()` - anywhere inside AuthProvider
  - `useCart()` - anywhere inside CartProvider
  - `useCategories()` - anywhere inside CategoriesProvider

---

### **Route Protection Flow**

```
User navigates to /checkout
         ↓
   ProtectedRoute checks
         ↓
   ┌─────┴─────┐
   ↓           ↓
[Authenticated]  [Not Authenticated]
   ↓                    ↓
Show Checkout     Redirect to /login
```

```
User navigates to /admin/orders
         ↓
   ProtectedRoute checks
         ↓
   ┌─────┴─────┐
   ↓           ↓
[Superadmin]    [Not superadmin]
   ↓                  ↓
Show Admin      Redirect to /
  Dashboard
```

---

### **API Communication Flow**

```
Component
   ↓ calls
api/client.ts function (e.g., getProducts())
   ↓ makes HTTP request with JWT token
Backend API (http://localhost:5000/api/products)
   ↓ processes request
MongoDB Database
   ↓ returns data
Backend Response
   ↓ returns to
api/client.ts
   ↓ returns typed data
Component updates UI
```

**Example:**
```typescript
// In CategoryView.tsx
const { data, error } = await getProducts();
// → Calls: GET http://localhost:5000/api/products
// → Headers: { Authorization: Bearer <token> }
// → Returns: { data: Product[], count: number }
```

---

### **Storage Strategy**

| Data Type | Storage Location | Persistence | Cleared When |
|-----------|------------------|-------------|--------------|
| User authentication | sessionStorage (`b2b_user`) | Until browser closed | Logout |
| JWT token | sessionStorage (`b2b_token`) | Until browser closed | Logout |
| Shopping cart | sessionStorage (`b2b_cart`) | Until browser closed | Order placed or logout |
| Product data | In-memory (fetched on load) | Page refresh | Page refresh |
| Categories | In-memory (context) | Page refresh | Page refresh |
| Orders (admin) | Fetched on demand | Not stored | Each page load |

---

### **Key Files Deep Dive**

#### **1. AuthContext.tsx** 🔐

**Location:** `frontend-store/src/app/context/AuthContext.tsx`

**State Management:**
```typescript
interface User {
  _id: string;
  loginId: string;
  role: 'superadmin' | 'employee';
  companyName?: string;
}
```

**Functions:**
- `login(loginId, password)` - Authenticates user, stores session
- `logout()` - Clears session, redirects to login
- `isAuthenticated` - Boolean check if user logged in
- `isAdmin` - Boolean check if user is superadmin

**Used By:**
- Login.tsx (authentication)
- PortalHeader.tsx (user menu, logout button)
- Checkout.tsx (pre-fill form, require auth)
- AdminOrders.tsx (admin access check)
- ProtectedRoute.tsx (route guarding)

---

#### **2. CartContext.tsx** 🛒

**Location:** `frontend-store/src/app/context/CartContext.tsx`

**State Management:**
```typescript
interface CartItem {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  material?: string;
  size?: string;
  sku?: string;
  imageUrl?: string;
}
```

**Functions:**
- `addToCart(item)` - Adds or updates item in cart
- `removeFromCart(id)` - Removes item from cart
- `updateQuantity(id, qty)` - Updates item quantity
- `clearCart()` - Empties entire cart
- `totalItems` - Computed: sum of all quantities
- `totalPrice` - Computed: sum of (price × quantity)

**Used By:**
- ProductDetailModal.tsx (add to cart)
- PortalHeader.tsx (display cart badge)
- Checkout.tsx (display cart, submit order)

---

#### **3. client.ts** 🌐

**Location:** `frontend-store/src/app/api/client.ts`

**Core Functions:**
```typescript
// Authentication
login(loginId, password) → { user, token }

// Products
getProducts() → { data: Product[], count }
getProductsByCategory(categoryId) → { data: Product[], count }

// Categories
getCategories() → { data: Category[], count }

// Orders
createOrder(orderData) → Order
getOrders() → { data: Order[], count }  // Admin only
```

**Features:**
- Automatic JWT token injection from sessionStorage
- Error handling with typed responses
- Base URL configuration via environment variable

---

#### **4. routes.ts** 🗺️

**Location:** `frontend-store/src/app/routes.ts`

**Route Definitions:**
```typescript
/login                    → Login.tsx (public)
/                         → DashboardLayout → DashboardHome
/category/:categoryId     → DashboardLayout → CategoryView
/configurator             → ProductConfigurator
/checkout                 → Checkout (protected)
/tracking                 → OrderTracking
/admin                    → AdminPanel
/admin/orders             → AdminOrders (superadmin only)
```

---

### **Unused/Legacy Folders**

```
frontend-admin/          # ❌ Standalone admin interface (replaced by AdminOrders in frontend-store)
frontend/                # ❌ Simple initial version (replaced by frontend-store)
```

**Why Not Used:**
- Initial development had separate frontends
- Now unified into single `frontend-store` application
- `frontend-store` includes both customer store and admin dashboard
- Simplifies deployment and maintenance

---

### **Documentation Files**

```
my-fullstack-project/
├── 📄 E-COMMERCE-FLOW-GUIDE.md          # Complete system guide (this file)
├── 📄 UNIFIED_FRONTEND_TEST_GUIDE.md    # Step-by-step testing instructions
├── 📄 INTEGRATION_TEST_GUIDE.md         # Integration testing guide
└── 📄 plans/
    └── authentication-issues-plan.md     # Authentication planning document
```

---

### **Environment Configuration**

#### **Backend (.env)**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce_db
JWT_SECRET=your_secret_key_here
```

#### **Frontend-Store (optional .env)**
```env
VITE_API_URL=http://localhost:5000
```

If not set, defaults to `http://localhost:5000` in code.

---

## 🔧 Quick Reference: Key Files & Code Examples

> **💡 Tip:** For detailed file structure and relationships, see the [📁 Project File Structure](#-project-file-structure) section above.

This section provides quick code examples for the most commonly used files.

---

### **1. AuthContext.tsx** - Authentication Management
**Location:** `frontend-store/src/app/context/AuthContext.tsx`

**Quick Usage:**
```typescript
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { user, login, logout, isAuthenticated, isAdmin } = useAuth();

  // Login example
  const handleLogin = async () => {
    const result = await login('admin', 'admin123');
    if (result.success) {
      navigate('/');
    } else {
      setError(result.error);
    }
  };

  // Conditional rendering
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (isAdmin) {
    return <AdminDashboard />;
  }

  return <CustomerView />;
}
```

**Available Properties:**
| Property | Type | Description |
|----------|------|-------------|
| `user` | `User \| null` | Current user object or null if not logged in |
| `login()` | `(loginId, password) => Promise<{success, error}>` | Authenticates user |
| `logout()` | `() => void` | Logs out user, clears session |
| `isAuthenticated` | `boolean` | `true` if user is logged in |
| `isAdmin` | `boolean` | `true` if user role is 'superadmin' |

---

### **2. CartContext.tsx** - Shopping Cart Management
**Location:** `frontend-store/src/app/context/CartContext.tsx`

**Quick Usage:**
```typescript
import { useCart } from '../context/CartContext';

function ProductCard({ product }) {
  const { addToCart, items, totalItems, totalPrice } = useCart();

  const handleAddToCart = () => {
    addToCart({
      _id: product._id,
      name: product.name,
      price: product.price,
      quantity: 5,
      material: 'Aluminum',
      size: '36x48 in',
      sku: product.sku,
      imageUrl: product.imageUrl
    });
  };

  return (
    <div>
      <h3>{product.name}</h3>
      <button onClick={handleAddToCart}>Add to Cart</button>
      <span>Cart: {totalItems} items (${totalPrice.toFixed(2)})</span>
    </div>
  );
}
```

**Available Properties:**
| Property | Type | Description |
|----------|------|-------------|
| `items` | `CartItem[]` | Array of items in cart |
| `totalItems` | `number` | Total quantity of all items |
| `totalPrice` | `number` | Sum of (price × quantity) for all items |
| `addToCart()` | `(item: CartItem) => void` | Add or update item in cart |
| `removeFromCart()` | `(id: string) => void` | Remove item from cart |
| `updateQuantity()` | `(id: string, qty: number) => void` | Update item quantity |
| `clearCart()` | `() => void` | Empty entire cart |

---

### **3. API Client** - Backend Communication
**Location:** `frontend-store/src/app/api/client.ts`

**Quick Usage:**
```typescript
import { getProducts, createOrder, getOrders } from '../api/client';

// Fetch products
async function loadProducts() {
  const { data, error } = await getProducts();
  if (error) {
    console.error('Failed to load products:', error);
    return;
  }
  setProducts(data.data); // data.data contains Product[]
}

// Create order
async function submitOrder() {
  const { data, error } = await createOrder({
    customer: formData.company,
    email: formData.email,
    items: cartItems.map(item => ({
      productId: item._id,
      name: item.name,
      sku: item.sku || '',
      qty: item.quantity,
      price: item.price
    })),
    total: cartTotal,
    paymentMethod: 'Net 30'
  });

  if (error) {
    setError(error);
  } else {
    setOrderId(data._id);
    setSuccess(true);
  }
}

// Fetch orders (admin only)
async function loadOrders() {
  const { data, error } = await getOrders();
  if (data) {
    setOrders(data.data);
  }
}
```

**Available Functions:**
| Function | Returns | Description |
|----------|---------|-------------|
| `getProducts()` | `{ data?: { data: Product[], count }, error? }` | Get all products |
| `getProductsByCategory(id)` | `{ data?: { data: Product[], count }, error? }` | Get products by category |
| `getCategories()` | `{ data?: { data: Category[], count }, error? }` | Get all categories |
| `createOrder(orderData)` | `{ data?: Order, error? }` | Create new order |
| `getOrders()` | `{ data?: { data: Order[], count }, error? }` | Get all orders (admin) |

---

### **4. Route Protection** - ProtectedRoute Component
**Location:** `frontend-store/src/app/components/ProtectedRoute.tsx`

**Quick Usage in routes.ts:**
```typescript
import { ProtectedRoute } from './components/ProtectedRoute';
import { Checkout } from './components/Checkout';
import { AdminOrders } from './components/AdminOrders';

export const storeRoutes = [
  // Public routes
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/',
    Component: DashboardHome,
  },
  
  // Protected route (requires authentication)
  {
    path: '/checkout',
    element: <ProtectedRoute><Checkout /></ProtectedRoute>,
  },
  
  // Admin-only route (requires superadmin role)
  {
    path: '/admin/orders',
    element: <ProtectedRoute requireAdmin><AdminOrders /></ProtectedRoute>,
  },
];
```

**Component Props:**
```typescript
interface ProtectedRouteProps {
  children: React.ReactNode;  // Component to render if authorized
  requireAdmin?: boolean;      // If true, requires superadmin role
}
```

**Behavior:**
| User State | Route Type | Result |
|------------|------------|--------|
| Not logged in | Protected | → Redirect to `/login` |
| Logged in (employee) | Protected | → Render children |
| Logged in (employee) | Admin-only | → Redirect to `/` |
| Logged in (superadmin) | Admin-only | → Render children |

---

### **5. Server Configuration** - Backend Entry Point
**Location:** `backend/server.js`

**Key Configuration:**
```javascript
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// CORS Configuration
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));

// Body Parser
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

**Important Settings:**
- **CORS origins:** Add your frontend URLs to allow API access
- **Port:** Default 5000, configurable via `.env`
- **MongoDB:** Connection string in `.env` file

---

### **6. Environment Variables**

#### **Backend `.env`**
```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/ecommerce_db

# Authentication
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production

# Optional: Frontend URL for CORS
FRONTEND_URL=http://localhost:5173
```

#### **Frontend `.env` (optional)**
```env
# API Base URL (defaults to http://localhost:5000 if not set)
VITE_API_URL=http://localhost:5000
```

---

### **7. TypeScript Types Reference**

**Common Types:**
```typescript
// User
interface User {
  _id: string;
  loginId: string;
  role: 'superadmin' | 'employee';
  companyName?: string;
}

// Product
interface Product {
  _id: string;
  name: string;
  sku?: string;
  code?: string;
  category: string;
  price: number;
  priceMin?: number;
  priceMax?: number;
  imageUrl?: string;
  description?: string;
  materials?: string[];
  sizes?: { name: string; dimensions: string }[];
}

// Cart Item
interface CartItem {
  _id: string;
  name: string;
  price: number;
  quantity: number;
  material?: string;
  size?: string;
  sku?: string;
  imageUrl?: string;
}

// Order
interface Order {
  _id: string;
  customer: string;
  email: string;
  items: OrderItem[];
  total: number;
  status: 'New' | 'Paid' | 'Shipped' | 'Refunded';
  createdAt: string;
  shippingAddress?: ShippingAddress;
  paymentMethod?: string;
}

// Order Item
interface OrderItem {
  productId: string;
  name: string;
  sku: string;
  qty: number;
  price: number;
}

// Category
interface Category {
  _id: string;
  name: string;
  slug: string;
  imageUrl?: string;
  order?: number;
  icon?: string;
  color?: string;
}
```

---

## 🐛 Troubleshooting Guide

### **Problem: "Backend not running" or "Connection refused"**

**Symptoms:**
- Products not loading
- Login fails with network error
- Console shows: `ERR_CONNECTION_REFUSED`

**Solutions:**
1. Check backend is running:
   ```powershell
   cd backend
   npm start
   ```
2. Verify port 5000 is not in use:
   ```powershell
   netstat -ano | findstr :5000
   ```
3. Check backend logs for errors
4. Test API directly: http://localhost:5000/api/products

---

### **Problem: "MongoDB connection failed"**

**Symptoms:**
- Backend starts but shows connection error
- Error: `MongooseServerSelectionError`

**Solutions:**
1. Start MongoDB service:
   ```powershell
   net start MongoDB  # Windows
   ```
2. Check `.env` file in backend:
   ```
   MONGODB_URI=mongodb://localhost:27017/ecommerce_db
   ```
3. Verify MongoDB is running:
   ```powershell
   mongosh
   show dbs
   ```
4. Check firewall settings

---

### **Problem: "No users exist / Can't login"**

**Symptoms:**
- Login shows "Invalid credentials"
- Fresh database with no users

**Solutions:**
1. Run user seed script:
   ```powershell
   cd backend
   node scripts/seedUsers.js
   ```
2. Verify users created:
   ```powershell
   mongosh
   use ecommerce_db
   db.users.find({}, {loginId:1, role:1})
   ```
3. Expected output:
   ```json
   { "_id": ..., "loginId": "admin", "role": "superadmin" }
   { "_id": ..., "loginId": "customer1", "role": "employee" }
   ```

---

### **Problem: "No products showing"**

**Symptoms:**
- Homepage is empty
- Categories load but no products inside

**Solutions:**
1. Run product seed script:
   ```powershell
   cd backend
   node scripts/seedCategoriesAndProducts.js
   ```
2. Verify products in database:
   ```powershell
   mongosh
   use ecommerce_db
   db.products.countDocuments()
   db.categories.countDocuments()
   ```
3. Check API response:
   - Open: http://localhost:5000/api/products
   - Should return JSON array

---

### **Problem: "Cart not persisting"**

**Symptoms:**
- Cart clears on page refresh
- Cart badge resets to 0

**Solutions:**
1. Check browser console for errors (F12)
2. Verify sessionStorage is enabled:
   ```javascript
   // In browser console:
   sessionStorage.setItem('test', 'value');
   console.log(sessionStorage.getItem('test'));
   ```
3. Check private/incognito mode (may block storage)
4. Clear sessionStorage and try again:
   ```javascript
   sessionStorage.clear();
   location.reload();
   ```

---

### **Problem: "Orders not appearing in admin"**

**Symptoms:**
- Order placed successfully
- Admin dashboard shows 0 orders

**Solutions:**
1. Click "Refresh" button in admin dashboard
2. Check "All" filter is selected (not "Paid" or "Shipped")
3. Verify order in database:
   ```powershell
   mongosh
   use ecommerce_db
   db.orders.find().pretty()
   ```
4. Check network tab (F12) for GET /api/orders errors
5. Verify admin is logged in with superadmin role

---

### **Problem: "CORS error"**

**Symptoms:**
- Console: `Access to fetch blocked by CORS policy`
- API calls fail from frontend

**Solutions:**
1. Check backend CORS configuration in `server.js`:
   ```javascript
   const cors = require('cors');
   app.use(cors({
     origin: ['http://localhost:5173', 'http://localhost:5174'],
     credentials: true
   }));
   ```
2. Restart backend after changes
3. Clear browser cache
4. Try different browser

---

### **Problem: "Employee can access admin routes"**

**Symptoms:**
- Employee role can see /admin/orders

**Solutions:**
1. Verify ProtectedRoute is used in routes.ts:
   ```typescript
   {
     path: '/admin/orders',
     element: <ProtectedRoute requireAdmin><AdminOrders /></ProtectedRoute>
   }
   ```
2. Check user role in sessionStorage:
   ```javascript
   JSON.parse(sessionStorage.getItem('b2b_user'))
   ```
3. Re-login to refresh session
4. Check AuthContext isAdmin logic

---

### **Problem: "TypeScript errors in frontend"**

**Symptoms:**
- Red underlines in VSCode
- Build fails with type errors

**Solutions:**
1. Ensure `vite-env.d.ts` exists with:
   ```typescript
   interface ImportMetaEnv {
     readonly VITE_API_URL?: string;
   }
   interface ImportMeta {
     readonly env: ImportMetaEnv;
   }
   ```
2. Restart TypeScript server: Ctrl+Shift+P → "Restart TS Server"
3. Reinstall dependencies:
   ```powershell
   rm -rf node_modules package-lock.json
   npm install
   ```

---

## ✅ Testing Checklist

### **Backend Setup**
- [ ] MongoDB is running
- [ ] Backend server starts without errors
- [ ] Port 5000 is accessible
- [ ] Environment variables configured (.env file)
- [ ] Users seeded (admin, customer1)
- [ ] Categories and products seeded
- [ ] API endpoints respond:
  - [ ] GET /api/products returns products
  - [ ] GET /api/categories returns categories
  - [ ] POST /api/auth/login accepts credentials

### **Authentication**
- [ ] Login page loads at /login
- [ ] Can login with admin credentials
- [ ] Can login with customer credentials
- [ ] Invalid credentials show error message
- [ ] Successful login redirects to homepage
- [ ] User menu shows username and role
- [ ] Logout works and redirects to login
- [ ] Session persists on page refresh
- [ ] Session clears on logout

### **Product Browsing**
- [ ] Homepage shows categories
- [ ] Can navigate to category pages
- [ ] Products load in category view
- [ ] Product cards show name, image, price
- [ ] Can open product detail modal
- [ ] Product modal shows full details
- [ ] Can select material options
- [ ] Can select size options
- [ ] Quantity selector works (+/- buttons)

### **Shopping Cart**
- [ ] Can add product to cart
- [ ] Success message appears on add
- [ ] Cart badge updates with item count
- [ ] Cart badge shows correct total items
- [ ] Cart persists on page navigation
- [ ] Cart persists on page refresh
- [ ] Can add multiple different products
- [ ] Can add same product with different materials/sizes

### **Checkout**
- [ ] Checkout page requires login
- [ ] Redirects to login if not authenticated
- [ ] Cart items display correctly
- [ ] Material and size selections shown
- [ ] Can adjust quantities in checkout
- [ ] Can remove items from checkout
- [ ] Total calculates correctly
- [ ] Form pre-fills company name (if available)
- [ ] Form validation works (required fields)
- [ ] Can submit order
- [ ] Loading spinner shows during submission
- [ ] Success screen appears after order
- [ ] Order ID displayed on success screen
- [ ] Cart clears after successful order

### **Admin Dashboard**
- [ ] Admin dashboard link visible to superadmin only
- [ ] Admin dashboard NOT visible to employee
- [ ] Can navigate to /admin/orders
- [ ] Orders table loads successfully
- [ ] Statistics cards show correct counts
- [ ] Total Orders count is accurate
- [ ] New Orders count is accurate
- [ ] Paid Orders count is accurate
- [ ] Total Revenue calculates correctly
- [ ] Can filter orders by status (All, New, Paid, Shipped)
- [ ] Filter counts update correctly
- [ ] Table shows correct filtered results
- [ ] Refresh button reloads data
- [ ] Order details expand correctly
- [ ] Can navigate back to store from admin
- [ ] Employee cannot access /admin/orders (redirects)

### **Authorization**
- [ ] Non-authenticated users redirect to login
- [ ] Employee can access store pages
- [ ] Employee can access checkout
- [ ] Employee CANNOT access admin dashboard
- [ ] Superadmin can access all pages
- [ ] Direct URL to /admin/orders protected
- [ ] Direct URL to /checkout protected

### **Data Flow**
- [ ] Order placed in store
- [ ] Order saves to MongoDB
- [ ] Order appears in admin dashboard within seconds
- [ ] Order customer name matches
- [ ] Order email matches
- [ ] Order items match cart
- [ ] Order total matches cart total
- [ ] Order status is "New" initially
- [ ] Multiple orders can be placed
- [ ] Admin can view all orders

---

## 🎯 Success Criteria

### **✅ Complete System Working When:**

1. **Authentication Flow:**
   - Users can login with correct credentials
   - Invalid credentials are rejected
   - Sessions persist across refresh
   - Logout works properly
   - Role-based access is enforced

2. **Shopping Experience:**
   - Products load from database
   - Can browse categories
   - Can view product details
   - Can add items to cart with customization
   - Cart updates immediately
   - Cart persists during session

3. **Order Placement:**
   - Checkout requires authentication
   - Order form validates inputs
   - Orders submit to backend successfully
   - Success confirmation shown
   - Cart clears after order
   - Order ID generated and displayed

4. **Admin Management:**
   - Only superadmin can access dashboard
   - All orders visible in table
   - Statistics calculate correctly
   - Filters work properly
   - Refresh fetches latest data
   - Order details display completely

5. **Full Data Flow:**
   - Frontend → Backend → MongoDB
   - Store orders appear in admin
   - Real-time updates reflect properly
   - No data loss between steps
   - All fields map correctly

---

## 📊 Database Inspection Commands

### **View All Collections**
```bash
mongosh
use ecommerce_db
show collections
```

### **Check Users**
```javascript
db.users.find({}, { loginId: 1, role: 1, companyName: 1 }).pretty()
```

### **Check Products Count**
```javascript
db.products.countDocuments()
db.products.find().limit(3).pretty()
```

### **Check Categories**
```javascript
db.categories.find({}, { name: 1, slug: 1 }).pretty()
```

### **Check Orders**
```javascript
// All orders
db.orders.find().pretty()

// Orders count by status
db.orders.aggregate([
  { $group: { _id: "$status", count: { $sum: 1 } } }
])

// Total revenue
db.orders.aggregate([
  { $group: { _id: null, totalRevenue: { $sum: "$total" } } }
])

// Recent orders (last 5)
db.orders.find().sort({ createdAt: -1 }).limit(5).pretty()

// Orders by customer
db.orders.find({ customer: "Test Signage Corp" }).pretty()
```

### **Delete All Orders (for testing)**
```javascript
db.orders.deleteMany({})
```

### **Reset Database**
```javascript
// WARNING: Deletes all data!
db.dropDatabase()

// Then re-run seed scripts:
// node scripts/seedUsers.js
// node scripts/seedCategoriesAndProducts.js
```

---

## 🚀 Next Steps & Enhancements

### **1. Order Status Management**
- Add admin ability to update order status
- Implement status workflow (New → Paid → Shipped → Delivered)
- Add status change timestamps
- Show status history

### **2. Email Notifications**
- Send order confirmation email to customer
- Send new order notification to admin
- Include order details and tracking info
- Use services like SendGrid or Nodemailer

### **3. Customer Order History**
- Add "My Orders" page for customers
- Show only their own orders
- Filter by date range
- Download invoice as PDF

### **4. Advanced Search & Filters**
- Search products by name/SKU
- Filter by price range
- Filter by material
- Sort by price, name, popularity

### **5. Inventory Management**
- Track stock levels per product
- Prevent orders when out of stock
- Low stock alerts for admin
- Auto-restock notifications

### **6. Payment Integration**
- Integrate Stripe or PayPal
- Process real payments
- Handle payment failures
- Refund processing

### **7. File Uploads**
- Allow customers to upload design files
- Attach files to order items
- Store in cloud storage (AWS S3, Cloudinary)
- Preview uploaded files in admin

### **8. Bulk Ordering**
- CSV upload for bulk orders
- Saved cart templates
- Quick reorder from history
- Volume discounts

### **9. Analytics Dashboard**
- Sales charts and graphs
- Revenue trends over time
- Top selling products
- Customer analytics

### **10. Multi-user Support**
- Sub-accounts per company
- Permissions management
- Approval workflows
- Department-based ordering

---

## 📚 Additional Resources

### **Documentation**
- **MongoDB:** https://docs.mongodb.com/
- **Express.js:** https://expressjs.com/
- **React:** https://react.dev/
- **Vite:** https://vitejs.dev/
- **TypeScript:** https://www.typescriptlang.org/

### **Related Files**
- [UNIFIED_FRONTEND_TEST_GUIDE.md](./UNIFIED_FRONTEND_TEST_GUIDE.md) - Detailed step-by-step testing
- [backend/README.md](./backend/README.md) - Backend setup instructions
- [backend/RUN.md](./backend/RUN.md) - Quick start guide
- [frontend-store/README.md](./frontend-store/README.md) - Frontend documentation

---

## 🎉 Congratulations!

You now have a **complete, production-ready B2B e-commerce platform** with:
- ✅ Secure authentication with role-based access
- ✅ Full product catalog management
- ✅ Real-time shopping cart
- ✅ Complete checkout flow
- ✅ Admin dashboard for order management
- ✅ MongoDB persistence
- ✅ RESTful API architecture
- ✅ TypeScript type safety
- ✅ Modern React with hooks
- ✅ Responsive UI design

**Ready to test?** Follow the Quick Start Guide above and enjoy your fully functional e-commerce system! 🚀
