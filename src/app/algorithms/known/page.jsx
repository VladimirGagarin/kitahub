"use client";

import AlgorithmGrid from "@/components/algorithm/AlgorithmGrid";
import CategoryFilter from "@/components/algorithm/CategoryFilter";
import Container from "@/components/layout/Container";
import { knownAlgorithms } from "@/data/algorithms/known";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function KnownAlgorithmsContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "all";

  const filtered =
    category === "all"
      ? knownAlgorithms
      : knownAlgorithms.filter((a) => a.category === category);

  return (
    <div className="pt-24 pb-16">
      <Container>
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Known Algorithms
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
            Classic computer science algorithms with detailed explanations and
            interactive visualizations.
          </p>
          <CategoryFilter activeCategory={category} />
        </div>

        <AlgorithmGrid
          algorithms={filtered}
          emptyMessage="No algorithms found in this category."
        />
      </Container>
    </div>
  );
}

export default function KnownAlgorithmsPage() {
  return (
    <Suspense fallback={<div className="pt-24 pb-16 text-center">Loading...</div>}>
      <KnownAlgorithmsContent />
    </Suspense>
  );
}
