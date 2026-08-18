"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AlgorithmGrid from "@/components/algorithm/AlgorithmGrid";

export default function FeaturedAlgorithms({ algorithms, title, subtitle, href, badge }) {
  return (
    <section className="py-24 bg-gray-50 dark:bg-[#080d19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            {badge && (
              <span className="inline-block text-sm font-semibold text-kitahub-navy dark:text-kitahub-gold uppercase tracking-wider mb-3">
                {badge}
              </span>
            )}
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              {title}
            </h2>
            {subtitle && (
              <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-xl">
                {subtitle}
              </p>
            )}
          </div>
          {href && (
            <Link
              href={href}
              className="group inline-flex items-center gap-2 text-kitahub-navy dark:text-kitahub-gold font-semibold hover:gap-3 transition-all duration-300 shrink-0"
            >
              View all
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </motion.div>

        <AlgorithmGrid algorithms={algorithms} />
      </div>
    </section>
  );
}
