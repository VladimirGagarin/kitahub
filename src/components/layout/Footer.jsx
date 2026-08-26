import Link from "next/link";
import { Code } from "lucide-react";
import { SiGithub, SiX } from "react-icons/si";

const footerLinks = {
  Algorithms: [
    { href: "/algorithms/known", label: "Known Algorithms" },
    { href: "/algorithms/generated", label: "Generated Algorithms" },
    { href: "/algorithms", label: "Browse All" },
  ],
  Categories: [
    { href: "/algorithms/known?category=sorting", label: "Sorting" },
    { href: "/algorithms/known?category=searching", label: "Searching" },
    { href: "/algorithms/known?category=graph", label: "Graph" },
    { href: "/algorithms/known?category=dynamic-programming", label: "Dynamic Programming" },
  ],
  Company: [
    { href: "/about", label: "About Kitahub" },
    { href: "/about#contact", label: "Contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-kitahub-navy-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Code className="w-8 h-8 text-kitahub-gold" />
              <span className="font-mono text-xl font-bold">&lt;Kit<span className="text-kitahub-gold">A</span><span className="bg-gradient-to-r from-kitahub-gold to-gray-400 dark:to-gray-300 bg-clip-text text-transparent">H</span>ub /&gt;</span>
            </Link>
            <p className="text-gray-400 text-sm mb-4">
              Professional algorithm library with animations, visualizations,
              and production-ready implementations.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <SiGithub className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <SiX className="w-5 h-5" />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Kitahub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
