# Authentication Flow — Issues & Resolution Plan

## Summary

This document tracks **7 authentication issues** identified across the B2B e-commerce stack.
The primary application is **frontend-store** (the unified customer + admin frontend).

---

## Current Status

| # | Issue | Priority | Status |
| --- | ------- | ---------- | -------- |
| 1 | Property name mismatch (`_id`/`loginId` vs `id`/`username`) | CRITICAL | ✅ Fixed |
| 2 | JWT token never stored after login | CRITICAL | ✅ Fixed |
| 3 | API client missing `Authorization` header | CRITICAL | ✅ Fixed |
| 4 | No registration endpoint | MEDIUM | ⬜ Pending |
| 5 | Session vs local storage decision | MEDIUM | ✅ Decided (sessionStorage) |
| 6 | Missing error handling in login | LOW | ✅ Fixed |
| 7 | No token-expiration handling | LOW | ✅ Fixed |

---

## Project Structure (Auth-Related Files)

```text
my-fullstack-project/
├── backend/
│   ├── controllers/
│   │   └── authController.js        ← login logic, JWT generation
│   ├── middleware/
│   │   └── authMiddleware.js        ← JWT verification middleware
│   ├── models/
│   │   └── User.js                  ← schema: loginId, password, role
│   ├── routes/
│   │   └── authRoutes.js            ← POST /api/auth/login
│   └── scripts/
│       └── seedUsers.js             ← creates demo admin & customer
│
└── frontend-store/
    └── src/app/
        ├── AppProviders.tsx          ← top-level Auth + Cart context
        ├── api/
        │   └── client.ts            ← fetchApi() with Bearer token + 401 handling
        ├── components/
        │   ├── Login.tsx             ← login page UI
        │   ├── AdminOrders.tsx       ← admin-only dashboard
        │   ├── PortalHeader.tsx      ← user menu, login/logout links
        │   ├── ProtectedRoute.tsx    ← route guard (auth + role)
        │   └── Checkout.tsx          ← redirects to login if needed
        ├── context/
        │   └── AuthContext.tsx       ← AuthProvider, useAuth hook
        └── routes.ts                ← /login, /admin/orders routes
```

---

## Issue Details

### 1 — Property Name Mismatch ✅ Fixed

| Field | Backend returns | Frontend expected (old) | Frontend uses (new) |
| ----- | --------------- | ----------------------- | ------------------- |
| ID | `_id` | `id` | `_id` |
| Name | `loginId` | `username` | `loginId` |
| Role | `role` (`"superadmin"` / `"employee"`) | `role` (`"admin"` / `"store"`) | `role` (raw backend values) |

**What changed:** `AuthContext.tsx` now uses backend field names directly — no mapping.

```typescript
// frontend-store/src/app/context/AuthContext.tsx
export interface User {
  _id: string;
  loginId: string;
  role: 'superadmin' | 'employee';
  companyName?: string;
}
```

---

### 2 — JWT Token Not Stored ✅ Fixed

**Before:** Token from login response was ignored.
**After:** Stored immediately in `sessionStorage`.

```typescript
// frontend-store/src/app/context/AuthContext.tsx  →  login()
const { user: userData, token } = data as LoginResponse;

setUser(userData);
sessionStorage.setItem('b2b_user', JSON.stringify(userData));
sessionStorage.setItem('b2b_token', token);      // ← now stored
```

---

### 3 — API Client Missing Auth Header ✅ Fixed

**Before:** No `Authorization` header on requests.
**After:** Every request attaches `Bearer <token>` when available.

```typescript
// frontend-store/src/app/api/client.ts  →  fetchApi()
const token = sessionStorage.getItem('b2b_token');
const res = await fetch(`${API_BASE}${path}`, {
  ...options,
  headers: {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options?.headers,
  },
});
```

---

### 4 — No Registration Endpoint ⬜ Pending

**Status:** Only `POST /api/auth/login` exists. New users must be created via seed scripts or direct DB.

**Backend route file:**

```javascript
// backend/routes/authRoutes.js
router.post('/login', login);
// No /register route
```

**When needed, add:**

| File | Change |
| ------ | -------- |
| `backend/controllers/authController.js` | Add `register` handler with validation |
| `backend/routes/authRoutes.js` | Add `router.post('/register', register)` |
| `frontend-store/src/app/api/client.ts` | Add `registerApi()` function |
| `frontend-store/src/app/components/` | Add `Register.tsx` page |
| `frontend-store/src/app/routes.ts` | Add `/register` route |

> **Decision:** For B2B, admin-only user creation is acceptable. Self-registration can be added later if needed.

---

### 5 — Session vs Local Storage ✅ Decided

**Decision:** Use `sessionStorage` for both user data and JWT token.

| Approach                     | Behavior                  | Security              |
| ---------------------------- | ------------------------- | --------------------- |
| **sessionStorage** (chosen)  | Cleared when tab closes   | More secure for B2B   |
| localStorage                 | Persists across sessions  | Risk if shared device |

If a "Remember Me" feature is needed later, store only the token in `localStorage` and keep user data in `sessionStorage`.

---

### 6 — Missing Error Handling ✅ Fixed

**Before:** Login had no `catch` block — network errors crashed silently.
**After:** Full try/catch with user-friendly error messages.

```typescript
// frontend-store/src/app/context/AuthContext.tsx  →  login()
try {
  const response = await fetch(`${API_BASE}/api/auth/login`, { ... });
  const data = await response.json();

  if (!response.ok) {
    return { success: false, error: data.error || 'Login failed' };
  }
  // ... success handling
} catch (error) {
  console.error('Login error:', error);
  return { success: false, error: 'Network error. Please try again.' };
}
```

---

### 7 — No Token Expiration Handling ✅ Fixed

**Before:** Backend sets `expiresIn: '30d'`, but the frontend did not handle expired tokens.
**After:** `fetchApi()` now detects `401 Unauthorized` and auto-logouts.

```typescript
// frontend-store/src/app/api/client.ts  →  fetchApi()
if (res.status === 401) {
  sessionStorage.removeItem('b2b_user');
  sessionStorage.removeItem('b2b_token');
  window.location.href = '/login';
  return { error: 'Session expired. Please login again.' };
}
```

---

## Auth Data Flow

```text
┌──────────┐    credentials     ┌──────────────┐    POST /api/auth/login    ┌─────────────┐
│  Login    │ ─────────────────→│  AuthContext  │ ──────────────────────────→│   Backend    │
│  Page     │                   │  login()      │                           │  Controller  │
└──────────┘                    └──────────────┘                           └─────────────┘
                                       │                                         │
                                       │  ← { user, token }                     │
                                       ▼                                         │
                               ┌──────────────┐                                 │
                               │ sessionStorage│                                 │
                               │  b2b_user     │                                 │
                               │  b2b_token    │                                 │
                               └──────────────┘                                 │
                                       │                                         │
                                       ▼                                         │
                               ┌──────────────┐    GET/POST with Bearer token   │
                               │  API Client   │ ──────────────────────────────→│
                               │  fetchApi()   │                                 │
                               └──────────────┘                                 │
```

---

## Route Protection

| Route | Auth Required | Admin Required | Component |
| ------- | :-----------: | :-------------: | ----------- |
| `/login` | No | No | `Login.tsx` |
| `/` | No | No | `DashboardHome.tsx` |
| `/category/:id` | No | No | `CategoryView.tsx` |
| `/checkout` | **Yes** | No | `Checkout.tsx` |
| `/tracking` | No | No | `OrderTracking.tsx` |
| `/admin/orders` | **Yes** | **Yes** | `AdminOrders.tsx` |

**Protection logic:**

- `Checkout.tsx` — calls `useAuth()`, redirects to `/login` if not authenticated
- `AdminOrders.tsx` — checks `isAdmin`, redirects to `/` if not superadmin
- `ProtectedRoute.tsx` — reusable wrapper: `<ProtectedRoute requireAdmin>...</ProtectedRoute>`

---

## Demo Accounts

| Login ID | Password | Role | Access |
| ---------- | ---------- | ------ | -------- |
| `superadmin` | `admin123` | superadmin | Full access + Admin Dashboard |
| `employee1` | `user123` | employee | Store + Checkout only |

Created by: `backend/scripts/seedUsers.js`

---

## Next Steps

### Priority 1 — Registration (Issue 4)

1. Backend: `POST /api/auth/register` with validation
2. Frontend: Registration page at `/register`
3. Optional: Admin-only user creation instead of self-registration

### Priority 2 — Future Enhancements

- Password reset flow
- "Remember Me" with localStorage
- Token refresh mechanism
- Rate limiting on login endpoint
- Account lockout after failed attempts
- Audit log for login events
- [ ] Audit log for login events
