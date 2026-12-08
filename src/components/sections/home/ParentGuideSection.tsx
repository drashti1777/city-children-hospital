"use client";

import { useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import { parentFaqs } from "@/data/content";
import { site } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function ParentGuideSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-cream-100 py-12 lg:py-14">
      <div className="site-container grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            align="left"
            eyebrow="Parent guide"
            title="Helpful answers before your visit"
            description="Quick answers about OPD appointments, 24x7 pediatric and neonatal emergency support, facilities, and hospital location in Bhavnagar."
          />

          <div className="mt-6 rounded-[1.75rem] border border-cream-300 bg-white p-6 shadow-card">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Need immediate help?</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">
              Our reception desk and 24x7 emergency team are ready to assist parents anytime.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/appointment">Book Appointment</Button>
              <a
                href={`tel:${site.phone.tel}`}
                className="inline-flex items-center gap-2 rounded-full border border-cream-300 bg-cream-50 px-5 py-3 text-sm font-semibold text-ink-900 transition hover:border-brand-500 hover:bg-brand-50"
              >
                <Phone aria-hidden className="h-4 w-4 text-brand-700" />
                {site.phone.display}
              </a>
            </div>
          </div>
        </div>

        <div className="space-y-2.5 lg:col-span-7">
          {parentFaqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `parent-faq-${idx}`;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border bg-white transition-shadow ${
                  isOpen ? "border-brand-300 shadow-soft" : "border-cream-200 shadow-card"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-display text-base font-bold text-ink-900 sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                      isOpen ? "bg-brand-600 text-white" : "bg-cream-100 text-ink-700"
                    }`}
                  >
                    <ChevronDown
                      aria-hidden
                      className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </span>
                </button>
                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p className="border-t border-cream-200 px-6 pb-5 pt-4 text-sm leading-relaxed text-ink-700 sm:text-base">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
