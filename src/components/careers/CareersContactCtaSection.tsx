import Link from "next/link";
import { routes } from "@/lib/routes";

export function CareersContactCtaSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-t border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <p className="font-body text-body-md text-on-surface-variant max-w-xl">
          Current openings and fellowship announcements are shared through
          direct contact channels.
        </p>
        <Link
          href={routes.contact}
          className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change shrink-0"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}