import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function InternationalMarketsHeroSection() {
  return (
    <section className="relative bg-primary text-on-primary overflow-hidden">
      <RemoteImage
        src={images.ukResearch}
        alt="KrishAlign India and UK international market corridor"
        fill
        priority
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/80" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg min-h-[520px] flex items-center">
        <div className="max-w-3xl flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              Rooted in India. Built for Global Possibilities.
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Indian Roots. Global Ambitions.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            Connecting agricultural innovation and food technology with
            international business opportunities.
          </p>
          <Link
            href="#global-map"
            className="self-start px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
          >
            Geographic Footprint
          </Link>
        </div>
      </div>
    </section>
  );
}