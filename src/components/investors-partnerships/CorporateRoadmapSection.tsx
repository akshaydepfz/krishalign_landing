import { corporateRoadmapPhases } from "@/lib/investorsPartnerships";

export function CorporateRoadmapSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Development Horizon
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Phased Corporate Roadmap.
          </h2>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5 list-none p-0 m-0">
          {corporateRoadmapPhases.map((phase, index) => (
            <li
              key={phase.title}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-3"
            >
              <span className="font-label text-label-sm uppercase tracking-widest text-warning">
                Phase {index + 1}
              </span>
              <h3 className="font-headline text-title-md text-primary">
                {phase.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {phase.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}