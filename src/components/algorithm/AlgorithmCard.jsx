"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import KitAHub from "@/components/ui/KitAHub";
import PriceTag from "@/components/algorithm/PriceTag";
import { ArrowRight, Clock, Database, ShoppingCart } from "lucide-react";

export default function AlgorithmCard({ algorithm }) {
  const router = useRouter();
  const isGenerated = algorithm.source === "generated";

  return (
    <Link href={`/algorithms/${isGenerated ? "generated" : "known"}/${algorithm.slug}`}>
      <Card className="h-full">
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <Badge variant={isGenerated ? "generated" : "primary"}>
              {isGenerated ? <><KitAHub /> Generated</> : algorithm.category}
            </Badge>
            <div className="flex items-center gap-2">
              {algorithm.price != null && <PriceTag price={algorithm.price} isGenerated={isGenerated} size="sm" />}
              {algorithm.featured && <Badge variant="gold">Featured</Badge>}
            </div>
          </div>

          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {algorithm.name}
          </h3>

          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
            {algorithm.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {algorithm.tags?.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {algorithm.timeComplexity}
            </span>
            <span className="flex items-center gap-1">
              <Database className="w-4 h-4" />
              {algorithm.spaceComplexity}
            </span>
          </div>
        </div>

        <div className="px-6 py-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-kitahub-navy dark:text-kitahub-gold text-sm font-semibold group">
              View Details
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
            {algorithm.price != null && (
              <span
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  router.push(`/buy?buying=${algorithm.slug}`);
                }}
                className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 hover:opacity-90 transition-opacity cursor-pointer"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                Buy — ${algorithm.price}
              </span>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}
