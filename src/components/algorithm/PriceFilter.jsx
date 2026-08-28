"use client";

import { useRouter, useSearchParams } from "next/navigation";

const options = [
  { id: "all", label: "All Prices" },
  { id: "low", label: "Low Price" },
  { id: "high", label: "High Price" },
];

export default function PriceFilter({ activePrice = "all" }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleChange = (priceId) => {
    const params = new URLSearchParams(searchParams);
    if (priceId === "all") {
      params.delete("price");
    } else {
      params.set("price", priceId);
    }
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => handleChange(opt.id)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            activePrice === opt.id
              ? "bg-white dark:bg-gray-700 text-kitahub-navy dark:text-kitahub-gold shadow"
              : "text-gray-500 dark:text-gray-400"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
