import { wellnessPortfolioLines } from "@/lib/krishalignWellness";

export function WellnessPortfolioSection() {
  return (
    <section
      id="wellness-portfolio"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Complete Wellness Portfolio
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Nature-Inspired Food. Modern Nutritional Possibilities.
          </h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
          {wellnessPortfolioLines.map((line) => (
            <li
              key={line.title}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5 flex flex-col gap-3"
            >
              <span className="font-label text-label-sm uppercase tracking-widest text-warning">
                {line.eyebrow}
              </span>
              <h3 className="font-headline text-title-md text-primary">{line.title}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {line.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}