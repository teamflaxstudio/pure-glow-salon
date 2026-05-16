import Link from "next/link";
import { Camera, Mail, MapPin, Phone } from "lucide-react";
import { contact, hours, navLinks } from "@/data/site";
import { Separator } from "@/components/ui/separator";

export function SiteFooter() {
  return (
    <footer className="border-t border-primary/15 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-serif text-4xl font-semibold">PureGlow Salon</p>
            <p className="mt-4 max-w-md text-sm leading-7 text-background/70">
              A polished beauty house for luminous hair, refined makeup, restorative
              skincare, and quiet luxury rituals.
            </p>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Visit
            </p>
            <div className="space-y-3 text-sm text-background/75">
              <p className="flex gap-3"><MapPin className="h-4 w-4 text-primary" />{contact.address}</p>
              <p className="flex gap-3"><Phone className="h-4 w-4 text-primary" />{contact.phone}</p>
              <p className="flex gap-3"><Mail className="h-4 w-4 text-primary" />{contact.email}</p>
              <p className="flex gap-3"><Camera className="h-4 w-4 text-primary" />{contact.instagram}</p>
            </div>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Hours
            </p>
            <div className="space-y-3 text-sm text-background/75">
              {hours.map(([day, time]) => (
                <p key={day} className="flex justify-between gap-4">
                  <span>{day}</span>
                  <span>{time}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
        <Separator className="my-10 bg-background/15" />
        <div className="flex flex-col gap-5 text-sm text-background/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 PureGlow Salon. Client demo concept.</p>
          <div className="flex flex-wrap gap-4">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-primary">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
