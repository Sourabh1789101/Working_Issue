import React, { useState, useEffect } from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import LoginPage from '@/pages/LoginPage';
import StorePage from '@/pages/StorePage';
import CartPage from '@/pages/CartPage';
import type { UserRole } from '@/context/AuthContext';

// Functional Admin Dashboard
const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [productCount, setProductCount] = useState(0);

  useEffect(() => {
    // Fetch product count to show dashboard is connected
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setProductCount(data.length);
      })
      .catch(console.error);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-slate-500">Welcome back, {user?.username}</p>
          </div>
          <button 
            onClick={logout}
            className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium transition-colors"
          >
            Sign Out
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Products</h3>
            <p className="text-3xl font-bold text-slate-900 mt-2">{productCount}</p>
          </div>
          {/* Add more dashboard cards here */}
        </div>
      </div>
    </div>
  );
};

function Protected({
  requiredRole,
  children,
}: {
  requiredRole: UserRole;
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;

  if (user.role !== requiredRole) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/store'} replace />;
  }
  return <>{children}</>;
}

function RootRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === 'admin' ? '/admin' : '/store'} replace />;
}

const router = createBrowserRouter([
  { path: '/login', Component: LoginPage },
  { path: '/', element: <RootRedirect /> },
  {
    path: '/admin/*',
    element: (
      <Protected requiredRole="admin">
        <AdminDashboard />
      </Protected>
    ),
  },
  {
    path: '/store',
    element: (
      <Protected requiredRole="store">
        <StorePage />
      </Protected>
    ),
  },
  {
    path: '/cart',
    element: (
      <Protected requiredRole="store">
        <CartPage />
      </Protected>
    ),
  },
  { path: '*', element: <Navigate to="/" replace /> },
]);

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </AuthProvider>
  );
}
