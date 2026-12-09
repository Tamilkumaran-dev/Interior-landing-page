"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Plus } from "lucide-react";

const FAQS = [
  {
    q: "1. What exactly is included in the quoted price?",
    a: "Your quotation covers custom 3D design visualization, factory-precision modular manufacturing, branded hardware, delivery, and complete on-site installation by our in-house team.",
  },
  {
    q: "2. How long is this quotation valid?",
    a: "Standard project quotations remain valid for 30 days from the date of issue, locking in material and hardware pricing during your design finalization.",
  },
  {
    q: "3. How is the total project cost calculated?",
    a: "Costs are calculated transparently based on square-footage/module dimensions, selected core materials (BWP/BWR ply, HDHMR), surface finishes, and hardware specifications.",
  },
  {
    q: "4. Are design services and drawings included in the quotation?",
    a: "Yes. Initial 2D space planning, 3D renders, electrical/plumbing layouts, and working production drawings are included once you confirm your booking.",
  },
  {
    q: "5. Can the design be modified after final approval?",
    a: "Minor adjustments can be accommodated before factory production begins. Once manufacturing starts, changes may affect timelines and pricing.",
  },
  {
    q: "6. Can additional units be added during execution?",
    a: "Yes, supplementary units such as crockery cabinets, study desks, or pooja units can be added via a quick change-order estimate.",
  },
  {
    q: "7. What materials, brands, and finishes do you use?",
    a: "We use calibrated BWP marine ply, Action Tesa HDHMR, Hettich & Blum soft-close hardware, and laminate, acrylic, PU, or veneer finishes.",
  },
  {
    q: "8. Can I inspect physical material samples before finalizing?",
    a: "Absolutely. Visit any of our 6 Experience Studios to touch and compare laminates, shutters, countertops, and hardware in person.",
  },
  {
    q: "9. Are material or hardware upgrades available?",
    a: "Yes, you can upgrade to premium European hardware, quartz countertops, or fluted glass shutters at any stage before sign-off.",
  },
  {
    q: "10. Is GST included in the final quotation?",
    a: "All estimates clearly break down base pricing and applicable GST so there are zero last-minute surprises.",
  },
  {
    q: "11. What is the typical project completion timeline?",
    a: "Modular kitchens typically complete in 30–40 days, while full-home turnkey interiors are delivered within 45–60 days from design freeze.",
  },
  {
    q: "12. When does the delivery timeline officially start?",
    a: "The timeline begins immediately after final 3D design sign-off, site measurement verification, and production advance confirmation.",
  },
  {
    q: "13. What factors can cause project delays?",
    a: "Incomplete civil work, delayed electrical/plumbing readiness at the site, or late finish selections can affect handover dates.",
  },
  {
    q: "14. What is the payment schedule structure?",
    a: "Payments are milestone-linked: 10% at booking, 40% at design freeze/production start, 40% prior to dispatch, and 10% on installation.",
  },
  {
    q: "15. Are transportation and installation charges separate?",
    a: "Local delivery and standard installation within studio service zones are itemized transparently right inside your primary quote.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [visibleCount, setVisibleCount] = useState(5);

  const visibleFaqs = FAQS.slice(0, visibleCount);
  const hasMore = visibleCount < FAQS.length;

  return (
    <section id="faq" className="bg-[#FAF8F6] py-20 lg:py-28">
      <div className="mx-auto max-w-[920px] px-5 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <span className="inline-block rounded-full border border-[#E01A1A]/20 bg-[#E01A1A]/8 px-4 py-1.5 text-[11px] font-bold tracking-[0.16em] text-[#E01A1A] uppercase">
            FAQ
          </span>
          <h2 className="mt-4 font-serif text-4xl font-bold text-[#111111] sm:text-5xl">
            Everything You Need to{" "}
            <span className="font-medium italic text-[#D91B1B]">Know</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xs font-bold tracking-[0.16em] text-[#524A47] uppercase sm:text-[13px]">
            Find Answers to the Most Frequently Asked Questions About Our
            Interior Design Services, Process, Pricing, and Project Timeline.
          </p>
        </div>

        {/* Accordion List */}
        <div className="mt-12 space-y-4">
          {visibleFaqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-neutral-200/75 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.04)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-serif text-[17px] font-bold text-[#111111] sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 bg-[#E01A1A] text-white"
                        : "bg-[#FDE8E8] text-[#E01A1A]"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5">
                    <p className="border-l-2 border-[#E01A1A] pl-4 text-sm leading-relaxed text-[#524A47]">
                      {item.a}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* View More / Show Less */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() =>
              setVisibleCount((prev) =>
                prev < FAQS.length ? Math.min(prev + 5, FAQS.length) : 5
              )
            }
            className="inline-flex items-center gap-2 rounded-full bg-[#E01A1A] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(224,26,26,0.25)] transition-transform hover:-translate-y-0.5 hover:bg-[#c81616]"
          >
            <span>{hasMore ? "View More FAQs" : "Show Fewer FAQs"}</span>
            {hasMore ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronUp className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
