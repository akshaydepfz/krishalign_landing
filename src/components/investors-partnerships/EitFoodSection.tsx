import { eitFoodDisclaimer } from "@/lib/investorsPartnerships";

export function EitFoodSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="max-w-3xl flex flex-col gap-4">
        <span className="font-label text-label-md uppercase tracking-widest text-warning">
          European Innovation Ecosystem
        </span>
        <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
          Connecting With the Future of Food Innovation.
        </h2>
        <p className="font-body text-body-md text-on-surface-variant">
          {eitFoodDisclaimer}
        </p>
        </div>
      </div>
    </section>
  );
}