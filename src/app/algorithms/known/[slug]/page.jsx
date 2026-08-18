import { getKnownAlgorithmBySlug } from "@/data/algorithms/known";
import AlgorithmDetail from "@/components/algorithm/AlgorithmDetail";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const algorithm = getKnownAlgorithmBySlug(params.slug);
  if (!algorithm) return { title: "Algorithm Not Found" };

  return {
    title: `${algorithm.name} | Kitahub`,
    description: algorithm.description,
  };
}

export default function KnownAlgorithmPage({ params }) {
  const algorithm = getKnownAlgorithmBySlug(params.slug);

  if (!algorithm) {
    notFound();
  }

  return <AlgorithmDetail algorithm={algorithm} />;
}
