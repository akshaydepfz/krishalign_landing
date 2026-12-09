import Link from "next/link";
import { routes } from "@/lib/routes";

const benefits = [
  { title: "Productive Agriculture", titleClass: "font-headline text-title-md text-primary" },
  { title: "Better-Informed Decisions", titleClass: "font-headline text-title-md text-primary" },
  { title: "Responsible Input Use", titleClass: "font-headline text-title-md text-primary" },
  {
    title: "Stronger Livelihood Opportunities",
    titleClass: "font-headline text-body-md font-semibold text-primary",
  },
] as const;

export function BenefitsClosingSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((item) => (
            <div
              key={item.title}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-6"
            >
              <h3 className={item.titleClass}>{item.title}</h3>
            </div>
          ))}
        </div>

        <div className="bg-primary text-on-primary rounded-md p-10 lg:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary">
            More Than Agricultural Inputs.
            <br />A Complete Agricultural Ecosystem.
          </h2>
          <Link
            href={routes.farmerSolutions}
            className="px-6 py-3.5 rounded-sm bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change shrink-0"
          >
            Discover Farmer Solutions
          </Link>
        </div>
      </div>
    </section>
  );
}