import Link from "next/link";
import { routes } from "@/lib/routes";

const highlights = [
  "Filter inputs by crop stage and local availability.",
  "Connected directly with KrishAlign Delivery milestones.",
] as const;

export function FarmerProductAccessSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            KrishAlign Farmer App
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
            The Agricultural Products Farmers Need. More Accessible.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            Farmers can browse verified crop nutrition, biologicals, and crop
            protection products, view safe usage guidance, and locate authorised
            local supply partners.
          </p>
          <ul className="flex flex-col gap-2 pt-1">
            {highlights.map((item) => (
              <li
                key={item}
                className="font-body text-body-sm bg-surface-container-low border border-outline-variant rounded-sm px-4 py-3"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <aside className="lg:col-span-5 bg-primary text-on-primary rounded-md p-6 flex flex-col gap-3">
          <p className="font-body text-body-sm text-on-surface-dark">
            Product catalogues in the Farmer app reference KrishAlign Crop
            Nutrition, Agro Chem, and Biological portfolios.
          </p>
          <Link
            href={routes.products}
            className="inline-flex w-fit font-label text-label-md text-accent underline-offset-2 hover:underline"
          >
            Browse agricultural products
          </Link>
        </aside>
      </div>
    </section>
  );
}