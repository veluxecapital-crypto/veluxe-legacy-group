import { ArrowRight, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const resources = [
  {
    title: "Term vs Whole Life",
    description:
      "Understand the differences, pros, and common use cases before choosing coverage.",
  },
  {
    title: "How Much Coverage Do I Need?",
    description:
      "A simple framework for thinking about income replacement, debt, and family goals.",
  },
  {
    title: "What Is Final Expense?",
    description:
      "Learn how final expense coverage works and when it makes sense for a family.",
  },
  {
    title: "Building a Family Legacy",
    description:
      "See how life insurance can support protection, transfer of wealth, and long-range planning.",
  },
];

export function ResourceGrid() {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {resources.map((item) => (
        <Card
          key={item.title}
          className="group hover:-translate-y-2 hover:border-yellow-300/25"
        >
          <CardContent>
            <BookOpen className="mb-4 h-5 w-5 text-yellow-200" />
            <h3 className="text-lg font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-white/68">
              {item.description}
            </p>
            <a
              href="/contact"
              className="mt-5 inline-flex items-center text-sm text-yellow-200"
            >
              Open resource <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}