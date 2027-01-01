import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface RelatedDemo {
  title: string;
  href: string;
}

interface RelatedDemosProps {
  method: string;
  demos: RelatedDemo[];
}

export function RelatedDemos({ method, demos }: RelatedDemosProps) {
  return (
    <div className="mt-10 border-t border-warm-white-muted pt-6">
      <h4 className="mb-4 font-heading text-lg font-bold text-deep-charcoal">
        {method} demo examples
      </h4>
      <ul className="flex flex-wrap gap-x-6 gap-y-3">
        {demos.map((demo) => (
          <li key={demo.href}>
            <Link
              href={demo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-deep-charcoal hover:text-honey-yellow transition-colors"
            >
              {demo.title}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}