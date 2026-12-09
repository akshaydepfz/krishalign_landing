import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function GlobalAmbitionsSection() {
  return (
    <section className="py-section-md bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            International Outlook
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Global Ambitions
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Anchored by India&apos;s vast agricultural diversity and talent,
            KrishAlign is actively developing research collaborations and
            commercial readiness for the United Kingdom and wider international
            markets.
          </p>
        </div>
        <div className="lg:col-span-6 relative h-72">
          <RemoteImage
            src={images.ukResearch}
            alt="United Kingdom academic and botanical research collaboration"
            fill
            className="object-cover rounded-md border border-outline-variant"
          />
        </div>
      </div>
    </section>
  );
}