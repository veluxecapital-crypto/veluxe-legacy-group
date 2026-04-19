import { Briefcase, CalendarDays, Mail, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const contactItems = [
  {
    title: "Call Veluxe",
    body: "Use this route for direct phone support or consultation requests.",
    icon: Phone,
    action: "(555) 000-0000",
  },
  {
    title: "Email Veluxe",
    body: "Use this path for questions, support, and follow-up requests.",
    icon: Mail,
    action: "info@veluxelegacygroup.com",
  },
  {
    title: "Book a Consultation",
    body: "This routes visitors to your scheduling page or booking system.",
    icon: CalendarDays,
    action: "Book now",
  },
  {
    title: "Agent Portal",
    body: "This can later route to your CRM, academy, or private tools area.",
    icon: Briefcase,
    action: "Open portal",
  },
];

export function ContactGrid() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {contactItems.map((item) => {
        const Icon = item.icon;

        return (
          <Card
            key={item.title}
            className="group hover:-translate-y-2 hover:border-yellow-300/25"
          >
            <CardContent>
              <div className="mb-4 inline-flex rounded-2xl border border-yellow-300/15 bg-yellow-300/10 p-3 text-yellow-200">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="text-lg font-semibold text-white">{item.title}</h3>

              <p className="mt-3 text-sm leading-6 text-white/68">
                {item.body}
              </p>

              <div className="mt-5 break-all text-sm text-yellow-200">
                {item.action}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}