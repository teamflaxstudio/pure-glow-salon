import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { heroImages, pricing, services, stats, testimonials } from "@/data/site";
import { SectionHeading } from "@/components/site/section-heading";
import { ServiceCard } from "@/components/site/service-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <>
      <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-foreground text-background">
        <Image
          src={heroImages.home}
          alt="PureGlow luxury salon interior"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,16,14,0.92),rgba(18,16,14,0.52),rgba(18,16,14,0.22))]" />
        <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center px-5 py-20 lg:px-8">
          <div className="max-w-3xl reveal">
            <Badge className="mb-6 bg-primary text-primary-foreground">
              Luxury beauty house
            </Badge>
            <h1 className="font-serif text-5xl font-semibold leading-[0.95] text-balance md:text-7xl lg:text-8xl">
              Glow like it was designed for you.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-background/78">
              PureGlow Salon crafts luminous hair, refined makeup, restorative
              skincare, and spa rituals with a fashion-forward finish.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/book-appointment">
                  Book Appointment <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-background/35 bg-background/10 text-background hover:bg-background/20"
              >
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="luxury-section">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-3">
            {stats.map(([value, label]) => (
              <Card key={label} className="bg-card/80 p-8 text-center">
                <p className="font-serif text-5xl font-semibold text-primary">
                  {value}
                </p>
                <p className="mt-2 text-sm uppercase tracking-[0.18em] text-muted-foreground">
                  {label}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="luxury-section bg-white">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Signature services"
            title="Every appointment feels precise, personal, and camera-ready."
            description="Choose from high-end hair, makeup, skincare, nail, and spa services designed for everyday polish and major moments."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="luxury-section">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            align="left"
            eyebrow="PureGlow method"
            title="Quiet luxury, expert hands, lasting glow."
            description="Our artists blend consultation-led service with refined rituals, premium formulas, and a calm studio atmosphere."
          />
          <Card className="overflow-hidden bg-foreground text-background">
            <CardContent className="p-8 md:p-10">
              <p className="font-serif text-4xl font-semibold">
                Signature Packages
              </p>
              <Separator className="my-7 bg-background/20" />
              <div className="space-y-5">
                {pricing
                  .flatMap((group) => group.items)
                  .filter((item) => item.featured)
                  .map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-6"
                    >
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-background/60">
                          PureGlow recommended
                        </p>
                      </div>
                      <p className="font-serif text-2xl text-primary">
                        {item.price}
                      </p>
                    </div>
                  ))}
              </div>
              <Button asChild className="mt-8">
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="luxury-section bg-white">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Client love"
            title="The glow is personal. The reviews are radiant."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <Card key={item.name} className="p-6">
                <div className="mb-5 flex text-primary">
                  {Array.from({ length: item.rating }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="leading-7 text-muted-foreground">“{item.quote}”</p>
                <p className="mt-6 font-serif text-xl font-semibold">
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
