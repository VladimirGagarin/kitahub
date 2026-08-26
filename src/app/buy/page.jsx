import Container from "@/components/layout/Container";
import Link from "next/link";
import { ArrowLeft, Construction, Home, Layers } from "lucide-react";

export const metadata = {
  title: "Buy Algorithms | KitAHub",
  description: "Purchase production-ready algorithm implementations",
};

export default function BuyPage() {
  return (
    <div className="pt-24 pb-16">
      <Container>
        <div className="max-w-2xl mx-auto text-center">
          <Link
            href="/algorithms"
            className="inline-flex items-center gap-2 text-kitahub-navy dark:text-kitahub-gold hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Algorithms
          </Link>

          <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 p-12 shadow-xl">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-kitahub-gold/10 flex items-center justify-center">
              <Construction className="w-10 h-10 text-kitahub-gold" />
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Coming Soon
            </h1>

            <p className="text-gray-600 dark:text-gray-400 text-lg mb-3">
              We&apos;re building something awesome for you.
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-sm mb-8 max-w-md mx-auto">
              The algorithm marketplace is under construction. You&apos;ll be able to
              purchase production-ready implementations in multiple languages
              with full documentation and test cases.
            </p>

            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 mb-8 border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white mb-3">
                What&apos;s Coming
              </h3>
              <ul className="text-left text-sm text-gray-600 dark:text-gray-400 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-kitahub-gold" />
                  Production-ready code in 5 languages
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-kitahub-gold" />
                  Complete test suites and benchmarks
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-kitahub-gold" />
                  Detailed documentation and usage examples
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-kitahub-gold" />
                  AI-generated algorithms with confidence scores
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 rounded-full font-semibold hover:opacity-90 transition-opacity shadow-lg"
              >
                <Home className="w-4 h-4" />
                Go Home
              </Link>
              <Link
                href="/algorithms"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                <Layers className="w-4 h-4" />
                See More Algorithms
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
