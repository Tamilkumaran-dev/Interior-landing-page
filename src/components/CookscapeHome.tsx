"use client";

import { useState } from "react";
import { X } from "lucide-react";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import ServicesSection from "./ServicesSection";
import TestimonialsSection from "./TestimonialsSection";
import FaqSection from "./FaqSection";
import ContactSection from "./ContactSection";
import StudiosSection from "./StudiosSection";
import FooterSection from "./FooterSection";

export default function CookscapeHome() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalHeading, setModalHeading] = useState(
    "Book Your Free Design Consultation"
  );
  const [submitted, setSubmitted] = useState(false);

  const openModal = (heading: string) => {
    setModalHeading(heading);
    setSubmitted(false);
    setModalOpen(true);
  };

  return (
    <>
      <HeroSection onOpenModal={openModal} />
      <AboutSection
        onBookConsultation={() =>
          openModal("Book Your Free Design Consultation")
        }
      />
      <ServicesSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
      <StudiosSection />
      <FooterSection />

      {/* Shared Consultation / Offer Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl">
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 rounded-full p-1.5 text-neutral-500 hover:bg-neutral-100"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-xs font-bold tracking-[0.14em] text-[#E01A1A] uppercase">
              Cookscape Studio
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#111111]">
              {modalHeading}
            </h2>

            {submitted ? (
              <div className="mt-5 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-900">
                Thank you! Our senior interior designer will reach out to you
                shortly.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-5 space-y-3.5"
              >
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-[#E01A1A]"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone Number"
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-[#E01A1A]"
                />
                <input
                  type="text"
                  placeholder="Property Location / City"
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-[#E01A1A]"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#E01A1A] py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#c81616]"
                >
                  Confirm Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
