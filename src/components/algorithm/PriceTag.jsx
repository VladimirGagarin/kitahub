export default function PriceTag({ price, isGenerated = false, size = "md" }) {
  const base = size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-2.5 py-1";
  return (
    <span
      className={`inline-flex items-center font-bold rounded-full ${base} ${
        isGenerated
          ? "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"
          : "bg-kitahub-gold/10 text-kitahub-gold"
      }`}
    >
      ${price}
    </span>
  );
}
