import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

const gallery = [
  {
    src: images.heroFarmland,
    alt: "Agricultural fields",
    title: "Agricultural Fields & Sustainable Farming",
  },
  {
    src: images.soilLab,
    alt: "Crop research and scientific experimentation",
    title: "Crop Research & Scientific Experimentation",
  },
  {
    src: images.impactFarmers,
    alt: "Farmer engagement and plant nutrition",
    title: "Farmer Engagement & Plant Nutrition",
  },
  {
    src: images.drones,
    alt: "Agricultural technology",
    title: "Precision Agricultural Technology",
  },
] as const;

export function ResearchGallerySection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-10 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Field & Laboratory
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            From Research to Real-World Agriculture
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {gallery.map((item) => (
            <div
              key={item.title}
              className="bg-surface border border-outline-variant rounded-DEFAULT overflow-hidden"
            >
              <RemoteImage
                src={item.src}
                alt={item.alt}
                className="w-full h-44 object-cover"
              />
              <div className="p-4">
                <h3 className="font-headline text-title-md text-primary">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}