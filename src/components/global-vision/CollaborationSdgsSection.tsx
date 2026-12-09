const collaborations = [
  "EIT Food innovation ecosystem (ecosystem of interest)",
  "Agricultural research institutions",
  "International food technology organisations",
  "Vegetarian Society & The Vegan Society (approval placeholder)",
  "Sustainable agriculture & food distributor networks",
  "Technology and institutional investment partners",
] as const;

const sdgs = [
  "Zero Hunger",
  "Good Health & Wellbeing",
  "Economic Growth",
  "Innovation",
  "Responsible Production",
  "Climate Action & Life on Land",
] as const;

export function CollaborationSdgsSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 flex flex-col gap-5">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Global Trust & Collaboration
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Global Collaboration & Food Innovation
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            Areas of active interest and planned engagement. Official logos and
            certifications appear only where formal approval is confirmed.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {collaborations.map((item, index) => (
              <div
                key={item}
                className={`bg-surface-container-low border ${index === 3 ? "border-dashed border-outline" : "border-outline-variant"} rounded-DEFAULT p-4 font-body text-body-sm ${index === 3 ? "text-on-surface-variant" : "text-on-surface"}`}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5 bg-primary text-on-primary rounded-md p-8 flex flex-col justify-between gap-6">
          <div>
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              Sustainable Development
            </span>
            <h3 className="font-headline text-headline-sm text-on-primary mt-2">
              Strategic SDG Alignment
            </h3>
            <p className="font-body text-body-sm text-on-surface-dark mt-2">
              Does not imply official United Nations endorsement.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 font-body text-body-sm">
            {sdgs.map((sdg) => (
              <div key={sdg} className="bg-surface-dark p-3 rounded-sm">
                {sdg}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}