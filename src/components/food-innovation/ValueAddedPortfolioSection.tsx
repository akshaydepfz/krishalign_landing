import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { valueAddedProducts } from "@/lib/foodInnovation";
import { routes } from "@/lib/routes";

export function ValueAddedPortfolioSection() {
  return (
    <section
      id="value-added-collection"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Value-Added Portfolio
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
              Crafted From Whole Grains, Pulses & Botanicals
            </h2>
          </div>
          <Link
            href={routes.productDetailsNutrition}
            className="font-label text-label-lg text-primary hover:text-secondary inline-flex items-center gap-1.5 shrink-0"
          >
            Inspect Product Template
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 list-none p-0 m-0">
          {valueAddedProducts.map((product) => (
            <li
              key={product.title}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT overflow-hidden flex flex-col"
            >
              <RemoteImage
                src={product.image}
                alt={product.imageAlt}
                width={400}
                height={192}
                className="w-full h-48 object-cover"
              />
              <div className="p-5 flex flex-col flex-1 gap-3">
                <h3 className="font-headline text-label-md font-semibold text-primary">
                  {product.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant flex-1">
                  {product.description}
                </p>
                <Link
                  href={routes.productDetailsNutrition}
                  className="font-label text-label-md text-primary hover:text-secondary inline-flex items-center gap-1"
                >
                  View Product
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}