import { sortingAlgorithms } from "./sorting";
import { searchingAlgorithms } from "./searching";
import { graphAlgorithms } from "./graph";
import { treeAlgorithms } from "./tree";
import { dpAlgorithms } from "./dynamic-programming";
import { backtrackingAlgorithms } from "./backtracking";
import { shufflingAlgorithms } from "./shuffling";
import { greedyAlgorithms } from "./greedy";
import { divideAndConquerAlgorithms } from "./divide-and-conquer";
import { regressionAlgorithms } from "./regression";
import { instanceBasedAlgorithms } from "./instance-based";
import { decisionTreeAlgorithms } from "./decision-tree";
import { clusteringAlgorithms } from "./clustering";

const BASE_KNOWN = [
  ...sortingAlgorithms,
  ...searchingAlgorithms,
  ...graphAlgorithms,
  ...treeAlgorithms,
  ...dpAlgorithms,
  ...backtrackingAlgorithms,
  ...shufflingAlgorithms,
  ...greedyAlgorithms,
  ...divideAndConquerAlgorithms,
  ...regressionAlgorithms,
  ...instanceBasedAlgorithms,
  ...decisionTreeAlgorithms,
  ...clusteringAlgorithms,
];

export const knownAlgorithms = BASE_KNOWN.map((algo) => ({
  visibility: "public",
  madeFor: "fyp",
  madeTo: null,
  purchasedTimes: 0,
  ...algo,
  source: "known",
}));

export function getKnownAlgorithmBySlug(slug) {
  return knownAlgorithms.find((algo) => algo.slug === slug);
}

export function getKnownAlgorithmsByCategory(category) {
  if (!category || category === "all") return knownAlgorithms;
  return knownAlgorithms.filter((algo) => algo.category === category);
}
