import Link from "next/link";
import { routes } from "@/lib/routes";

export function InternationalMarketsActionSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <Link
          href={routes.globalVision}
          className="font-label text-label-lg text-primary underline underline-offset-4 hover:text-secondary transition-colors"
        >
          Explore Global Vision
        </Link>
        <Link
          href={routes.founderConnect}
          className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change shrink-0"
        >
          Partner With Us
        </Link>
      </div>
    </section>
  );
}