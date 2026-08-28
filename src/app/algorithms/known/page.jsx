"use client";

import AlgorithmGrid from "@/components/algorithm/AlgorithmGrid";
import CategoryFilter from "@/components/algorithm/CategoryFilter";
import PriceFilter from "@/components/algorithm/PriceFilter";
import Container from "@/components/layout/Container";
import { knownAlgorithms } from "@/data/algorithms/known";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";

function KnownAlgorithmsContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "all";
  const price = searchParams.get("price") || "all";

  const filtered =
    category === "all"
      ? knownAlgorithms
      : knownAlgorithms.filter((a) => a.category === category);

  const priced =
    price === "low"
      ? filtered.filter((a) => (a.price != null ? a.price : 0) < 25)
      : price === "high"
      ? filtered.filter((a) => (a.price != null ? a.price : 0) >= 25)
      : filtered;

  return (
    <div className="pt-24 pb-16">
      <Container>
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Known Algorithms
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
            Classic computer science algorithms with detailed explanations and
            interactive visualizations. You know them — we customize &amp; modify
            them for your needs ($10–25).
          </p>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <CategoryFilter activeCategory={category} />
            <PriceFilter activePrice={price} />
          </div>
        </div>

        <AlgorithmGrid
          algorithms={priced}
          emptyMessage="No algorithms found in this category."
        />

        <div className="mt-12 text-center">
          <div className="bg-gradient-to-br from-kitahub-navy to-purple-700 rounded-2xl p-8 text-white">
            <ShoppingCart className="w-8 h-8 mx-auto mb-3 text-kitahub-gold" />
            <h3 className="text-xl font-bold mb-2">Want All Implementations?</h3>
            <p className="text-white/70 text-sm mb-5 max-w-md mx-auto">
              Get production-ready code in JavaScript, Python, C++, Java, and more
              for every algorithm.
            </p>
            <Link
              href="/buy"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-kitahub-navy rounded-full font-semibold hover:bg-gray-50 transition-colors shadow-2xl"
            >
              <ShoppingCart className="w-4 h-4" />
              Buy Algorithm Pack
            </Link>
          </div>
        </div>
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
