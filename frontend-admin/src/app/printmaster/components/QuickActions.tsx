import { Phone, Zap } from "lucide-react";
import { Button } from "./Button";

export function QuickActions() {
  return (
    <div className="fixed bottom-6 right-6 flex gap-3 z-40">
      <Button variant="primary" className="flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105">
        <Phone className="w-4 h-4" />
        <div className="text-left">
          <div className="text-sm font-semibold">📞 Phone Override</div>
          <div className="text-xs font-normal opacity-90">Manual Order Entry</div>
        </div>
      </Button>

      <Button variant="secondary" className="flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105">
        <Zap className="w-4 h-4" />
        <div className="text-left">
          <div className="text-sm font-semibold">⚡ Bulk Price Update</div>
          <div className="text-xs font-normal opacity-90">13 Categories</div>
        </div>
      </Button>
    </div>
  );
}
