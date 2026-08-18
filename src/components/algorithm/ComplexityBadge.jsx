import Badge from "@/components/ui/Badge";

export default function ComplexityBadge({ type, value }) {
  const getVariant = (value) => {
    if (value?.includes("O(1)") || value?.includes("O(log")) return "success";
    if (value?.includes("O(n)") || value?.includes("O(n log")) return "warning";
    return "danger";
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-gray-500 dark:text-gray-400 uppercase">{type}:</span>
      <Badge variant={getVariant(value)}>{value}</Badge>
    </div>
  );
}
