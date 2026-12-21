"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Badge from "@/components/ui/Badge";

const categories = [
  { id: "all", label: "All" },
  { id: "sorting", label: "Sorting" },
  { id: "searching", label: "Searching" },
  { id: "graph", label: "Graph" },
  { id: "tree", label: "Tree" },
  { id: "dynamic-programming", label: "Dynamic Programming" },
  { id: "greedy", label: "Greedy" },
  { id: "divide-and-conquer", label: "Divide & Conquer" },
  { id: "backtracking", label: "Backtracking" },
  { id: "shuffling", label: "Shuffling" },
  { id: "game-theory", label: "Game Theory" },
  { id: "puzzle", label: "Puzzle" },
  { id: "math", label: "Math" },
  { id: "machine-learning", label: "Machine Learning" },
  { id: "nlp", label: "NLP" },
  { id: "business", label: "Business" },
];

export default function CategoryFilter({ activeCategory = "all" }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleCategoryChange = (categoryId) => {
    const params = new URLSearchParams(searchParams);
    if (categoryId === "all") {
      params.delete("category");
    } else {
      params.set("category", categoryId);
    }
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => handleCategoryChange(category.id)}
        >
          <Badge
            variant={activeCategory === category.id ? "primary" : "default"}
            className="cursor-pointer hover:opacity-80 transition-opacity"
          >
            {category.label}
          </Badge>
        </button>
      ))}
    </div>
  );
}
