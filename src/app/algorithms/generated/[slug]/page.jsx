import { getGeneratedAlgorithmBySlug } from "@/data/algorithms/generated";
import AlgorithmDetail from "@/components/algorithm/AlgorithmDetail";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const algorithm = getGeneratedAlgorithmBySlug(params.slug);
  if (!algorithm) return { title: "Algorithm Not Found" };

  return {
    title: `${algorithm.name} | Kitahub Generated`,
    description: algorithm.description,
  };
}

export default function GeneratedAlgorithmPage({ params }) {
  const algorithm = getGeneratedAlgorithmBySlug(params.slug);

  if (!algorithm) {
    notFound();
  }

  return <AlgorithmDetail algorithm={algorithm} />;
}
