import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import { ArrowLeft, Printer, Mail } from "lucide-react";
import { api, type OrderRes } from "../../api/client";

export function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState<OrderRes | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    api.getOrder(id).then((r) => {
      if (cancelled) return;
      if (r.error) setError(r.error);
      else if (r.data) setOrder(r.data);
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, [id]);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "–";
    return new Date(dateStr).toLocaleString("en-US");
  };

  if (loading) {
    return (
      <div className="flex-1 p-8 flex items-center justify-center">
        <p className="text-gray-500">Loading order…</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="flex-1 p-8">
        <Link to="/orders" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4">
          <ArrowLeft className="w-4 h-4" />
          Back to Orders
        </Link>
        <p className="text-red-600">{error || "Order not found"}</p>
      </div>
    );
  }

  return (
    <div className="flex h-full">
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="mb-6">
          <Link to="/orders" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Orders
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Order #{order._id.slice(-8)}</h2>
              <p className="text-gray-600 mt-1">Placed on {formatDate(order.createdAt)}</p>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Printer className="w-4 h-4" />
                Print
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <Mail className="w-4 h-4" />
                Email Customer
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Order Items</h3>
              <div className="space-y-4">
                {(order.items && order.items.length > 0) ? (
                  order.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-4 pb-4 border-b border-gray-200 last:border-0">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{item.name || "Product"}</p>
                        <p className="text-sm text-gray-500">SKU: {item.sku || "–"}</p>
                        <p className="text-sm text-gray-500">Qty: {item.qty}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">${Number(item.price || 0).toFixed(2)}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No items</p>
                )}
              </div>
              <div className="mt-6 pt-6 border-t border-gray-200 flex justify-end">
                <p className="text-lg font-bold text-gray-900">Total: ${Number(order.total || 0).toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Customer</h3>
              <p className="font-medium text-gray-900">{order.customer || "–"}</p>
              <p className="text-sm text-gray-500">{order.email || "–"}</p>
            </div>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Status</h3>
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-700">
                {order.status}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
