import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

const technicianWorkflow = [
  "Log barcoded sample IDs in the field",
  "Capture technician observations and clinic notes",
  "Publish verified soil and leaf reports digitally",
] as const;

const demoMetrics = [
  { label: "Soil pH", value: "6.8" },
  { label: "Organic Carbon", value: "Balanced" },
  { label: "Advisor Sync", value: "Connected" },
] as const;

export function TechnicianAppSection() {
  return (
    <section
      id="technician-app"
      className="py-section-md lg:py-section-lg bg-primary text-on-primary scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <span className="font-label text-label-md uppercase tracking-widest text-accent">
            Nano Krishi Technician App
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary">
            Scientific Information. Digitally Accessible.
          </h2>
          <p className="font-body text-body-md text-on-surface-dark">
            Technicians log sample IDs, capture field observations, and publish
            verified soil and leaf reports straight to the KrishAlign Farmer and
            Advisor apps.
          </p>
          <ul className="flex flex-col gap-2">
            {technicianWorkflow.map((step) => (
              <li
                key={step}
                className="font-body text-body-sm bg-surface-dark/50 rounded-sm px-4 py-2.5"
              >
                {step}
              </li>
            ))}
          </ul>
          <DemoReportPanel />
          <Link
            href={routes.farmerAdvisorApps}
            className="inline-flex w-fit font-label text-label-md text-accent underline-offset-2 hover:underline"
          >
            View Farmer & Advisor applications
          </Link>
        </div>
        <RemoteImage
          src={images.nanoKrishiReport}
          alt="Illustrative demo soil report on mobile device"
          width={720}
          height={380}
          className="lg:col-span-6 w-full h-[320px] lg:h-[380px] object-cover rounded-md border border-outline/40"
        />
      </div>
    </section>
  );
}

function DemoReportPanel() {
  return (
    <div className="bg-surface-dark border border-outline/40 rounded-md p-6 flex flex-col gap-3">
      <span className="font-label text-label-md uppercase tracking-widest text-accent">
        Illustrative Demo Soil Report
      </span>
      <ul
        className="grid grid-cols-3 gap-3 text-body-sm list-none p-0 m-0"
        aria-label="Demo soil report metrics"
      >
        {demoMetrics.map((metric) => (
          <li key={metric.label}>
            <span className="block font-label text-label-sm text-on-surface-dark">
              {metric.label}
            </span>
            <span className="font-headline text-title-md text-on-primary">
              {metric.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}