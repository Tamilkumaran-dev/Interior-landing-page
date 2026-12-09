"use client";

import { useState } from "react";
import { ArrowRight, Building2, CheckCircle2, Home, Mail, Phone } from "lucide-react";

const HOUSE_TYPES = [
  { label: "Apartment", icon: Building2 },
  { label: "Individual House", icon: Home },
] as const;

const BHK_OPTIONS = ["1 BHK", "2 BHK", "3 BHK", "4+ BHK"] as const;

export default function ContactSection() {
  const [houseType, setHouseType] = useState<string>("Apartment");
  const [bhk, setBhk] = useState<string>("3 BHK");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="bg-[#FAF8F6] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
        <div className="grid grid-cols-1 overflow-hidden rounded-[32px] bg-white shadow-[0_28px_70px_rgba(0,0,0,0.08)] lg:grid-cols-12">
          {/* Left Dark Info Panel */}
          <div className="flex flex-col justify-between bg-[#141414] p-8 text-white sm:p-12 lg:col-span-5">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#E01A1A] uppercase">
                Get in Touch
              </p>
              <h2 className="mt-4 font-serif text-3xl font-bold leading-tight sm:text-4xl">
                Start Your{" "}
                <span className="block font-medium italic text-[#E01A1A]">
                  Design Journey
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                Ready to transform your space? Get a free consultation and let
                our experts craft a design that&apos;s uniquely yours.
              </p>
            </div>

            <div className="mt-10 space-y-5">
              <a
                href="tel:+919600005679"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-[#E01A1A]/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E01A1A] text-white">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-neutral-400 uppercase">
                    Phone
                  </p>
                  <p className="text-sm font-bold text-white">+91 96000 05679</p>
                </div>
              </a>

              <a
                href="mailto:contact@cookscape.in"
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-[#E01A1A]/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E01A1A] text-white">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-neutral-400 uppercase">
                    Email
                  </p>
                  <p className="text-sm font-bold text-white">
                    contact@cookscape.in
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="p-8 sm:p-12 lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h3 className="mt-5 font-serif text-2xl font-bold text-[#111111]">
                  Consultation Request Received
                </h3>
                <p className="mt-2 max-w-md text-sm text-[#524A47]">
                  Thank you for reaching out! A Cookscape interior specialist
                  will contact you shortly about your {bhk} {houseType}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 rounded-full border border-neutral-300 px-6 py-2.5 text-sm font-semibold text-[#111111] hover:bg-neutral-100"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-neutral-600 uppercase">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      className="w-full rounded-xl border border-neutral-200 bg-[#FAF8F6] px-4 py-3 text-sm outline-none transition-colors focus:border-[#E01A1A] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-neutral-600 uppercase">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      className="w-full rounded-xl border border-neutral-200 bg-[#FAF8F6] px-4 py-3 text-sm outline-none transition-colors focus:border-[#E01A1A] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-neutral-600 uppercase">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-neutral-200 bg-[#FAF8F6] px-4 py-3 text-sm outline-none transition-colors focus:border-[#E01A1A] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-neutral-600 uppercase">
                      Location / City *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Chennai"
                      className="w-full rounded-xl border border-neutral-200 bg-[#FAF8F6] px-4 py-3 text-sm outline-none transition-colors focus:border-[#E01A1A] focus:bg-white"
                    />
                  </div>
                </div>

                {/* Type of House Pills */}
                <div>
                  <span className="mb-2 block text-[11px] font-bold tracking-wider text-neutral-600 uppercase">
                    Type of House *
                  </span>
                  <div className="flex flex-wrap gap-3">
                    {HOUSE_TYPES.map(({ label, icon: Icon }) => {
                      const active = houseType === label;
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => setHouseType(label)}
                          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                            active
                              ? "border-[#E01A1A] bg-[#E01A1A] text-white shadow-sm"
                              : "border-neutral-200 bg-[#FAF8F6] text-neutral-700 hover:border-neutral-400"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* BHK Requirement Pills */}
                <div>
                  <span className="mb-2 block text-[11px] font-bold tracking-wider text-neutral-600 uppercase">
                    BHK Requirement *
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {BHK_OPTIONS.map((option) => {
                      const active = bhk === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setBhk(option)}
                          className={`rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                            active
                              ? "border-[#E01A1A] bg-[#E01A1A] text-white shadow-sm"
                              : "border-neutral-200 bg-[#FAF8F6] text-neutral-700 hover:border-neutral-400"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold tracking-wider text-neutral-600 uppercase">
                    Project Details
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your space (e.g., 3BHK Modular Kitchen & Wardrobes in Chennai)..."
                    className="w-full rounded-xl border border-neutral-200 bg-[#FAF8F6] px-4 py-3 text-sm outline-none transition-colors focus:border-[#E01A1A] focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#141414] px-8 py-4 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-black sm:w-auto"
                >
                  <span>Send Message</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
