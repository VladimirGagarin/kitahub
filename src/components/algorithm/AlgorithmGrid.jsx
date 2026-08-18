import AlgorithmCard from "./AlgorithmCard";

export default function AlgorithmGrid({ algorithms, emptyMessage = "No algorithms found." }) {
  if (!algorithms || algorithms.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 dark:text-gray-400 text-lg">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {algorithms.map((algorithm) => (
        <AlgorithmCard key={algorithm.slug} algorithm={algorithm} />
      ))}
    </div>
  );
}
