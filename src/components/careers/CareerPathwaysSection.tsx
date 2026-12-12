import Link from "next/link";
import { careerDepartments, careerPathways } from "@/lib/careers";

export function CareerPathwaysSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-3 gap-6">
        {careerPathways.map((pathway) => (
          <article
            key={pathway.id}
            id={pathway.id}
            className="bg-surface border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-4 scroll-mt-24"
          >
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              {pathway.eyebrow}
            </span>
            <h2 className="font-headline text-title-lg text-primary text-balance">
              {pathway.title}
            </h2>
            <ul className="flex flex-col gap-2 list-none p-0 m-0 flex-1">
              {pathway.departmentIndexes.map((index) => (
                <li
                  key={careerDepartments[index]}
                  className="font-body text-body-sm text-on-surface-variant"
                >
                  {careerDepartments[index]}
                </li>
              ))}
            </ul>
            <Link
              href="#dept-grid"
              className="font-label text-label-md text-primary hover:text-secondary inline-flex items-center gap-1"
            >
              {pathway.cta}
              <span aria-hidden="true">→</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}