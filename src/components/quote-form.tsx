"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Card className="rounded-[2rem] border border-yellow-300/10 bg-gradient-to-br from-[#1b1030]/60 to-black/60">
      <CardContent>
        {!submitted ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="grid gap-4"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Input placeholder="First name" />
              <Input placeholder="Last name" />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Input placeholder="Phone" />
              <Input placeholder="Email" />
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Input placeholder="State" />
              <Input placeholder="Age" />
              <Input placeholder="Coverage amount" />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Input placeholder="Smoker? (Yes / No)" />
              <Input placeholder="Main goal (family, mortgage, legacy)" />
            </div>

            <Textarea placeholder="Anything else you want us to know?" />

            <div className="rounded-2xl border border-yellow-300/15 bg-yellow-300/8 p-4 text-sm leading-6 text-white/70">
              By submitting this form, you are requesting follow-up about insurance
              options and next steps.
            </div>

            <Button
              type="submit"
              className="h-12 rounded-2xl bg-gradient-to-r from-yellow-300 to-yellow-500 text-black hover:opacity-90"
            >
              Submit Quote Request
            </Button>
          </form>
        ) : (
          <div className="rounded-3xl border border-green-400/20 bg-green-400/10 p-6">
            <CheckCircle2 className="h-8 w-8 text-green-300" />
            <h3 className="mt-4 text-2xl font-semibold">
              Quote request received
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/72">
              In the live version, this will send the lead into your CRM and route
              the visitor to the next step.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/contact">Book Consultation</Button>
              <Button
                onClick={() => setSubmitted(false)}
                variant="outline"
                className="border-yellow-300/20 text-yellow-100 hover:bg-purple-500/10"
              >
                Submit Another
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}