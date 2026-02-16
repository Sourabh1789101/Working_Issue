import { AlertCircle } from "lucide-react";
import { Card } from "./Card";

interface InventoryItem {
  item: string;
  stock: number;
  threshold: number;
}

const alerts: InventoryItem[] = [
  { item: "Vinyl A4", stock: 8, threshold: 100 },
  { item: "Glossy Paper A3", stock: 45, threshold: 200 },
  { item: "Matte Finish A4", stock: 92, threshold: 200 },
  { item: "Canvas 24x36", stock: 5, threshold: 50 },
  { item: "Photo Paper 4x6", stock: 78, threshold: 500 },
  { item: "Cardstock A4", stock: 12, threshold: 100 },
];

export function InventoryAlerts() {
  return (
    <Card className="p-0">
      <div className="px-6 py-4 border-b border-slate-200">
        <h2 className="text-xl font-semibold text-slate-800">Inventory Alerts</h2>
        <p className="text-sm text-slate-600 mt-1">Items running low</p>
      </div>
      
      <div className="p-4 space-y-3 max-h-[600px] overflow-y-auto">
        {alerts.map((alert, index) => {
          const isCritical = alert.stock < 10;
          
          return (
            <div
              key={index}
              className={`p-4 rounded-lg border-2 ${
                isCritical
                  ? "bg-red-50 border-red-200"
                  : "bg-amber-50 border-amber-200"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-slate-800 text-sm">{alert.item}</h3>
                <AlertCircle
                  className={`w-4 h-4 ${
                    isCritical ? "text-red-600" : "text-amber-600"
                  }`}
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-600">Current Stock:</span>
                  <span className={`font-bold tabular-nums ${isCritical ? "text-red-700" : "text-amber-700"}`}>
                    {alert.stock} units
                  </span>
                </div>
                <div className="w-full bg-white rounded-full h-2 border border-slate-300">
                  <div
                    className={`h-full rounded-full ${
                      isCritical ? "bg-red-500" : "bg-amber-500"
                    }`}
                    style={{ width: `${(alert.stock / alert.threshold) * 100}%` }}
                  />
                </div>
                <div className="text-xs text-slate-600 tabular-nums">
                  Threshold: {alert.threshold} units
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
