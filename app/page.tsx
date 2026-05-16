import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Scissors, Sparkles, Star } from "lucide-react";
import { gallery, heroImages, pricing, services, stats, testimonials } from "@/data/site";
import { SectionHeading } from "@/components/site/section-heading";
import { ServiceCard } from "@/components/site/service-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  const featuredPackages = pricing
    .flatMap((group) => group.items)
    .filter((item) => item.featured);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-foreground text-background">
        <div className="absolute inset-0">
          <Image
            src={heroImages.home}
            alt="PureGlow luxury salon interior"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_28%,rgba(192,147,79,0.34),transparent_28%),linear-gradient(100deg,rgba(20,15,12,0.98)_0%,rgba(20,15,12,0.86)_43%,rgba(20,15,12,0.32)_100%)]" />
        </div>

        <div className="relative mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-7xl gap-12 px-5 py-14 lg:grid-cols-[1fr_0.82fr] lg:items-center lg:px-8">
          <div className="reveal max-w-3xl">
            <p className="editorial-kicker">New York beauty atelier</p>
            <h1 className="mt-7 font-serif text-6xl font-semibold leading-[0.88] text-balance md:text-8xl lg:text-9xl">
              PureGlow Salon
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-background/76">
              Luminous hair, soft sculpted makeup, restorative skincare, and spa
              rituals shaped with calm precision and a fashion-house eye.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/book-appointment">
                  Book Appointment <CalendarDays className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-background/35 bg-background/10 text-background hover:bg-background/20"
              >
                <Link href="/gallery">
                  View Gallery <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative ml-auto max-w-md">
              <div className="absolute -left-12 top-14 z-10 w-44 border border-primary/40 bg-background/95 p-5 text-foreground soft-shadow">
                <Sparkles className="h-5 w-5 text-primary" />
                <p className="mt-4 font-serif text-3xl font-semibold leading-none">
                  4.9
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Client rating
                </p>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-full border border-primary/35 p-3">
                <Image
                  src={services[1].image}
                  alt="Editorial salon makeup finish"
                  fill
                  sizes="420px"
                  className="rounded-t-full object-cover p-3"
                />
              </div>
              <div className="absolute -bottom-7 right-10 border border-background/15 bg-background/12 px-7 py-4 backdrop-blur-xl">
                <p className="text-xs uppercase tracking-[0.22em] text-background/70">
                  Hair • Makeup • Spa • Skin
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-foreground/10 bg-background/70 px-5 py-8 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {stats.map(([value, label]) => (
            <div key={label} className="flex items-end gap-5">
              <p className="font-serif text-6xl font-semibold leading-none text-primary">
                {value}
              </p>
              <p className="pb-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="luxury-section">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <SectionHeading
              align="left"
              eyebrow="Signature services"
              title="An edited menu for glow, polish, and ceremony."
              description="Each service is consultation-led, product-rich, and styled to feel elevated without losing softness."
            />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {["Hair", "Makeup", "Skin", "Spa"].map((item) => (
                <div
                  key={item}
                  className="grid aspect-square place-items-center border border-foreground/10 bg-white/45 text-center"
                >
                  <div>
                    <Scissors className="mx-auto h-5 w-5 text-primary" />
                    <p className="mt-3 font-serif text-2xl font-semibold">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="luxury-section bg-foreground text-background">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="grid grid-cols-2 gap-4">
            {gallery.slice(0, 4).map((item, index) => (
              <div
                key={item.title}
                className={`relative overflow-hidden ${index % 2 ? "mt-10 aspect-[4/5]" : "aspect-[4/5]"}`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <div>
            <p className="editorial-kicker">Portfolio mood</p>
            <h2 className="mt-6 font-serif text-5xl font-semibold leading-tight md:text-7xl">
              Beauty that looks expensive, never overdone.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-8 text-background/68">
              A gallery built for the client demo: hair color, bridal softness,
              glass-skin facials, polished nails, and spa calm.
            </p>
            <Button asChild className="mt-8">
              <Link href="/gallery">Open Gallery</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="luxury-section">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            align="left"
            eyebrow="Pricing"
            title="Signature packages with a polished premium rhythm."
            description="Simple, elegant pricing blocks make the demo feel ready for real salon conversations."
          />
          <Card className="grain-panel overflow-hidden border-foreground/10 bg-card/95 soft-shadow">
            <CardContent className="p-8 md:p-10">
              <div className="space-y-7">
                {featuredPackages.map((item) => (
                  <div key={item.name}>
                    <div className="flex items-center justify-between gap-6">
                      <div>
                        <Badge className="mb-3 bg-primary/15 text-foreground">
                          Signature
                        </Badge>
                        <p className="font-serif text-3xl font-semibold">
                          {item.name}
                        </p>
                      </div>
                      <p className="font-serif text-4xl font-semibold text-primary">
                        {item.price}
                      </p>
                    </div>
                    <Separator className="mt-7" />
                  </div>
                ))}
              </div>
              <Button asChild className="mt-8">
                <Link href="/pricing">View All Pricing</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="luxury-section bg-white">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Client love"
            title="Soft glam, glossy color, calmer skin, better mornings."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <Card key={item.name} className="border-foreground/10 bg-background/70 p-8">
                <div className="mb-6 flex text-primary">
                  {Array.from({ length: item.rating }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-lg leading-8 text-muted-foreground">
                  “{item.quote}”
                </p>
                <p className="mt-8 font-serif text-2xl font-semibold">
                  {item.name}
                </p>
                <p className="text-sm text-primary">{item.role}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
