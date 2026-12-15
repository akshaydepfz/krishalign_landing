import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

const panels = [
  {
    image: images.ourImpactFarmers,
    alt: "Farmers in sunlit green agricultural field",
    label: "01 — Livelihoods",
    title: "For Farmers",
    description:
      "Sustainable productivity and stronger livelihoods through scientific advisory and direct market linkages.",
  },
  {
    image: images.ourImpactConsumers,
    alt: "Family enjoying nutritious plant-forward food",
    label: "02 — Wellbeing",
    title: "For Consumers",
    description:
      "Quality food, complete origin transparency, and better everyday nutrition for families worldwide.",
  },
  {
    image: images.ourImpactPlanet,
    alt: "Regenerative agroforestry farmland from above",
    label: "03 — Stewardship",
    title: "For Our Planet",
    description:
      "Responsible agriculture, soil restoration, and measurable environmental sustainability.",
  },
] as const;

export function OurImpactSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Shared Value
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Our Impact
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {panels.map((panel) => (
            <article
              key={panel.label}
              className="relative rounded-md overflow-hidden min-h-[460px] flex items-end bg-surface-dark text-on-primary"
            >
              <RemoteImage
                src={panel.image}
                alt={panel.alt}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/95 via-surface-dark/70 to-surface-dark/20" />
              <div className="relative p-8 flex flex-col gap-2">
                <span className="font-label text-label-md uppercase tracking-widest text-tertiary-container">
                  {panel.label}
                </span>
                <h3 className="font-headline text-headline-md text-on-primary">
                  {panel.title}
                </h3>
                <p className="font-body text-body-md text-on-surface-dark">
                  {panel.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}