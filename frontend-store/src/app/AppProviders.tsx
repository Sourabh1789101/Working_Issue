import { Outlet } from 'react-router';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

/**
 * Top-level layout route that provides Auth and Cart context
 * to ALL routes (including /login which lives outside Root).
 */
export function AppProviders() {
  return (
    <AuthProvider>
      <CartProvider>
        <Outlet />
      </CartProvider>
    </AuthProvider>
  );
}
