import { RemoteImage } from "@/components/RemoteImage";
import { lifeCourseStages } from "@/lib/globalNutrition";
import { images } from "@/lib/images";

export function LifeCourseNutritionSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <RemoteImage
            src={images.impactConsumers}
            alt="Families and communities nourished across life stages"
            width={600}
            height={480}
            className="w-full h-[280px] lg:h-[480px] object-cover rounded-DEFAULT border border-outline-variant"
          />
        </div>
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Life-Course Nutrition
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
              Nutrition Matters at Every Stage of Life.
            </h2>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0 m-0">
            {lifeCourseStages.map((stage) => (
              <li
                key={stage.title}
                className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5 flex flex-col gap-2"
              >
                <h3 className="font-headline text-body-sm font-semibold text-primary">
                  {stage.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {stage.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}