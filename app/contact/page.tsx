import Link from "next/link";
import { Camera, Mail, MapPin, Phone } from "lucide-react";
import { contact, hours } from "@/data/site";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ContactPage() {
  return (
    <section className="luxury-section">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Contact us"
          title="Step into a calmer kind of luxury."
          description="Reach PureGlow Salon for appointments, event beauty, bridal inquiries, and premium service consultations."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="p-8">
            <div className="space-y-5 text-sm leading-7 text-muted-foreground">
              <p className="flex gap-3"><MapPin className="h-5 w-5 text-primary" />{contact.address}</p>
              <p className="flex gap-3"><Phone className="h-5 w-5 text-primary" />{contact.phone}</p>
              <p className="flex gap-3"><Mail className="h-5 w-5 text-primary" />{contact.email}</p>
              <p className="flex gap-3"><Camera className="h-5 w-5 text-primary" />{contact.instagram}</p>
            </div>
            <div className="mt-9">
              <h2 className="font-serif text-3xl font-semibold">Opening Hours</h2>
              <div className="mt-5 space-y-3 text-sm text-muted-foreground">
                {hours.map(([day, time]) => (
                  <p key={day} className="flex justify-between gap-4">
                    <span>{day}</span>
                    <span>{time}</span>
                  </p>
                ))}
              </div>
            </div>
            <Button asChild className="mt-9">
              <Link href="/book-appointment">Book Appointment</Link>
            </Button>
          </Card>
          <Card className="overflow-hidden bg-foreground p-0 text-background">
            <div className="grid min-h-[420px] place-items-center bg-[radial-gradient(circle_at_20%_20%,rgba(183,135,63,0.34),transparent_28%),linear-gradient(135deg,#12100e,#2b2119)] p-8 text-center">
              <div>
                <p className="font-serif text-5xl font-semibold">PureGlow Salon</p>
                <p className="mx-auto mt-5 max-w-md text-background/70">
                  118 Aurora Avenue, tucked between boutique fashion houses and
                  quiet espresso bars in downtown New York.
                </p>
                <div className="mx-auto mt-8 h-44 max-w-lg rounded-lg border border-primary/35 bg-background/10 p-4 backdrop-blur">
                  <div className="h-full rounded-md border border-dashed border-primary/45" />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
