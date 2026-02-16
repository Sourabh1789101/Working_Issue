import { createBrowserRouter } from "react-router";
import { DashboardLayout } from "./components/DashboardLayout";
import { Dashboard } from "./components/Dashboard";
import { ProductsList } from "./components/products/ProductsList";
import { ProductEdit } from "./components/products/ProductEdit";
import { Collections } from "./components/Collections";
import { OrdersList } from "./components/orders/OrdersList";
import { OrderDetail } from "./components/orders/OrderDetail";
import { Customers } from "./components/Customers";
import { Shipping } from "./components/Shipping";
import { Coupons } from "./components/Coupons";
import { ContentPages } from "./components/ContentPages";
import { Media } from "./components/Media";
import { Analytics } from "./components/Analytics";
import { Settings } from "./components/Settings";
import { 
  PrintMasterDashboardPage,
  PrintMasterOrdersPage,
  PrintMasterInventoryPage,
  PrintMasterClientsPage,
  PrintMasterReportsPage
} from "./printmaster/PrintMasterPages";

export const adminRoutes = [
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: "products", Component: ProductsList },
      { path: "products/new", Component: ProductEdit },
      { path: "products/:id/edit", Component: ProductEdit },
      { path: "collections", Component: Collections },
      { path: "orders", Component: OrdersList },
      { path: "orders/:id", Component: OrderDetail },
      { path: "customers", Component: Customers },
      { path: "shipping", Component: Shipping },
      { path: "coupons", Component: Coupons },
      { path: "content", Component: ContentPages },
      { path: "media", Component: Media },
      { path: "analytics", Component: Analytics },
      { path: "settings", Component: Settings },
    ],
  },
  {
    path: "/printmaster",
    Component: PrintMasterDashboardPage,
  },
  {
    path: "/printmaster/orders",
    Component: PrintMasterOrdersPage,
  },
  {
    path: "/printmaster/inventory",
    Component: PrintMasterInventoryPage,
  },
  {
    path: "/printmaster/clients",
    Component: PrintMasterClientsPage,
  },
  {
    path: "/printmaster/reports",
    Component: PrintMasterReportsPage,
  },
];

export const router = createBrowserRouter(adminRoutes);