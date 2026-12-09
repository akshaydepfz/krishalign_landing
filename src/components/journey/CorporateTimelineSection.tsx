type TimelineCard = {
  dateLabel: string;
  title: string;
  description: string;
  variant?: "default" | "incorporation";
};

const rows: [TimelineCard, TimelineCard][] = [
  [
    {
      dateLabel: "[Date Placeholder — Phase 01]",
      title: "Agricultural Experience & Foundation",
      description:
        "Early field immersion in Indian farming communities and soil-crop dynamics.",
    },
    {
      dateLabel: "[Date Placeholder — Phase 02]",
      title: "Scientific Education in the United Kingdom",
      description:
        "Master's in Agriculture for Sustainable Development at the University of Greenwich, UK.",
    },
  ],
  [
    {
      dateLabel: "[Date Placeholder — Phase 03]",
      title: "Sustainable Agriculture Research",
      description:
        "Applied research into soil microbiology, balanced nutrition, and food systems resilience.",
    },
    {
      dateLabel: "[Date Placeholder — Phase 04]",
      title: "Development of the KrishAlign Farming Method",
      description:
        "Structuring Integrated Balanced Farming (IBF) principles for field validation.",
    },
  ],
  [
    {
      dateLabel: "[Date Placeholder — Incorporation]",
      title: "Establishment of KrishAlign Private Limited",
      description:
        "Formal corporate incorporation uniting agronomy, biotechnology, AI, and nutrition.",
      variant: "incorporation",
    },
    {
      dateLabel: "[Date Placeholder — Phase 06]",
      title: "Agricultural Technology & Digital Ecosystem",
      description:
        "Advancing AI drone workflows, Nano Krishi diagnostics, and connected farm software.",
    },
  ],
  [
    {
      dateLabel: "[Date Placeholder — Phase 07]",
      title: "Food & Nutrition Product Development",
      description:
        "Formulating KrishAlign Fresh, KrishAlign Wellness, and natural fruit-based sweeteners.",
    },
    {
      dateLabel: "[Date Placeholder — Phase 08]",
      title: "International Expansion Plans",
      description:
        "Preparing UK market entry, research partnerships, and global commercial distribution.",
    },
  ],
];

function TimelineCardBlock({ card }: { card: TimelineCard }) {
  if (card.variant === "incorporation") {
    return (
      <div className="bg-primary text-on-primary rounded-DEFAULT p-6">
        <span className="font-label text-label-md text-accent tabular-nums">
          {card.dateLabel}
        </span>
        <h3 className="font-headline text-title-lg text-on-primary mt-1">
          {card.title}
        </h3>
        <p className="font-body text-body-sm text-on-surface-dark mt-2">
          {card.description}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-6">
      <span className="font-label text-label-md text-warning tabular-nums">
        {card.dateLabel}
      </span>
      <h3 className="font-headline text-title-lg text-primary mt-1">
        {card.title}
      </h3>
      <p className="font-body text-body-sm text-on-surface-variant mt-2">
        {card.description}
      </p>
    </div>
  );
}

function TimelineDot({ incorporation }: { incorporation?: boolean }) {
  return (
    <div className="hidden lg:flex lg:col-span-2 justify-center">
      <span
        className={`w-4 h-4 rounded-full border-4 border-surface ${incorporation ? "bg-secondary" : "bg-accent"}`}
      />
    </div>
  );
}

export function CorporateTimelineSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Corporate Milestones
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Interactive Corporate Timeline
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            Dates marked as editable placeholders pending final corporate archive
            verification.
          </p>
        </div>

        <div className="relative border-l-2 border-accent ml-4 lg:ml-0 lg:border-l-0 space-y-8">
          {rows.map((pair, index) => (
            <div
              key={pair[0].dateLabel}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-5">
                <TimelineCardBlock card={pair[0]} />
              </div>
              <TimelineDot incorporation={index === 2} />
              <div className="lg:col-span-5">
                <TimelineCardBlock card={pair[1]} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}