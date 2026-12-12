import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { productDetailsTemplate } from "@/lib/productDetails";
import { routes } from "@/lib/routes";

const quickLinks = [
  { label: "Nutrition Facts", href: "#nutrition-profile" },
  { label: "Ingredients", href: "#ingredients" },
  { label: "Dietary Info", href: "#dietary-info" },
  { label: "Product Quality", href: "#product-quality" },
] as const;

export function ProductDetailsHeaderSection() {
  const product = productDetailsTemplate;

  return (
    <section className="py-section-md lg:py-section-lg bg-surface border-b border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-8">
        <nav
          className="font-body text-body-sm text-on-surface-variant"
          aria-label="Breadcrumb"
        >
          <Link href={routes.home} className="hover:text-primary transition-colors">
            Home
          </Link>
          {" · "}
          <Link
            href={routes.foodInnovation}
            className="hover:text-primary transition-colors"
          >
            Food Innovation
          </Link>
          {" · "}
          <span className="text-primary">Product Details</span>
        </nav>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 relative min-h-[320px] rounded-DEFAULT overflow-hidden border border-outline-variant">
            <RemoteImage
              src={images.foodNutrition}
              alt="Stone-milled whole millet flour product template"
              fill
              priority
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-wrap gap-2">
              <span className="font-label text-label-sm uppercase tracking-wide px-3 py-1 rounded-sm bg-primary text-on-primary">
                {product.categoryEyebrow}
              </span>
              <span className="font-label text-label-sm uppercase tracking-wide px-3 py-1 rounded-sm border border-outline-variant text-on-surface-variant">
                {product.templateLabel}
              </span>
            </div>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-xl text-primary text-balance">
              {product.name}
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
              {product.description}
            </p>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 m-0">
              <div className="flex flex-col gap-1">
                <dt className="font-label text-label-sm uppercase tracking-widest text-warning m-0">
                  Available Pack Sizes
                </dt>
                <dd className="font-body text-body-md text-primary m-0">
                  {product.packSizes}
                </dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="font-label text-label-sm uppercase tracking-widest text-warning m-0">
                  Availability
                </dt>
                <dd className="font-body text-body-md text-primary m-0">
                  {product.availability}
                </dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={routes.freshWellnessPartnerships}
                className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
              >
                Product Enquiry
              </Link>
              <Link
                href={routes.foodInnovation}
                className="px-6 py-3.5 rounded-sm border border-outline-variant text-primary font-label text-label-lg hover:bg-surface-container-low transition-colors duration-state-change"
              >
                Back to Portfolio
              </Link>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {quickLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="font-label text-label-sm uppercase tracking-wide px-3 py-2 rounded-sm border border-outline-variant text-primary hover:bg-surface-container-low transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}