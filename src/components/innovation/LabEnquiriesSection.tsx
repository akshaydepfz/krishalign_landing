import Link from "next/link";
import { routes } from "@/lib/routes";

const benefits = [
  {
    title: "Better Understanding of Soil",
    titleClass: "font-headline text-title-md text-primary",
  },
  {
    title: "Informed Crop Nutrition",
    titleClass: "font-headline text-title-md text-primary",
  },
  {
    title: "Early Awareness of Crop Problems",
    titleClass: "font-headline text-body-md font-semibold text-primary",
  },
  {
    title: "Responsible Agricultural Decisions",
    titleClass: "font-headline text-body-md font-semibold text-primary",
  },
] as const;

export function LabEnquiriesSection() {
  return (
    <section
      id="lab-enquiries"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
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

        <div className="bg-surface-container-low border border-outline-variant rounded-md p-8 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Laboratory Enquiries
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary mt-1">
              Better Understanding. Better Farming.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={routes.farmerJoin}
              className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
            >
              Request Agricultural Testing
            </Link>
            <Link
              href={routes.founderConnect}
              className="px-6 py-3.5 rounded-sm border border-primary text-primary font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
            >
              Explore Laboratory Partnerships
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}