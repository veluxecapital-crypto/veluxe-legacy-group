import {
  Briefcase,
  Crown,
  HeartHandshake,
  Landmark,
  Shield,
  Users,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const coverageItems = [
  {
    title: "Term Life",
    description:
      "Affordable protection designed to cover income, family needs, and major responsibilities for a set period of time.",
    icon: Shield,
  },
  {
    title: "Whole Life",
    description:
      "Permanent coverage built for long-term protection, stability, and legacy-focused planning.",
    icon: Crown,
  },
  {
    title: "Indexed Universal Life",
    description:
      "Flexible permanent life insurance that can support protection goals and long-term wealth strategies.",
    icon: Landmark,
  },
  {
    title: "Final Expense",
    description:
      "Simple coverage designed to help loved ones handle end-of-life costs with dignity and less financial stress.",
    icon: HeartHandshake,
  },
  {
    title: "Mortgage Protection",
    description:
      "Coverage designed to help families stay in their home if the unexpected happens.",
    icon: Briefcase,
  },
  {
    title: "Children's Coverage",
    description:
      "Early protection solutions that can support future insurability and family planning.",
    icon: Users,
  },
];

export function CoverageGrid() {
  return (
    <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {coverageItems.map((item) => {
        const Icon = item.icon;

        return (
          <Card key={item.title}>
            <CardContent>
              <div className="mb-5 inline-flex rounded-xl bg-yellow-300/10 p-3 text-yellow-300">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/65">
                {item.description}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}