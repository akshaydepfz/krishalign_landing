const outlook = [
  {
    label: "Foundation",
    title: "Agricultural Roots in India",
    description:
      "Direct engagement with diverse cropping systems, smallholder realities, and regional agronomy.",
  },
  {
    label: "Research",
    title: "Education in the United Kingdom",
    description:
      "Postgraduate training at the University of Greenwich in sustainable agricultural development.",
  },
  {
    label: "Expansion",
    title: "International Business Ambitions",
    description:
      "Bridging Indian agricultural production with UK and global research and nutrition markets.",
  },
] as const;

export function InternationalOutlookSection() {
  return (
    <section className="py-section-md bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 md:grid-cols-3 gap-6">
        {outlook.map((item) => (
          <div
            key={item.title}
            className="bg-surface border border-outline-variant rounded-DEFAULT p-6"
          >
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              {item.label}
            </span>
            <h3 className="font-headline text-title-lg text-primary mt-2 mb-2">
              {item.title}
            </h3>
            <p className="font-body text-body-sm text-on-surface-variant">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}