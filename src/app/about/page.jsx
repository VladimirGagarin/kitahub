import Container from "@/components/layout/Container";
import KitAHub from "@/components/ui/KitAHub";
import { Code, Brain, Zap, Shield } from "lucide-react";

const features = [
  {
    icon: Code,
    title: "Production-Ready Code",
    description: "Every algorithm comes with clean, well-documented implementations ready for your projects.",
  },
  {
    icon: Brain,
    title: "AI-Generated Algorithms",
    description: "Our AI research team creates novel algorithms that push the boundaries of computer science.",
  },
  {
    icon: Zap,
    title: "Interactive Visualizations",
    description: "Step through algorithms visually to understand how they work at every stage.",
  },
  {
    icon: Shield,
    title: "Thoroughly Tested",
    description: "All algorithms are rigorously tested for correctness and performance.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16">
      <Container>
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            About <KitAHub />
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            <KitAHub /> is a professional algorithm library designed for modern developers.
            We combine classic computer science algorithms with AI-generated innovations,
            all presented with interactive visualizations and production-ready code.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6"
              >
                <div className="w-12 h-12 bg-kitahub-navy/10 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-kitahub-navy" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <section id="contact">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Contact Us
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Have questions or suggestions? Reach out to us at{" "}
              <a
                href="mailto:hello@kitahub.com"
                className="text-kitahub-navy dark:text-kitahub-gold hover:underline"
              >
                hello@kitahub.com
              </a>
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
