import { strategicSdgs } from "@/lib/sustainabilitySocialImpact";

export function SdgAlignmentSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-8">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-accent">
            Global Goals
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary">
            Strategic SDG Alignment
          </h2>
          <p className="font-body text-body-md text-on-surface-dark">
            KrishAlign programmes map to UN Sustainable Development Goals
            through agriculture, nutrition, and responsible food systems.
          </p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 list-none p-0 m-0">
          {strategicSdgs.map((goal) => (
            <li
              key={goal}
              className="font-body text-body-sm border border-on-primary/25 rounded-DEFAULT px-4 py-3 text-on-surface-dark"
            >
              {goal}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}