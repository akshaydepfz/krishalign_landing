import Link from "next/link";
import { routes } from "@/lib/routes";

const capabilities = [
  {
    num: "01",
    title: "KrishAlign Agricultural Advisory",
    body: "Expert guidance and informed crop management.",
    href: routes.farmerSolutions,
    highlighted: false,
    titleClass: "font-headline text-body-md font-semibold text-primary mt-1",
  },
  {
    num: "02",
    title: "KrishAlign Agro Chem",
    body: "Crop protection products for responsible agricultural use.",
    href: routes.products,
    highlighted: false,
    titleClass: "font-headline text-title-md text-primary mt-1",
  },
  {
    num: "03",
    title: "Fertilizers & Crop Nutrition",
    body: "Agricultural nutrition products supporting crop requirements.",
    href: routes.products,
    highlighted: false,
    titleClass: "font-headline text-title-md text-primary mt-1",
  },
  {
    num: "04",
    title: "Biological Solutions",
    body: "Nature-inspired and science-informed biological products.",
    href: routes.products,
    highlighted: false,
    titleClass: "font-headline text-title-md text-primary mt-1",
  },
  {
    num: "05",
    title: "Nano Krishi Laboratories",
    body: "Agricultural testing and diagnostic services.",
    href: routes.innovation,
    highlighted: false,
    titleClass: "font-headline text-title-md text-primary mt-1",
  },
  {
    num: "06",
    title: "AI Drones & Precision",
    body: "Intelligent crop monitoring and targeted agricultural technology.",
    href: routes.digitalEcosystem,
    highlighted: false,
    titleClass: "font-headline text-title-md text-primary mt-1",
  },
  {
    num: "07",
    title: "Digital Agriculture",
    body: "Connected farmer and advisor applications.",
    href: routes.digitalEcosystem,
    highlighted: false,
    titleClass: "font-headline text-title-md text-primary mt-1",
  },
  {
    num: "08",
    title: "Market Connectivity",
    body: "Connecting agricultural produce with business and consumer opportunities.",
    href: routes.farmerSolutions,
    highlighted: true,
    titleClass: "font-headline text-title-md text-on-primary mt-1",
  },
] as const;

export function IntegratedApproachSection() {
  return (
    <section
      id="integrated-approach"
      className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Eight Capabilities
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            The KrishAlign Integrated Approach
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {capabilities.map((cap) => (
            <article
              key={cap.num}
              className={
                cap.highlighted
                  ? "bg-primary text-on-primary rounded-DEFAULT p-6 flex flex-col justify-between gap-4"
                  : "bg-surface border border-outline-variant rounded-DEFAULT p-6 flex flex-col justify-between gap-4"
              }
            >
              <div>
                <span
                  className={`font-label text-label-md ${cap.highlighted ? "text-accent" : "text-warning"}`}
                >
                  {cap.num}
                </span>
                <h3 className={cap.titleClass}>{cap.title}</h3>
                <p
                  className={`font-body text-body-sm mt-2 ${cap.highlighted ? "text-on-surface-dark" : "text-on-surface-variant"}`}
                >
                  {cap.body}
                </p>
              </div>
              <Link
                href={cap.href}
                className={`font-label text-label-md hover:underline ${cap.highlighted ? "text-accent" : "text-primary"}`}
              >
                Explore More →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}