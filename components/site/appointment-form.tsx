"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { services } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <Card className="border-primary/30 bg-primary/10">
        <CardContent className="p-8 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-5 font-serif text-3xl font-semibold">Your glow session is penciled in.</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">
            This is a demo confirmation. In a production build, this form can connect
            to email, CRM, or booking software.
          </p>
          <Button className="mt-7" onClick={() => setSubmitted(false)}>
            Book Another
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card/95 shadow-[0_30px_90px_rgba(17,17,17,0.12)]">
      <CardContent className="p-6 md:p-8">
        <form
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Full Name">
              <Input required placeholder="Sophia Laurent" />
            </Field>
            <Field label="Email">
              <Input required type="email" placeholder="sophia@email.com" />
            </Field>
            <Field label="Phone">
              <Input required type="tel" placeholder="+1 555 0123" />
            </Field>
            <Field label="Service">
              <Select required>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a service" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service.title} value={service.title}>
                      {service.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Preferred Date">
              <Input required type="date" />
            </Field>
            <Field label="Preferred Time">
              <Input required type="time" />
            </Field>
          </div>
          <Field label="Stylist Preference">
            <Input placeholder="Optional stylist or artist name" />
          </Field>
          <Field label="Notes">
            <Textarea placeholder="Tell us about your event, hair goals, skin focus, or timing needs." />
          </Field>
          <Button size="lg" className="w-full md:w-auto">
            Request Appointment
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}
