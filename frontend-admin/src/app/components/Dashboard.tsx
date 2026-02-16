import { useState, useEffect } from "react";
import { TrendingUp, DollarSign, ShoppingCart, Users, Package, ArrowRight } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Link } from "react-router";
import { api } from "../api/client";

const placeholderChart = [
  { name: "Jan", revenue: 0 },
  { name: "Feb", revenue: 0 },
  { name: "Mar", revenue: 0 },
  { name: "Apr", revenue: 0 },
  { name: "May", revenue: 0 },
  { name: "Jun", revenue: 0 },
  { name: "Jul", revenue: 0 },
];

export function Dashboard() {
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    orders: 0,
    revenue: 0,
  });
  const [recentOrders, setRecentOrders] = useState<{ id: string; customer: string; amount: string; status: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      api.getProducts(),
      api.getCategories(),
      api.getOrders(),
    ]).then(([productsRes, categoriesRes, ordersRes]) => {
      if (cancelled) return;
      const products = productsRes.data?.data?.length ?? 0;
      const categories = categoriesRes.data?.data?.length ?? 0;
      const orders = ordersRes.data?.data ?? [];
      const revenue = orders.reduce((sum: number, o: { total?: number }) => sum + (Number(o.total) || 0), 0);
      setStats({ products, categories, orders: orders.length, revenue });
      setRecentOrders(
        orders.slice(0, 5).map((o: { _id: string; customer?: string; total?: number; status?: string }) => ({
          id: `#${o._id.slice(-6)}`,
          customer: o.customer || '–',
          amount: `$${Number(o.total || 0).toFixed(2)}`,
          status: o.status || 'New',
        }))
      );
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-600 mt-1">Overview of your store (data from backend)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <DollarSign className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-gray-600 text-sm">Total Revenue</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {loading ? '…' : `$${stats.revenue.toFixed(2)}`}
          </p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <ShoppingCart className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-gray-600 text-sm">Orders</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{loading ? '…' : stats.orders}</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-gray-600 text-sm">Categories</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{loading ? '…' : stats.categories}</p>
        </div>
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <Package className="w-8 h-8 text-blue-600" />
          </div>
          <p className="text-gray-600 text-sm">Products</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{loading ? '…' : stats.products}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Revenue Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={placeholderChart}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Recent Orders</h3>
            <Link to="/orders" className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
              View all
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {loading && <p className="text-gray-500">Loading…</p>}
            {!loading && recentOrders.length === 0 && <p className="text-gray-500">No orders yet</p>}
            {!loading && recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">{order.id}</p>
                  <p className="text-sm text-gray-500">{order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{order.amount}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    order.status === 'Paid' ? 'bg-green-100 text-green-700' :
                    order.status === 'New' ? 'bg-blue-100 text-blue-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
