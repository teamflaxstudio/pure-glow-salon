import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

type ServiceCardProps = {
  service: {
    title: string;
    category: string;
    price: string;
    image: string;
    description: string;
  };
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card className="group overflow-hidden bg-card/85 hover:-translate-y-1 hover:border-primary/35 hover:shadow-[0_24px_70px_rgba(17,17,17,0.12)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <CardContent className="p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <Badge variant="outline">{service.category}</Badge>
          <span className="text-sm font-semibold text-primary">{service.price}</span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-serif text-2xl font-semibold">{service.title}</h2>
          <ArrowUpRight className="mt-1 h-5 w-5 text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">{service.description}</p>
      </CardContent>
    </Card>
  );
}
