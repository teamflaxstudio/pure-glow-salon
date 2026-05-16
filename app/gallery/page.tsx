import Image from "next/image";
import { gallery } from "@/data/site";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const categories = ["All", ...Array.from(new Set(gallery.map((item) => item.category)))];

export default function GalleryPage() {
  return (
    <section className="luxury-section">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Gallery"
          title="Portfolio moments made for mirrors, cameras, and celebrations."
          description="A curated visual demo of hair color, bridal glam, skincare, nails, spa atmosphere, and editorial beauty finishing."
        />
        <Tabs defaultValue="All" className="mt-12">
          <TabsList className="mx-auto flex w-fit">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
            ))}
          </TabsList>
          {categories.map((category) => (
            <TabsContent key={category} value={category}>
              <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
                {gallery
                  .filter((item) => category === "All" || item.category === category)
                  .map((item, index) => (
                    <Card
                      key={item.title}
                      className="group mb-6 break-inside-avoid overflow-hidden border-foreground/10 bg-card soft-shadow"
                    >
                      <div
                        className={`relative overflow-hidden ${
                          index % 3 === 1 ? "aspect-square" : "aspect-[3/4]"
                        }`}
                      >
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                          <Badge className="mb-3">{item.category}</Badge>
                          <h2 className="font-serif text-2xl font-semibold">{item.title}</h2>
                        </div>
                      </div>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
