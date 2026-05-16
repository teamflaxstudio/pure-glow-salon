type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={align === "center" ? "editorial-kicker justify-center" : "editorial-kicker"}>
        {eyebrow}
      </p>
      <h1 className="font-serif text-4xl font-semibold leading-tight text-balance md:text-6xl">
        {title}
      </h1>
      {description ? (
        <p className="mt-5 text-base leading-8 text-muted-foreground md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
