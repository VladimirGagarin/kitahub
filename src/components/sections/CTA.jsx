"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import KitAHub from "@/components/ui/KitAHub";

export default function CTA() {
  return (
    <section className="py-24 bg-white dark:bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl hero-mesh p-12 sm:p-16 lg:p-20 text-center"
        >
          {/* Decorative elements */}
          <div className="absolute inset-0 hero-grid opacity-50" />
          <div className="absolute top-10 left-10 w-2 h-2 bg-kitahub-gold/40 rounded-full animate-pulse-slow" />
          <div className="absolute bottom-10 right-10 w-3 h-3 bg-white/20 rounded-full animate-float" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-white/80 text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4 text-kitahub-gold" />
              <span>Start exploring today</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 max-w-2xl mx-auto leading-tight">
              Ready to level up your
              <br />
              <span className="text-gradient-brand">algorithm skills?</span>
            </h2>

            <p className="text-lg text-white/50 mb-10 max-w-xl mx-auto">
              Join thousands of developers who use <KitAHub /> to learn, implement,
              and master algorithms every day.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/algorithms"
                className="group inline-flex items-center gap-2.5 px-8 py-4 bg-white text-kitahub-navy rounded-full font-semibold text-base hover:bg-gray-50 transition-all duration-300 shadow-2xl shadow-black/20 hover:-translate-y-0.5"
              >
                Browse All Algorithms
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/algorithms/generated"
                className="inline-flex items-center gap-2.5 px-8 py-4 glass text-white rounded-full font-semibold text-base hover:bg-white/15 transition-all duration-300"
              >
                Try <KitAHub /> Generated
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
