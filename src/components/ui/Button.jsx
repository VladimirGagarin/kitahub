import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-kitahub-navy text-white hover:bg-kitahub-navy-light shadow-lg hover:shadow-xl dark:bg-kitahub-gold dark:hover:bg-kitahub-gold-light",
  secondary: "bg-white text-kitahub-navy border-2 border-kitahub-navy hover:bg-kitahub-navy hover:text-white dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-kitahub-gold dark:hover:border-kitahub-gold",
  gold: "bg-kitahub-gold text-white hover:bg-kitahub-gold/90 shadow-lg hover:shadow-xl",
  ghost: "text-gray-700 hover:bg-gray-100 hover:text-kitahub-navy dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-0.5",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
