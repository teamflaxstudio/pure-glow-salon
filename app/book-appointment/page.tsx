import Image from "next/image";
import { AppointmentForm } from "@/components/site/appointment-form";
import { SectionHeading } from "@/components/site/section-heading";
import { heroImages } from "@/data/site";

export default function BookAppointmentPage() {
  return (
    <section className="luxury-section">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            align="left"
            eyebrow="Book appointment"
            title="Reserve a beauty session tailored to your glow."
            description="Choose your service, preferred time, and any details that help our artists prepare the right experience."
          />
          <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src={heroImages.booking}
              alt="PureGlow salon appointment"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <AppointmentForm />
      </div>
    </section>
  );
}
