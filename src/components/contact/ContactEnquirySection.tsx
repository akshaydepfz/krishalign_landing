"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import {
  enquiryDisclaimer,
  enquiryFormCopy,
  enquiryPathways,
  type EnquiryPathwayId,
} from "@/lib/contact";
import { routes } from "@/lib/routes";

const defaultPathwayId: EnquiryPathwayId = "farmer";

export function ContactEnquirySection() {
  const [selectedId, setSelectedId] = useState<EnquiryPathwayId>(defaultPathwayId);

  const onSelectPathway = useCallback((id: EnquiryPathwayId) => {
    setSelectedId(id);
    const form = document.getElementById("enquiry-form");
    form?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const selectedLabel =
    enquiryPathways.find((p) => p.id === selectedId)?.label ?? "";

  return (
    <>
      <section className="py-section-md bg-surface">
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="flex flex-col gap-2 mb-8 max-w-2xl">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Select Enquiry Pathway
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
              Choose Your Purpose.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {enquiryPathways.map((pathway) => {
              const active = pathway.id === selectedId;
              return (
                <button
                  key={pathway.id}
                  type="button"
                  onClick={() => onSelectPathway(pathway.id)}
                  className={`cursor-pointer text-left relative h-52 rounded-md overflow-hidden flex items-end transition-colors duration-state-change ${
                    active
                      ? "border-2 border-primary"
                      : "border border-outline-variant hover:border-primary"
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-dark/95 via-surface-dark/75 to-surface-dark/25" />
                  <div className="relative p-4">
                    <span className="font-label text-label-sm text-tertiary-container">
                      {pathway.number}
                    </span>
                    <h3 className="font-headline text-label-md font-semibold text-on-primary">
                      {pathway.label}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="enquiry-form"
        className="py-section-md lg:py-section-lg bg-surface-container-low scroll-mt-24"
      >
        <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              {enquiryFormCopy.eyebrow}
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
              {enquiryFormCopy.title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {enquiryFormCopy.subtitle}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              {enquiryDisclaimer}
            </p>
          </div>
          <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-md p-8">
            <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="hidden" name="pathwayId" value={selectedId} />
              <input type="hidden" name="pathwayLabel" value={selectedLabel} />
              <span className="sm:col-span-2 font-label text-label-sm text-primary">
                Selected pathway:{" "}
                <strong className="font-headline text-title-md">{selectedLabel}</strong>
              </span>
              <div>
                <label className="block font-label text-label-md text-primary mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  placeholder="Full Name"
                  className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
                />
              </div>
              <div>
                <label className="block font-label text-label-md text-primary mb-1">
                  Organisation
                </label>
                <input
                  type="text"
                  name="organisation"
                  autoComplete="organization"
                  placeholder="Company or Farm Name"
                  className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
                />
              </div>
              <div>
                <label className="block font-label text-label-md text-primary mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
                />
              </div>
              <div>
                <label className="block font-label text-label-md text-primary mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="+91"
                  className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-label text-label-md text-primary mb-1">
                  Enquiry Category
                </label>
                <select
                  name="enquiryCategory"
                  className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
                  value={selectedId}
                  onChange={(e) =>
                    setSelectedId(e.target.value as EnquiryPathwayId)
                  }
                >
                  {enquiryPathways.map((pathway) => (
                    <option key={pathway.id} value={pathway.id}>
                      {pathway.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block font-label text-label-md text-primary mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us about your enquiry, region, and timeline."
                  className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
                />
              </div>
              <div className="sm:col-span-2 flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="contact-consent"
                  name="consent"
                  className="mt-1 rounded-sm border-outline-variant text-primary"
                />
                <label
                  htmlFor="contact-consent"
                  className="font-body text-body-sm text-on-surface-variant"
                >
                  {enquiryFormCopy.consent}{" "}
                  <Link
                    href={routes.privacy}
                    className="text-primary underline underline-offset-2"
                  >
                    Privacy Policy
                  </Link>
                  .
                </label>
              </div>
              <div className="sm:col-span-2 pt-2">
                <button
                  type="button"
                  className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
                >
                  {enquiryFormCopy.submitLabel}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}