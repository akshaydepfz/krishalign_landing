import {
  careerDepartments,
  departmentsDisclaimer,
} from "@/lib/careers";

export function CareerDepartmentsSection() {
  return (
    <section
      id="dept-grid"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-8">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Disciplines
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Explore Career Departments.
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            {departmentsDisclaimer}
          </p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 list-none p-0 m-0">
          {careerDepartments.map((dept) => (
            <li
              key={dept}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT px-4 py-3 font-headline text-body-sm text-primary"
            >
              {dept}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}