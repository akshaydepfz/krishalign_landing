import Link from "next/link";
import { MaterialIcon } from "@/components/MaterialIcon";
import { RemoteImage } from "@/components/RemoteImage";
import { digitalApplications } from "@/lib/digitalApplications";
import { routes } from "@/lib/routes";

const adminDemoStats = [
  { label: "Connected Apps", value: "7" },
  { label: "Unified Data Layer", value: "Live" },
  { label: "Role-Based Access", value: "Demo" },
] as const;

export function SevenApplicationsSection() {
  return (
    <div className="flex flex-col">
      {digitalApplications.map((app, index) => {
        const reversed = index % 2 === 1;
        return (
          <section
            key={app.id}
            id={app.id}
            className={`py-section-md lg:py-section-lg scroll-mt-20 border-b border-outline-variant ${index % 2 === 0 ? "bg-surface" : "bg-surface-container-low"}`}
          >
            <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div
                className={`lg:col-span-6 flex flex-col gap-5 ${reversed ? "lg:order-2" : ""}`}
              >
                <span className="font-label text-label-md uppercase tracking-widest text-warning">
                  {app.eyebrow}
                </span>
                <h2
                  id={`${app.id}-heading`}
                  className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance"
                >
                  {app.title}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                  {app.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {app.features.map((feature) => (
                    <li
                      key={feature}
                      className="font-body text-body-sm bg-surface border border-outline-variant rounded-sm px-3 py-2"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
                {"administration" in app && app.administration === true ? (
                  <div className="grid grid-cols-3 gap-3 pt-1">
                    {adminDemoStats.map((stat) => (
                      <div
                        key={stat.label}
                        className="bg-primary text-on-primary rounded-sm p-3 flex flex-col gap-1"
                      >
                        <span className="font-label text-label-sm text-on-surface-dark">
                          {stat.label}
                        </span>
                        <span className="font-headline text-title-md text-on-primary">
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : null}
                <Link
                  href={
                    "exploreHref" in app
                      ? app.exploreHref
                      : routes.digitalEcosystemEarlyAccess
                  }
                  className="inline-flex items-center gap-1.5 font-label text-label-md text-primary hover:text-secondary transition-colors duration-state-change w-fit"
                >
                  <span>{app.exploreLabel}</span>
                  <MaterialIcon name="arrow_forward" className="text-body-md" />
                </Link>
              </div>
              <div className={reversed ? "lg:col-span-6 lg:order-1" : "lg:col-span-6"}>
                <RemoteImage
                  src={app.image}
                  alt={app.imageAlt}
                  width={720}
                  height={420}
                  className="w-full h-[280px] sm:h-[360px] lg:h-[420px] object-cover rounded-md border border-outline-variant"
                />
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}