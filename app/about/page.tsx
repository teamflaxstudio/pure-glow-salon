import Image from "next/image";
import { Gem, Heart, type LucideIcon, Sparkles } from "lucide-react";
import { heroImages, stats } from "@/data/site";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";

export default function AboutPage() {
  const values: { Icon: LucideIcon; title: string; copy: string }[] = [
    {
      Icon: Sparkles,
      title: "Polished Craft",
      copy: "Precision hair, makeup, spa, and skincare work with a fashion-informed eye.",
    },
    {
      Icon: Heart,
      title: "Personal Rituals",
      copy: "Every appointment is tailored to your mood, event, texture, skin, and schedule.",
    },
    {
      Icon: Gem,
      title: "Premium Finish",
      copy: "Soft lighting, luxury formulas, refined styling, and a calm boutique pace.",
    },
  ];

  return (
    <>
      <section className="luxury-section">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            align="left"
            eyebrow="About PureGlow"
            title="A beauty salon designed around calm, confidence, and luminous detail."
            description="PureGlow is a premium studio where modern beauty craft meets restorative ritual. Every service begins with thoughtful consultation and ends with a finish that feels effortless, elevated, and completely personal."
          />
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <Image
              src={heroImages.about}
              alt="PureGlow salon artist styling hair"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="luxury-section bg-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-3">
            {values.map(({ Icon, title, copy }) => (
              <Card key={title} className="p-8">
                <Icon className="h-8 w-8 text-primary" />
                <h2 className="mt-6 font-serif text-3xl font-semibold">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{copy}</p>
              </Card>
            ))}
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {stats.map(([value, label]) => (
              <Card key={label} className="p-8 text-center">
                <p className="font-serif text-5xl font-semibold text-primary">{value}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
