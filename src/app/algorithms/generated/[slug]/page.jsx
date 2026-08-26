import { getGeneratedAlgorithmBySlug } from "@/data/algorithms/generated";
import AlgorithmDetail from "@/components/algorithm/AlgorithmDetail";
import LoadingAnimation from "@/components/layout/LoadingAnimation";
import { notFound } from "next/navigation";
import { Suspense } from "react";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const algorithm = getGeneratedAlgorithmBySlug(slug);
  if (!algorithm) return { title: "Algorithm Not Found" };

  return {
    title: `${algorithm.name} | Kitahub Generated`,
    description: algorithm.description,
  };
}

async function AlgorithmContent({ slug }) {
  const algorithm = getGeneratedAlgorithmBySlug(slug);
  if (!algorithm) notFound();
  return <AlgorithmDetail algorithm={algorithm} />;
}

export default async function GeneratedAlgorithmPage({ params }) {
  const { slug } = await params;

  return (
    <Suspense fallback={<LoadingAnimation status="waiting" />}>
      <AlgorithmContent slug={slug} />
    </Suspense>
  );
}
