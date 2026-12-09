const roadmap = [
  { number: "01", title: "Agricultural Service Expansion", highlight: false },
  { number: "02", title: "Laboratory Network Development", highlight: false },
  { number: "03", title: "AI Drone Development", highlight: false },
  { number: "04", title: "Digital Agriculture Expansion", highlight: false },
  { number: "05", title: "Premium Food Production", highlight: false },
  {
    number: "06",
    title: "International Market Development",
    highlight: true,
  },
] as const;

export function FutureRoadmapSection() {
  return (
    <section className="py-section-md bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-10 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Strategic Horizon
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Future Roadmap
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {roadmap.map((item) => (
            <div
              key={item.number}
              className={
                item.highlight
                  ? "bg-primary text-on-primary rounded-DEFAULT p-5"
                  : "bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5"
              }
            >
              <span
                className={`font-label text-label-md ${item.highlight ? "text-accent" : "text-warning"}`}
              >
                {item.number}
              </span>
              <h3
                className={`font-headline text-title-md mt-2 ${item.highlight ? "text-on-primary" : "text-primary"}`}
              >
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}