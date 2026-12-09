import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

const bentoLarge = [
  {
    image: images.digitalAg,
    alt: "Increasing global food demand",
    label: "01 — Demographic Scale",
    title: "Increasing Global Food Demand",
    description:
      "World population projected near 9.7–10 billion by 2050 (UN projections).",
    colSpan: "md:col-span-3",
    minH: "min-h-[320px]",
    padding: "p-7",
    titleClass: "text-headline-sm",
    showDescription: true,
  },
  {
    image: images.impactFarmers,
    alt: "Farmer livelihood challenges",
    label: "02 — Rural Resilience",
    title: "Farmer Livelihood Challenges",
    description:
      "Rising input costs and fragmented market access strain farming families.",
    colSpan: "md:col-span-3",
    minH: "min-h-[320px]",
    padding: "p-7",
    titleClass: "text-headline-sm",
    showDescription: true,
  },
] as const;

const bentoSmall = [
  {
    image: images.soilDegradation,
    alt: "Soil and environmental degradation",
    label: "03 — Arable Land",
    title: "Soil & Environmental Degradation",
    colSpan: "md:col-span-2",
  },
  {
    image: images.hiddenHunger,
    alt: "Hidden hunger and malnutrition",
    label: "04 — Micronutrients",
    title: "Hidden Hunger & Malnutrition",
    colSpan: "md:col-span-2",
  },
  {
    image: images.cropNutrition,
    alt: "Climate-resilient food production",
    label: "05 — Adaptation",
    title: "Climate-Resilient Production",
    colSpan: "md:col-span-2",
  },
] as const;

function BentoPanel({
  image,
  alt,
  label,
  title,
  description,
  colSpan,
  minH,
  padding,
  titleClass,
  showDescription,
  gradient = "from-surface-dark/95 via-surface-dark/70 to-surface-dark/20",
}: {
  image: string;
  alt: string;
  label: string;
  title: string;
  description?: string;
  colSpan: string;
  minH: string;
  padding: string;
  titleClass: string;
  showDescription: boolean;
  gradient?: string;
}) {
  return (
    <article
      className={`${colSpan} relative rounded-md overflow-hidden ${minH} flex items-end bg-surface-dark text-on-primary isolate`}
    >
      <RemoteImage src={image} alt={alt} fill className="object-cover" />
      <div className={`absolute inset-0 bg-gradient-to-t ${gradient}`} />
      <div className={`relative ${padding} flex flex-col gap-1.5`}>
        <span className="font-label text-label-md text-tertiary-container">
          {label}
        </span>
        <h3 className={`font-headline ${titleClass} text-on-primary`}>
          {title}
        </h3>
        {showDescription && description ? (
          <p className="font-body text-body-sm text-on-surface-dark">
            {description}
          </p>
        ) : null}
      </div>
    </article>
  );
}

export function GlobalFoodChallengeSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-12 max-w-3xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Global Context
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
            Feeding Nearly 10 Billion People Requires a New Perspective.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {bentoLarge.map((item) => (
            <BentoPanel
              key={item.title}
              {...item}
              minH={item.minH}
              padding={item.padding}
              titleClass={item.titleClass}
              showDescription={item.showDescription}
            />
          ))}
          {bentoSmall.map((item) => (
            <BentoPanel
              key={item.title}
              image={item.image}
              alt={item.alt}
              label={item.label}
              title={item.title}
              colSpan={item.colSpan}
              minH="min-h-[300px]"
              padding="p-6"
              titleClass="text-title-lg"
              showDescription={false}
              gradient="from-surface-dark/95 via-surface-dark/75 to-surface-dark/25"
            />
          ))}
        </div>
      </div>
    </section>
  );
}