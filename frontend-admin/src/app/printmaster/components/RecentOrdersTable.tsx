import { Eye, Edit } from "lucide-react";
import { Card } from "./Card";
import { StatusBadge } from "./StatusBadge";
import { Button } from "./Button";

interface Order {
  id: string;
  client: { name: string; logo: string };
  status: "Pending" | "Processing" | "Printing" | "Shipped";
  amount: number;
  date: string;
}

const orders: Order[] = [
  { 
    id: "ORD-12345", 
    client: { name: "ABC Corporation", logo: "🏢" }, 
    status: "Pending", 
    amount: 1250.00,
    date: "2 hours ago"
  },
  { 
    id: "ORD-12344", 
    client: { name: "XYZ Industries", logo: "🏭" }, 
    status: "Printing", 
    amount: 3450.00,
    date: "4 hours ago"
  },
  { 
    id: "ORD-12343", 
    client: { name: "Tech Solutions Inc", logo: "💻" }, 
    status: "Shipped", 
    amount: 890.50,
    date: "1 day ago"
  },
  { 
    id: "ORD-12342", 
    client: { name: "Marketing Pro", logo: "📈" }, 
    status: "Pending", 
    amount: 2100.00,
    date: "1 day ago"
  },
  { 
    id: "ORD-12341", 
    client: { name: "Design Studio", logo: "🎨" }, 
    status: "Processing", 
    amount: 1680.75,
    date: "2 days ago"
  },
];

export function RecentOrdersTable() {
  return (
    <Card className="p-0">
      <div className="px-6 py-4 border-b border-slate-200">
        <h2 className="text-xl font-semibold text-slate-800">Recent Orders</h2>
        <p className="text-sm text-slate-600 mt-1">Latest customer orders and their status</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-slate-500 tracking-wider">Order ID</th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-slate-500 tracking-wider">Client</th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-slate-500 tracking-wider">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-slate-500 tracking-wider">Amount</th>
              <th className="px-6 py-4 text-right text-xs font-semibold uppercase text-slate-500 tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="text-sm font-semibold text-slate-800">{order.id}</div>
                  <div className="text-xs text-slate-500">{order.date}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center text-xl">
                      {order.client.logo}
                    </div>
                    <div className="text-sm font-medium text-slate-800">{order.client.name}</div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={order.status} />
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-semibold text-slate-800 tabular-nums">${order.amount.toFixed(2)}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="icon">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="icon">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
