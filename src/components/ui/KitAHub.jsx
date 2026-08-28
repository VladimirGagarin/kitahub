export default function KitAHub({ size = "md", gradient = false, className = "" }) {
  const sizes = {
    sm: "text-sm",
    md: "text-lg",
    lg: "text-2xl",
    xl: "text-4xl",
  };

  if (gradient) {
    return (
      <span className={`font-mono font-black ${sizes[size] || sizes.md} ${className}`}>
        <span className="bg-gradient-to-r from-kitahub-gold via-amber-400 to-kitahub-blue bg-clip-text text-transparent">KitAHub</span>
      </span>
    );
  }

  return (
    <span className={`font-mono font-black ${sizes[size] || sizes.md} ${className}`}>
      <span className="text-gray-900 dark:text-white">Kit</span>
      <span className="text-kitahub-gold">A</span>
      <span className="text-gray-900 dark:text-white">Hub</span>
    </span>
  );
}
