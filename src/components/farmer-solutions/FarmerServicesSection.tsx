const services = [
  {
    num: "01",
    title: "Farm Assessment",
    body: "Understanding individual farm conditions and requirements.",
    highlighted: false,
  },
  {
    num: "02",
    title: "Soil Testing",
    body: "Supporting informed decisions through soil analysis.",
    highlighted: false,
  },
  {
    num: "03",
    title: "Water Testing",
    body: "Understanding agricultural water quality.",
    highlighted: false,
  },
  {
    num: "04",
    title: "Plant & Leaf Testing",
    body: "Supporting crop nutrition and health assessment.",
    highlighted: false,
  },
  {
    num: "05",
    title: "Expert Crop Advisory",
    body: "Access to professional agricultural knowledge.",
    highlighted: false,
  },
  {
    num: "06",
    title: "Fertilizers & Nutrition",
    body: "Quality-focused agricultural nutrition products.",
    highlighted: false,
  },
  {
    num: "07",
    title: "Crop Protection",
    body: "Responsible insecticide, fungicide and herbicide solutions.",
    highlighted: false,
  },
  {
    num: "08",
    title: "Biological Products",
    body: "Science-informed biological and nature-inspired products.",
    highlighted: false,
  },
  {
    num: "09",
    title: "AI Drone Services",
    body: "Intelligent crop monitoring and precision capabilities.",
    highlighted: false,
  },
  {
    num: "10",
    title: "Digital Farmer App",
    body: "Connecting farmers with services and support.",
    highlighted: false,
  },
  {
    num: "11",
    title: "Harvest & Quality Support",
    body: "Understanding crop quality and market standards.",
    highlighted: false,
  },
  {
    num: "12",
    title: "Market Connectivity",
    body: "Connecting produce with food businesses and consumers.",
    highlighted: true,
  },
] as const;

export function FarmerServicesSection() {
  return (
    <section
      id="farmer-services"
      className="py-section-md lg:py-section-lg bg-surface"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            12 Integrated Services
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Our Complete Farmer Services
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service) => (
            <div
              key={service.num}
              className={
                service.highlighted
                  ? "bg-primary text-on-primary rounded-DEFAULT p-5"
                  : "bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5"
              }
            >
              <span
                className={`font-label text-label-md ${service.highlighted ? "text-accent" : "text-warning"}`}
              >
                {service.num}
              </span>
              <h3
                className={`font-headline text-title-md mt-1 ${service.highlighted ? "text-on-primary" : "text-primary"}`}
              >
                {service.title}
              </h3>
              <p
                className={`font-body text-body-sm mt-1 ${service.highlighted ? "text-on-surface-dark" : "text-on-surface-variant"}`}
              >
                {service.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}