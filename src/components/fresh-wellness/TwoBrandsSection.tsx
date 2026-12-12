import { RemoteImage } from "@/components/RemoteImage";
import { freshPortfolioItems } from "@/lib/freshWellness";
import { images } from "@/lib/images";

export function TwoBrandsSection() {
  return (
    <section
      id="two-brands"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <article className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-8 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              KrishAlign Fresh
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
              Freshness With Purpose.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Seasonal fruits, vegetables, grains, and pulses sourced from
              participating growers with clear harvest origin.
            </p>
          </article>
          <article className="bg-primary text-on-primary rounded-DEFAULT p-8 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              KrishAlign Wellness
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary">
              Nutrition That Understands Your Needs.
            </h2>
            <p className="font-body text-body-md text-on-surface-dark">
              Thoughtfully curated whole-grain, millet, and plant-forward foods
              designed for nutritional transparency and everyday dietary balance.
            </p>
          </article>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <RemoteImage
              src={images.harvest}
              alt="Traceable harvest and nutrient-forward food staples"
              width={600}
              height={420}
              className="w-full h-[280px] lg:h-[420px] object-cover rounded-md border border-outline-variant"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="font-label text-label-md uppercase tracking-widest text-warning">
                Food Portfolio
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
                Traceable Harvests & Nutrient-Forward Staples
              </h2>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0 m-0">
              {freshPortfolioItems.map((item) => (
                <li
                  key={item.title}
                  className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5 flex flex-col gap-2"
                >
                  <h3 className="font-headline text-title-md text-primary">{item.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}