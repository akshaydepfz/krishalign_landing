const services = [
  {
    num: "01",
    title: "Soil Health Testing",
    badge: "Core Service",
    badgeClass:
      "inline-flex w-fit px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm",
  },
  {
    num: "02",
    title: "Agricultural Water Quality Testing",
    badge: "Core Service",
    badgeClass:
      "inline-flex w-fit px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm",
  },
  {
    num: "03",
    title: "Plant & Leaf Analysis",
    badge: "Core Service",
    badgeClass:
      "inline-flex w-fit px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm",
  },
  {
    num: "04",
    title: "Crop Nutrition Assessment",
    badge: "Advisory Linked",
    badgeClass:
      "inline-flex w-fit px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm",
  },
  {
    num: "05",
    title: "Plant Disease Diagnostics",
    badge: "Planned Capability",
    badgeClass:
      "inline-flex w-fit px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary-container font-label text-label-sm",
  },
  {
    num: "06",
    title: "Rapid Diagnostic Technologies",
    badge: "R&D Pipeline",
    badgeClass:
      "inline-flex w-fit px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary-container font-label text-label-sm",
  },
] as const;

export function DiagnosticServicesSection() {
  return (
    <section
      id="diagnostic-services"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Diagnostic Capabilities
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Our Diagnostic Services
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.num}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-6 flex flex-col justify-between gap-3"
            >
              <div>
                <span className="font-label text-label-md text-warning">
                  {service.num}
                </span>
                <h3 className="font-headline text-title-md text-primary mt-1">
                  {service.title}
                </h3>
              </div>
              <span className={service.badgeClass}>{service.badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}