import { getKnownAlgorithmBySlug } from "@/data/algorithms/known";
import { getGeneratedAlgorithmBySlug } from "@/data/algorithms/generated";
import { notFound } from "next/navigation";
import { redirect } from "next/navigation";

export default async function AlgorithmSlugPage({ params }) {
  const { slug } = await params;
  const known = getKnownAlgorithmBySlug(slug);
  if (known) redirect(`/algorithms/known/${slug}`);
  const generated = getGeneratedAlgorithmBySlug(slug);
  if (generated) redirect(`/algorithms/generated/${slug}`);
  notFound();
}
