"use client";

import Container from "@/components/layout/Container";
import Badge from "@/components/ui/Badge";
import AlgorithmVisualizer from "@/components/algorithm/AlgorithmVisualizer";
import CodeBlock from "@/components/algorithm/CodeBlock";
import ComplexityBadge from "@/components/algorithm/ComplexityBadge";
import LanguageDropper from "@/components/ui/LanguageDropper";
import { ArrowLeft, Calendar, User, Sparkles } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/lib/language-context";
import { LANGUAGES } from "@/lib/language-context";

export default function AlgorithmDetail({ algorithm }) {
  const { language } = useLanguage();
  const isGenerated = algorithm.source === "generated";
  const currentLang = LANGUAGES.find((l) => l.id === language);
  const codeForLanguage = algorithm.code?.[language] || algorithm.code?.pseudocode || "";
  const langLabel = currentLang?.label || "Pseudocode";

  return (
    <div className="pt-24 pb-16">
      <Container>
        <Link
          href={isGenerated ? "/algorithms/generated" : "/algorithms/known"}
          className="inline-flex items-center gap-2 text-kitahub-navy dark:text-kitahub-gold hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to {isGenerated ? "Generated" : "Known"} Algorithms
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <Badge variant={isGenerated ? "generated" : "primary"}>
                  {isGenerated ? "Kitahub Generated" : algorithm.category}
                </Badge>
                {algorithm.featured && <Badge variant="gold">Featured</Badge>}
                {algorithm.difficulty && (
                  <Badge
                    variant={
                      algorithm.difficulty === "easy"
                        ? "success"
                        : algorithm.difficulty === "medium"
                        ? "warning"
                        : "danger"
                    }
                  >
                    {algorithm.difficulty}
                  </Badge>
                )}
              </div>

              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {algorithm.name}
              </h1>

              <p className="text-lg text-gray-600 dark:text-gray-400">
                {algorithm.description}
              </p>
            </div>

            <AlgorithmVisualizer
              algorithm={algorithm}
              steps={algorithm.steps || []}
            />

            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Implementation
                </h2>
                <LanguageDropper variant="compact" />
              </div>
              {codeForLanguage && (
                <CodeBlock
                  code={codeForLanguage}
                  language={langLabel}
                />
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Complexity
              </h3>
              <div className="space-y-3">
                <ComplexityBadge
                  type="Time"
                  value={algorithm.timeComplexity}
                />
                <ComplexityBadge
                  type="Space"
                  value={algorithm.spaceComplexity}
                />
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {algorithm.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {isGenerated && (
              <div className="bg-gradient-to-br from-purple-500 to-kitahub-navy rounded-xl p-6 text-white">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5" />
                  <h3 className="font-semibold">AI Generated</h3>
                </div>
                <div className="space-y-2 text-sm text-white/80">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>Generated by {algorithm.generatedBy}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{algorithm.generationDate}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
