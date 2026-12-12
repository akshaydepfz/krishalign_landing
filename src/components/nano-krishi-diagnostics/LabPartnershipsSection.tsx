import Link from "next/link";
import { nanoKrishiAudiences } from "@/lib/nanoKrishiDiagnostics";
import { routes } from "@/lib/routes";

export function LabPartnershipsSection() {
  return (
    <section
      id="lab-partnerships"
      className="py-section-md lg:py-section-lg bg-surface-container-low border-t border-outline-variant scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Diagnostic Ecosystem Reach
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Who Nano Krishi Supports
          </h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0 m-0">
          {nanoKrishiAudiences.map((audience) => (
            <li
              key={audience.title}
              className="bg-surface border border-outline-variant rounded-DEFAULT p-5 flex flex-col gap-2"
            >
              <h3 className="font-headline text-title-md text-primary">
                {audience.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {audience.description}
              </p>
            </li>
          ))}
        </ul>
        <div className="bg-primary text-on-primary rounded-md p-10 lg:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary">
              Better Understanding. Better-Informed Agriculture.
            </h3>
            <p className="font-body text-body-md text-on-surface-dark">
              Partner with Nano Krishi Laboratories for regional lab networks, FPO
              testing drives, or diagnostic technology collaboration.
            </p>
          </div>
          <Link
            href={routes.innovationLabEnquiries}
            className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change shrink-0"
          >
            Laboratory Partnerships
          </Link>
        </div>
      </div>
    </section>
  );
}