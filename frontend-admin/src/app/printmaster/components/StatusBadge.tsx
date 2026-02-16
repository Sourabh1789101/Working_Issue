interface StatusBadgeProps {
  status: "Pending" | "Processing" | "Printing" | "Shipped";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const styles = {
    Pending: "bg-amber-100 text-amber-800 border-amber-200",
    Processing: "bg-blue-100 text-blue-800 border-blue-200",
    Printing: "bg-purple-100 text-purple-800 border-purple-200",
    Shipped: "bg-emerald-100 text-emerald-800 border-emerald-200",
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${styles[status]}`}>
      {status}
    </span>
  );
}
