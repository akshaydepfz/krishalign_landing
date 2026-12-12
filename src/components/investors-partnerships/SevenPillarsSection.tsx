import {
  ecosystemValuePoints,
  sevenBusinessPillars,
} from "@/lib/investorsPartnerships";

export function SevenPillarsSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-12">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Integrated Portfolio
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Seven Interconnected Business Pillars.
          </h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
          {sevenBusinessPillars.map((pillar) => (
            <li
              key={pillar.number}
              className="bg-surface border border-outline-variant rounded-DEFAULT p-5 flex flex-col gap-2"
            >
              <span className="font-label text-label-sm uppercase tracking-widest text-warning">
                {pillar.number}
              </span>
              <h3 className="font-headline text-body-sm font-semibold text-primary">
                {pillar.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {pillar.description}
              </p>
            </li>
          ))}
        </ul>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0 m-0">
          {ecosystemValuePoints.map((point) => (
            <li
              key={point.title}
              className="bg-primary text-on-primary rounded-DEFAULT p-5 flex flex-col gap-2"
            >
              <h3 className="font-headline text-body-sm font-semibold text-on-primary">
                {point.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-dark">
                {point.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}