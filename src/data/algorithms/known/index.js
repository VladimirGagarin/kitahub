import { sortingAlgorithms } from "./sorting";
import { searchingAlgorithms } from "./searching";
import { graphAlgorithms } from "./graph";
import { treeAlgorithms } from "./tree";
import { dpAlgorithms } from "./dynamic-programming";

export const knownAlgorithms = [
  ...sortingAlgorithms,
  ...searchingAlgorithms,
  ...graphAlgorithms,
  ...treeAlgorithms,
  ...dpAlgorithms,
];

export function getKnownAlgorithmBySlug(slug) {
  return knownAlgorithms.find((algo) => algo.slug === slug);
}

export function getKnownAlgorithmsByCategory(category) {
  if (!category || category === "all") return knownAlgorithms;
  return knownAlgorithms.filter((algo) => algo.category === category);
}
