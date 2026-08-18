"use client";

import { useState, useMemo } from "react";
import { knownAlgorithms, getKnownAlgorithmBySlug, getKnownAlgorithmsByCategory } from "@/data/algorithms/known";
import { generatedAlgorithms, getGeneratedAlgorithmBySlug, getGeneratedAlgorithmsByCategory } from "@/data/algorithms/generated";

export function useAlgorithms() {
  const allAlgorithms = useMemo(() => [...knownAlgorithms, ...generatedAlgorithms], []);

  function getAlgorithm(slug, source) {
    if (source === "generated") {
      return getGeneratedAlgorithmBySlug(slug);
    }
    return getKnownAlgorithmBySlug(slug);
  }

  function getAlgorithmsByCategory(category, source) {
    if (source === "generated") {
      return getGeneratedAlgorithmsByCategory(category);
    }
    return getKnownAlgorithmsByCategory(category);
  }

  function searchAlgorithms(query) {
    const lower = query.toLowerCase();
    return allAlgorithms.filter(
      (algo) =>
        algo.name.toLowerCase().includes(lower) ||
        algo.description.toLowerCase().includes(lower) ||
        algo.tags?.some((tag) => tag.toLowerCase().includes(lower))
    );
  }

  return {
    allAlgorithms,
    knownAlgorithms,
    generatedAlgorithms,
    getAlgorithm,
    getAlgorithmsByCategory,
    searchAlgorithms,
  };
}
