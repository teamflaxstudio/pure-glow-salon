import Link from "next/link";
import { services } from "@/data/site";
import { SectionHeading } from "@/components/site/section-heading";
import { ServiceCard } from "@/components/site/service-card";
import { Button } from "@/components/ui/button";

export default function ServicesPage() {
  return (
    <section className="luxury-section">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Services"
          title="Salon, spa, and beauty services with a premium editorial finish."
          description="From soft bridal glam to glossy hair transformations, PureGlow creates thoughtful beauty experiences for everyday elegance and unforgettable events."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/book-appointment">Reserve Your Service</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
