"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp, Play, Star, X } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Sivakumar & Family",
    location: "Chennai · 3BHK Villa",
    quote:
      "Budget-friendly luxury with 100% genuine pricing. Chennai's most trusted interior partner.",
    accent: "from-[#2D241E] to-[#6E5442]",
  },
  {
    name: "Jayashree R.",
    location: "Coimbatore · 3BHK Apartment",
    quote:
      "A beautifully curated blend of luxury and comfort in our Coimbatore 3BHK apartment.",
    accent: "from-[#1F2D27] to-[#466356]",
  },
  {
    name: "Manikandan S.",
    location: "OMR, Chennai · Modular Kitchen",
    quote:
      "Extremely satisfied with the outcome and the exceptional service provided by the team.",
    accent: "from-[#2A232D] to-[#5B4D63]",
  },
  {
    name: "Revathi & Saravanan",
    location: "Porur, Chennai · Full Home",
    quote:
      "Cookscape transformed our home with comfort and personality at an unbelievable price point.",
    accent: "from-[#35231D] to-[#7D5140]",
  },
  {
    name: "Shanmugam P.",
    location: "Anna Nagar · 2BHK Home",
    quote:
      "Simple and trending 2BHK interior design with a focus on genuine budget-friendly solutions.",
    accent: "from-[#1E2732] to-[#465A73]",
  },
  {
    name: "Bhuvaneswari K.",
    location: "Bangalore · Compact 2BHK",
    quote:
      "Elevated our small home interiors to a whole new level. We absolutely love our new space!",
    accent: "from-[#322624] to-[#6F534E]",
  },
  {
    name: "Karthik & Deepa",
    location: "Velachery · Turnkey 3BHK",
    quote:
      "Delivered right on schedule with zero hidden costs. The wardrobe finishes feel genuinely premium.",
    accent: "from-[#212B2B] to-[#496363]",
  },
  {
    name: "Raghavan N.",
    location: "Vijayawada · Independent Villa",
    quote:
      "From 3D concepts to final handover, their project supervision made the entire process effortless.",
    accent: "from-[#2F241D] to-[#755843]",
  },
  {
    name: "Meenakshi V.",
    location: "Adyar · Kitchen Renovation",
    quote:
      "Our modular kitchen workflow is night-and-day better now. Super sturdy soft-close hardware.",
    accent: "from-[#29222C] to-[#5E4A66]",
  },
];

export default function TestimonialsSection() {
  const [showAll, setShowAll] = useState(false);
  const [activeStory, setActiveStory] = useState<(typeof TESTIMONIALS)[number] | null>(
    null
  );

  const visibleItems = showAll ? TESTIMONIALS : TESTIMONIALS.slice(0, 6);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#FAF8F6] py-20 lg:py-28"
    >
      {/* Concentric Halo Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full border border-[#E01A1A]/10"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 lg:px-10">
        {/* Header */}
        <div className="text-center">
          <span className="inline-block rounded-full border border-[#E01A1A]/20 bg-[#E01A1A]/8 px-4 py-1.5 text-[11px] font-bold tracking-[0.16em] text-[#E01A1A] uppercase">
            Testimonials
          </span>
          <h2 className="mt-4 font-serif text-4xl font-bold text-[#111111] sm:text-5xl">
            Loved by Families,{" "}
            <span className="font-medium italic text-[#D91B1B]">
              Trusted by Homeowners
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xs font-bold tracking-[0.18em] text-[#524A47] uppercase sm:text-[13px]">
            Real Stories of Home Transformation From Our Happy Clients Across
            Cities.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <article
              key={item.name}
              className="flex flex-col overflow-hidden rounded-[24px] border border-neutral-200/70 bg-white p-4 shadow-[0_14px_38px_rgba(0,0,0,0.05)] transition-transform duration-300 hover:-translate-y-1"
            >
              {/* 16:9 Story Preview */}
              <button
                type="button"
                onClick={() => setActiveStory(item)}
                className={`group relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${item.accent}`}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.16),transparent_65%)]"
                />
                <div className="relative z-10 flex flex-col items-center gap-2.5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E01A1A] text-white shadow-lg transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-white" />
                  </span>
                  <span className="rounded-full bg-black/65 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-white uppercase backdrop-blur-sm">
                    Watch Story
                  </span>
                </div>
                <span className="absolute bottom-2.5 left-3 rounded-md bg-black/45 px-2.5 py-1 text-[11px] font-medium text-white/90">
                  {item.location}
                </span>
              </button>

              {/* Rating & Verified Pill */}
              <div className="mt-4 flex items-center justify-between px-1">
                <div className="flex items-center gap-0.5 text-[#FFB800]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#FFB800]" />
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Verified Client
                </span>
              </div>

              {/* Quote & Author */}
              <p className="mt-3 flex-1 px-1 text-sm italic leading-relaxed text-[#4A4340]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <h3 className="mt-4 px-1 pb-1 font-serif text-lg font-bold text-[#111111]">
                {item.name}
              </h3>
            </article>
          ))}
        </div>

        {/* Load More / Show Less */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full bg-[#E01A1A] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(224,26,26,0.25)] transition-transform hover:-translate-y-0.5 hover:bg-[#c81616]"
          >
            <span>{showAll ? "Show Fewer Stories" : "Load More Stories"}</span>
            {showAll ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Story Modal */}
      {activeStory && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl">
            <button
              type="button"
              aria-label="Close story modal"
              onClick={() => setActiveStory(null)}
              className="absolute top-4 right-4 rounded-full p-1.5 text-neutral-500 hover:bg-neutral-100"
            >
              <X className="h-5 w-5" />
            </button>
            <span className="text-xs font-bold tracking-[0.14em] text-[#E01A1A] uppercase">
              Client Story · {activeStory.location}
            </span>
            <h3 className="mt-1 font-serif text-2xl font-bold text-[#111111]">
              {activeStory.name}
            </h3>
            <p className="mt-4 text-base italic leading-relaxed text-[#4A4340]">
              &ldquo;{activeStory.quote}&rdquo;
            </p>
            <div className="mt-6 flex justify-end">
              <a
                href="#contact"
                onClick={() => setActiveStory(null)}
                className="rounded-full bg-[#E01A1A] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#c81616]"
              >
                Plan a Similar Home
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
