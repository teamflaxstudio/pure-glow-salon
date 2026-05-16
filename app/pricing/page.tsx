import Link from "next/link";
import { Check } from "lucide-react";
import { pricing } from "@/data/site";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function PricingPage() {
  return (
    <section className="luxury-section">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Pricing"
          title="Signature pricing for polished beauty days and restorative rituals."
          description="Transparent demo pricing for the most requested PureGlow services. Featured services are client favorites."
        />
        <Tabs defaultValue={pricing[0].category} className="mt-12">
          <TabsList className="mx-auto flex w-fit">
            {pricing.map((group) => (
              <TabsTrigger key={group.category} value={group.category}>
                {group.category}
              </TabsTrigger>
            ))}
          </TabsList>
          {pricing.map((group) => (
            <TabsContent key={group.category} value={group.category}>
              <div className="grid gap-6 md:grid-cols-3">
                {group.items.map((item) => (
                  <Card
                    key={item.name}
                    className={
                      item.featured
                        ? "grain-panel border-primary/70 bg-foreground text-background soft-shadow"
                        : "border-foreground/10 bg-card/80"
                    }
                  >
                    <CardContent className="p-7">
                      {item.featured ? (
                        <Badge className="bg-primary text-primary-foreground">
                          Most loved
                        </Badge>
                      ) : (
                        <Badge variant="outline">PureGlow</Badge>
                      )}
                      <h2 className="mt-6 min-h-16 font-serif text-3xl font-semibold">{item.name}</h2>
                      <p className="mt-5 font-serif text-5xl font-semibold text-primary">{item.price}</p>
                      <Separator className={item.featured ? "my-6 bg-background/20" : "my-6"} />
                      <div className={item.featured ? "space-y-3 text-sm text-background/70" : "space-y-3 text-sm text-muted-foreground"}>
                        {["Consultation-led service", "Luxury finish products", "Photo-ready styling"].map((feature) => (
                          <p key={feature} className="flex gap-3">
                            <Check className="h-4 w-4 text-primary" />
                            {feature}
                          </p>
                        ))}
                      </div>
                      <Button
                        asChild
                        className="mt-7 w-full"
                        variant={item.featured ? "default" : "outline"}
                      >
                        <Link href="/book-appointment">Book This</Link>
                      </Button>
                    </CardContent>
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
