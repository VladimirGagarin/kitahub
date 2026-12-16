"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Container from "@/components/layout/Container";
import Badge from "@/components/ui/Badge";
import AlgorithmVisualizer from "@/components/algorithm/AlgorithmVisualizer";
import CodeBlock from "@/components/algorithm/CodeBlock";
import ComplexityBadge from "@/components/algorithm/ComplexityBadge";
import LanguageDropper from "@/components/ui/LanguageDropper";
import PuzzleCard from "@/components/algorithm/PuzzleCard";
import PriceTag from "@/components/algorithm/PriceTag";
import AuthOverlay from "@/components/ui/AuthOverlay";
import ConfirmPurchase from "@/components/algorithm/ConfirmPurchase";
import CustomDataPlayground from "@/components/algorithm/CustomDataPlayground";
import KitAHub from "@/components/ui/KitAHub";
import { ArrowLeft, Calendar, User, Sparkles, Lock, ShoppingCart, ChevronRight, Puzzle, FlaskConical } from "lucide-react";
import Link from "next/link";
import { useLanguage, LANGUAGES } from "@/lib/language-context";
import { motion, AnimatePresence } from "framer-motion";

export default function AlgorithmDetail({ algorithm }) {
  const { language, setLanguage } = useLanguage();
  const router = useRouter();
  const { data: session, status } = useSession();
  const user = session?.user;
  const owned = (user?.purchased || []).includes(algorithm.slug);
  const isGenerated = algorithm.source === "generated";
  const currentLang = LANGUAGES.find((l) => l.id === language);
  const codeForLanguage = algorithm.code?.[language] || algorithm.code?.pseudocode || "";
  const langLabel = currentLang?.label || "Pseudocode";
  const content = algorithm.content;
  const [expandedCategories, setExpandedCategories] = useState({});
  const [showAuth, setShowAuth] = useState(false);
  const [pendingLang, setPendingLang] = useState(null);

  const handleSelectPaid = (langId) => {
    if (status === "loading") return;
    if (!user) {
      setShowAuth(true);
      return;
    }
    if (owned) {
      setLanguage(langId);
      return;
    }
    setPendingLang(langId);
  };

  const cancelPending = () => setPendingLang(null);
  const confirmPending = () => {
    const lang = pendingLang;
    setPendingLang(null);
    router.push(`/buy?buying=${algorithm.slug}&lang=${lang}`);
  };

  const toggleCategory = (cat) => {
    setExpandedCategories((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  const puzzlesByCategory = content?.puzzles
    ? content.puzzles.reduce((acc, puzzle) => {
        if (!acc[puzzle.category]) acc[puzzle.category] = [];
        acc[puzzle.category].push(puzzle);
        return acc;
      }, {})
    : {};

  const categoryLabels = {
    reality: "📚 Reality Scenarios",
    math: "🧮 Math Problems",
    science: "🔬 Science Scenarios",
    logic: "🧩 Logic Puzzles",
  };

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

        <div className="max-w-4xl mx-auto space-y-12">
          {/* HEADER: Badges + Title + Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge variant={isGenerated ? "generated" : "primary"}>
                {isGenerated ? <><KitAHub /> Generated</> : algorithm.category}
              </Badge>
              {algorithm.featured && <Badge variant="gold">Featured</Badge>}
              {isGenerated && algorithm.confidenceScore && (
                <Badge variant="info">Confidence: {algorithm.confidenceScore}%</Badge>
              )}
              {algorithm.price != null && (
                <PriceTag price={algorithm.price} isGenerated={isGenerated} />
              )}
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              {algorithm.name}
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              {algorithm.description}
            </p>

            {/* Complexity + Tags row */}
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-4">
                <ComplexityBadge type="Time" value={algorithm.timeComplexity} />
                <ComplexityBadge type="Space" value={algorithm.spaceComplexity} />
              </div>
              <div className="flex flex-wrap gap-2">
                {algorithm.tags?.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Generated AI metadata */}
            {isGenerated && (
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  {algorithm.generatedBy}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {algorithm.generationDate}
                </span>
              </div>
            )}
          </motion.div>

          {/* SECTION 1: What It Solves */}
          {content?.whatItSolves && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                What It Solves
              </h2>
              <div className="prose prose-gray dark:prose-invert max-w-none">
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
                  {content.whatItSolves}
                </p>
              </div>

              {content.inputOutput && content.inputOutput.length > 0 && (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {content.inputOutput.map((ex, idx) => (
                    <div
                      key={idx}
                      className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-700"
                    >
                      <div className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase mb-2">
                        Example {idx + 1}
                      </div>
                      <div className="flex items-center gap-3 text-sm font-mono">
                        <span className="text-gray-500 dark:text-gray-400">Input:</span>
                        <span className="text-kitahub-navy dark:text-kitahub-gold font-semibold">
                          {ex.input}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-sm font-mono mt-1">
                        <span className="text-gray-500 dark:text-gray-400">Output:</span>
                        <span className="text-green-600 dark:text-green-400 font-semibold">
                          {ex.output}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.section>
          )}

          {/* SECTION 2: How It Works — Visualization */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <AlgorithmVisualizer
              algorithm={algorithm}
              steps={algorithm.steps || []}
              title="How It Works"
            />
            {content?.howItWorks && (
              <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700">
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {content.howItWorks}
                </p>
              </div>
            )}
          </motion.section>

          {/* SECTION 3: Implementation — Code */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Implementation
              </h2>
              <LanguageDropper variant="compact" isGenerated={isGenerated} onSelectPaid={handleSelectPaid} />
            </div>
            {codeForLanguage && (
              <CodeBlock key={language} code={codeForLanguage} language={langLabel} autoPlay />
            )}

            <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl border border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Unlock Full Code
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Get production-ready implementations in all 5 languages
                    {algorithm.price != null && (
                      <span className="ml-2">· <PriceTag price={algorithm.price} isGenerated={isGenerated} size="sm" /></span>
                    )}
                  </p>
                </div>
              </div>
              <Link
                href={`/buy?buying=${algorithm.slug}`}
                className="px-4 py-2 text-xs font-semibold bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 rounded-full hover:opacity-90 transition-opacity inline-flex items-center gap-1.5"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                Buy for ${algorithm.price != null ? algorithm.price : "--"}
              </Link>
            </div>
          </motion.section>

          {/* Known Algorithm Buy CTA */}
          {!isGenerated && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-gradient-to-br from-kitahub-navy to-purple-700 rounded-2xl p-8 text-white text-center">
                <ShoppingCart className="w-10 h-10 mx-auto mb-4 text-kitahub-gold" />
                <h3 className="text-2xl font-bold mb-2">
                  Get All Implementations
                </h3>
                <p className="text-white/70 mb-3 max-w-md mx-auto">
                  Unlock production-ready code for <strong>{algorithm.name}</strong>{" "}
                  in JavaScript, Python, C++, Java — with test cases and documentation.
                </p>
                <div className="text-white text-sm mb-6">
                  You know this classic — we customize &amp; modify it for{" "}
                  <span className="inline-flex items-center gap-1 bg-white/20 rounded-full px-2 py-0.5 font-bold">
                    ${algorithm.price != null ? algorithm.price : "--"}
                  </span>{" "}
                  tailored to your needs.
                </div>
                <Link
                  href={`/buy?buying=${algorithm.slug}`}
                  className="inline-flex items-center gap-2 px-8 py-3 bg-white text-kitahub-navy rounded-full font-semibold hover:bg-gray-50 transition-colors shadow-2xl"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Customize &amp; Buy — ${algorithm.price != null ? algorithm.price : "--"}
                </Link>
              </div>
            </motion.section>
          )}

          {/* Generated Algorithm Buy CTA */}
          {isGenerated && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              <div className="bg-gradient-to-br from-purple-500 to-kitahub-navy rounded-2xl p-8 text-white text-center">
                <Sparkles className="w-10 h-10 mx-auto mb-4 text-kitahub-gold" />
                <h3 className="text-2xl font-bold mb-2">
                  Get This Algorithm
                </h3>
                <p className="text-white/70 mb-6 max-w-md mx-auto">
                  Purchase the complete implementation of{" "}
                  <strong>{algorithm.name}</strong> — tailored to suit your data,
                  with full documentation, test cases, and optimized code.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Link href={`/buy?buying=${algorithm.slug}`} className="inline-flex items-center gap-2 px-8 py-3 bg-white text-kitahub-navy rounded-full font-semibold hover:bg-gray-50 transition-colors shadow-2xl">
                    <ShoppingCart className="w-5 h-5" />
                    Buy Algorithm — ${algorithm.price != null ? algorithm.price : "--"}
                  </Link>
                  <Link href={`/buy?sale=${algorithm.slug}`} className="inline-flex items-center gap-2 px-8 py-3 glass text-white rounded-full font-semibold hover:bg-white/15 transition-colors">
                    Request Custom
                  </Link>
                </div>
                <p className="text-white/40 text-xs mt-4">
                  Includes pseudocode, JavaScript, Python, C++, and Java implementations
                </p>
              </div>
            </motion.section>
          )}

          {/* SECTION 4: Think Like an Algorithm — Puzzles */}
          {puzzlesByCategory && Object.keys(puzzlesByCategory).length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Think Like an Algorithm
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">
                Test your understanding with real-world scenarios and puzzles
              </p>

              <div className="space-y-4">
                {Object.entries(puzzlesByCategory).map(([category, puzzles]) => {
                  const isExpanded = expandedCategories[category];
                  return (
                    <div key={category} className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden">
                      <button
                        onClick={() => toggleCategory(category)}
                        className="w-full flex items-center justify-between p-5 bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <Puzzle className="w-5 h-5 text-kitahub-navy dark:text-kitahub-gold" />
                          <span className="font-bold text-gray-900 dark:text-white">
                            {categoryLabels[category] || category}
                          </span>
                          <span className="px-2 py-0.5 text-[10px] font-semibold bg-gray-200 dark:bg-gray-700 text-gray-500 rounded-full">
                            {puzzles.length} {puzzles.length === 1 ? "challenge" : "challenges"}
                          </span>
                        </div>
                        <motion.div
                          animate={{ rotate: isExpanded ? 90 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronRight className="w-5 h-5 text-gray-400" />
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
                              {puzzles.map((puzzle, idx) => (
                                <PuzzleCard
                                  key={idx}
                                  puzzle={puzzle}
                                  algorithmSlug={algorithm.slug}
                                />
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.section>
          )}

          {/* SECTION 5: Test With Your Own Data */}
          {status !== "loading" && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
            >
              {user ? (
                <CustomDataPlayground algorithm={algorithm} user={user} />
              ) : (
                <div className="bg-gradient-to-br from-kitahub-navy to-purple-700 rounded-2xl p-8 text-white text-center">
                  <FlaskConical className="w-10 h-10 mx-auto mb-4 text-kitahub-gold" />
                  <h3 className="text-2xl font-bold mb-2">
                    Test This Algorithm With Your Data
                  </h3>
                  <p className="text-white/70 mb-6 max-w-md mx-auto">
                    Sign in to run <strong>{algorithm.name}</strong> on your own
                    custom input and see the result instantly.
                  </p>
                  <button
                    onClick={() => setShowAuth(true)}
                    className="inline-flex items-center gap-2 px-8 py-3 bg-white text-kitahub-navy rounded-full font-semibold hover:bg-gray-50 transition-colors shadow-2xl"
                  >
                    Sign In to Test
                  </button>
                </div>
              )}
            </motion.section>
          )}
        </div>
      </Container>

      <AuthOverlay open={showAuth} onClose={() => setShowAuth(false)} />

      <ConfirmPurchase
        open={!!pendingLang}
        onClose={cancelPending}
        algorithm={algorithm}
        onConfirm={confirmPending}
      />
    </div>
  );
}
