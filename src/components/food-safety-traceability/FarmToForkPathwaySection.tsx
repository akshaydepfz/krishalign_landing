import { farmToForkStages } from "@/lib/foodSafetyTraceability";

export function FarmToForkPathwaySection() {
  return (
    <section
      id="farm-to-fork-pathway"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Farm-to-Fork Pathway
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Six Visible Stages of Care.
          </h2>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 list-none p-0 m-0">
          {farmToForkStages.map((stage) => (
            <li
              key={stage.step}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-3"
            >
              <span className="font-label text-label-sm uppercase tracking-widest text-warning">
                {stage.step}
              </span>
              <h3 className="font-headline text-title-md text-primary">
                {stage.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {stage.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}