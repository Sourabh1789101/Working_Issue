import { ReactNode } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary" | "icon";
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

export function Button({ variant = "primary", children, onClick, className = "" }: ButtonProps) {
  const baseStyles = "transition-all font-medium";
  
  const variants = {
    primary: "bg-blue-600 text-white px-4 py-2 rounded-lg shadow-sm hover:bg-blue-700",
    secondary: "bg-white border border-slate-300 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-50",
    icon: "p-2 hover:bg-slate-100 rounded-md text-slate-500 hover:text-blue-600",
  };

  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
