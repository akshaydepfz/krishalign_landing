import Link from "next/link";
import { MaterialIcon } from "@/components/MaterialIcon";
import { routes } from "@/lib/routes";

const applications = [
  {
    icon: "agriculture",
    title: "Farmer Services App",
    description: "Farm profiles, crop records, and KrishAlign service access.",
  },
  {
    icon: "support_agent",
    title: "Agricultural Advisory App",
    description: "Advisor-led recommendations linked to field intelligence.",
  },
  {
    icon: "science",
    title: "Laboratory Connectivity",
    description: "Digital pathways between Nano Krishi diagnostics and the field.",
  },
  {
    icon: "local_grocery_store",
    title: "Fresh Food Discovery",
    description: "KrishAlign Fresh product exploration for conscious buyers.",
  },
  {
    icon: "nutrition",
    title: "Nutritional Food Discovery",
    description: "Wellness-oriented nutrition information and product guidance.",
  },
  {
    icon: "local_shipping",
    title: "Delivery Services",
    description: "Last-mile connectivity for agricultural and nutrition products.",
  },
  {
    icon: "admin_panel_settings",
    title: "Enterprise & Partner Administration",
    description: "Operational tools for distributors, partners, and field teams.",
    wide: true,
  },
] as const;

export function DigitalAppsConnectedSection() {
  return (
    <section
      id="digital-apps"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Connected Applications
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Agriculture. Digitally Connected.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            A growing suite of KrishAlign applications designed to connect
            farmers, advisors, laboratories, products, and partners across the
            ecosystem.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {applications.map((app) => (
            <div
              key={app.title}
              className={`bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5 flex gap-4 ${"wide" in app && app.wide ? "lg:col-span-3" : ""}`}
            >
              <MaterialIcon
                name={app.icon}
                className="text-headline-md text-primary shrink-0"
              />
              <div>
                <h3 className="font-headline text-title-md text-primary">{app.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant mt-1">
                  {app.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="font-body text-body-sm text-on-surface-variant">
          See the full{" "}
          <Link
            href={routes.digitalEcosystem}
            className="text-primary underline-offset-2 hover:underline"
          >
            seven-application digital ecosystem
          </Link>{" "}
          or explore{" "}
          <Link href={routes.innovation} className="text-primary underline-offset-2 hover:underline">
            laboratory innovation
          </Link>{" "}
          and{" "}
          <Link
            href={routes.farmerSolutions}
            className="text-primary underline-offset-2 hover:underline"
          >
            farmer solutions
          </Link>
          .
        </p>
      </div>
    </section>
  );
}