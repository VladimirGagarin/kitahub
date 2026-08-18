import { cn } from "@/lib/utils";

export default function Card({ children, className = "", hover = true }) {
  return (
    <div
      className={cn(
        "bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden",
        hover && "transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = "" }) {
  return <div className={cn("p-6 border-b border-gray-100 dark:border-gray-700", className)}>{children}</div>;
}

export function CardContent({ children, className = "" }) {
  return <div className={cn("p-6", className)}>{children}</div>;
}

export function CardFooter({ children, className = "" }) {
  return <div className={cn("px-6 py-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-700", className)}>{children}</div>;
}
