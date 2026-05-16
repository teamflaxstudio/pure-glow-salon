import { Star } from "lucide-react";
import { stats, testimonials } from "@/data/site";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";

export default function TestimonialsPage() {
  return (
    <section className="luxury-section">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Testimonials"
          title="Clients come for beauty. They return for how PureGlow feels."
          description="A premium salon demo needs social proof with polish, warmth, and enough specificity to feel believable."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.name} className="p-8">
              <div className="mb-6 flex text-primary">
                {Array.from({ length: item.rating }).map((_, index) => (
                  <Star key={index} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="text-lg leading-8 text-muted-foreground">“{item.quote}”</p>
              <p className="mt-8 font-serif text-2xl font-semibold">{item.name}</p>
              <p className="text-sm text-primary">{item.role}</p>
            </Card>
          ))}
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {stats.map(([value, label]) => (
            <Card key={label} className="bg-foreground p-8 text-center text-background">
              <p className="font-serif text-5xl font-semibold text-primary">{value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.18em] text-background/65">{label}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
