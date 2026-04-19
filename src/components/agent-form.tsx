"use client";

import { useState } from "react";
import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function AgentForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Card className="rounded-[2rem] border border-yellow-300/10 bg-white/6">
      <CardContent>
        {!submitted ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="grid gap-4"
          >
            <Input placeholder="Full name" />
            <div className="grid gap-4 md:grid-cols-2">
              <Input placeholder="Phone" />
              <Input placeholder="Email" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Input placeholder="Licensed?" />
              <Input placeholder="Experience level" />
            </div>
            <Textarea placeholder="What are your goals?" />

            <Button
              type="submit"
              className="h-12 rounded-2xl bg-gradient-to-r from-yellow-300 to-yellow-500 text-black hover:opacity-90"
            >
              Apply to Work With Veluxe
            </Button>
          </form>
        ) : (
          <div className="rounded-3xl border border-purple-400/20 bg-purple-400/10 p-6">
            <Users className="h-8 w-8 text-yellow-200" />
            <h3 className="mt-4 text-2xl font-semibold">Application captured</h3>
            <p className="mt-3 text-sm leading-6 text-white/72">
              In the live version, this can tag the applicant inside your CRM,
              trigger follow-up, and route them to book an intro call.
            </p>

            <Button
              onClick={() => setSubmitted(false)}
              variant="outline"
              className="mt-5 border-yellow-300/20 text-yellow-100 hover:bg-purple-500/10"
            >
              Reset Form
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}