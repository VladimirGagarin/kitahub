import { sortingAlgorithms } from "./sorting";
import { searchingAlgorithms } from "./searching";
import { graphAlgorithms } from "./graph";
import { treeAlgorithms } from "./tree";
import { dpAlgorithms } from "./dynamic-programming";
import { backtrackingAlgorithms } from "./backtracking";
import { shufflingAlgorithms } from "./shuffling";
import { greedyAlgorithms } from "./greedy";
import { divideAndConquerAlgorithms } from "./divide-and-conquer";

export const knownAlgorithms = [
  ...sortingAlgorithms,
  ...searchingAlgorithms,
  ...graphAlgorithms,
  ...treeAlgorithms,
  ...dpAlgorithms,
  ...backtrackingAlgorithms,
  ...shufflingAlgorithms,
  ...greedyAlgorithms,
  ...divideAndConquerAlgorithms,
];

export function getKnownAlgorithmBySlug(slug) {
  return knownAlgorithms.find((algo) => algo.slug === slug);
}

export function getKnownAlgorithmsByCategory(category) {
  if (!category || category === "all") return knownAlgorithms;
  return knownAlgorithms.filter((algo) => algo.category === category);
}
