import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

export function GlobalVisionClosingSection() {
  return (
    <section className="relative bg-surface-dark text-on-primary overflow-hidden">
      <RemoteImage
        src={images.hiddenHunger}
        alt="Agricultural landscapes and fresh food"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-surface-dark/95 via-surface-dark/80 to-surface-dark/45" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <h2 className="font-headline text-display-lg-mobile lg:text-display-xl text-on-primary">
          Better Agriculture.
          <br />
          Better Food.
          <br />A Better Future.
        </h2>
        <Link
          href={routes.farmingEcosystem}
          className="px-7 py-4 rounded-sm bg-accent text-on-accent font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change shrink-0"
        >
          Explore KrishAlign
        </Link>
      </div>
    </section>
  );
}