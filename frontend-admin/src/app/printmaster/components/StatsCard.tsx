import { LucideIcon } from "lucide-react";
import { Card } from "./Card";

interface StatsCardProps {
  title: string;
  value: string;
  change?: string;
  trend?: "up" | "down" | "alert";
  icon: LucideIcon;
  iconBgColor: string;
  iconColor: string;
}

export function StatsCard({ title, value, change, trend, icon: Icon, iconBgColor, iconColor }: StatsCardProps) {
  const trendColors = {
    up: "text-emerald-600",
    down: "text-red-600",
    alert: "text-amber-600",
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className={`p-3 rounded-lg ${iconBgColor}`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
        {change && trend && (
          <span className={`text-xs font-semibold ${trendColors[trend]}`}>
            {change}
          </span>
        )}
      </div>
      <h3 className="text-slate-600 text-sm font-medium mb-1">{title}</h3>
      <p className="text-slate-800 text-2xl font-semibold tabular-nums">{value}</p>
    </Card>
  );
}
