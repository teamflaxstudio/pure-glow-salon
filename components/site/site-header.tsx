"use client";

import Link from "next/link";
import { Menu, Sparkles } from "lucide-react";
import { navLinks } from "@/data/site";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/80 backdrop-blur-2xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/45 bg-foreground text-primary">
            <Sparkles className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-serif text-2xl font-semibold leading-none">
              PureGlow
            </span>
            <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-muted-foreground">
              Salon
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-foreground/10 bg-white/35 p-1 shadow-sm lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button asChild>
            <Link href="/book-appointment">Book Appointment</Link>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent className="border-primary/20 bg-background">
            <SheetHeader>
              <SheetTitle>PureGlow Salon</SheetTitle>
            </SheetHeader>
            <nav className="mt-10 grid gap-4">
              {navLinks.map((link) => (
                <SheetClose asChild key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded-md px-2 py-3 font-serif text-2xl transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </SheetClose>
              ))}
              <SheetClose asChild>
                <Button asChild className="mt-4">
                  <Link href="/book-appointment">Book Appointment</Link>
                </Button>
              </SheetClose>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
