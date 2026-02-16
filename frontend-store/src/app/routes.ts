import { createBrowserRouter } from 'react-router';
import { AppProviders } from './AppProviders';
import { Root } from './Root';
import { DashboardLayout } from './components/DashboardLayout';
import { DashboardHome } from './components/DashboardHome';
import { CategoryView } from './components/CategoryView';
import { ProductConfigurator } from './components/ProductConfigurator';
import { Checkout } from './components/Checkout';
import { OrderTracking } from './components/OrderTracking';
import { AdminPanel } from './components/AdminPanel';
import { Login } from './components/Login';
import { AdminOrders } from './components/AdminOrders';

export const storeRoutes = [
  {
    // Top-level layout provides Auth + Cart context to ALL routes
    Component: AppProviders,
    children: [
      {
        path: '/login',
        Component: Login,
      },
      {
        path: '/',
        Component: Root,
        children: [
          {
            path: '/',
            Component: DashboardLayout,
            children: [
              { index: true, Component: DashboardHome },
              { path: 'category/:categoryId', Component: CategoryView },
            ],
          },
          { path: 'configurator', Component: ProductConfigurator },
          { path: 'checkout', Component: Checkout },
          { path: 'tracking', Component: OrderTracking },
          { path: 'admin', Component: AdminPanel },
          { path: 'admin/orders', Component: AdminOrders },
        ],
      },
    ],
  },
];

export const router = createBrowserRouter(storeRoutes);
