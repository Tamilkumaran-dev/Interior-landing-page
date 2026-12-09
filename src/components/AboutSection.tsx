"use client";

import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";

interface AboutSectionProps {
  onBookConsultation: () => void;
}

export default function AboutSection({ onBookConsultation }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FAF8F6] py-20 lg:py-28"
    >
      {/* Soft radial blush accent behind right visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[8%] h-[460px] w-[460px] -translate-y-1/2 rounded-full bg-[#FDE4E4]/70 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 px-5 lg:grid-cols-12 lg:px-10">
        {/* Left Content */}
        <div className="lg:col-span-6">
          <span className="inline-block rounded-full border border-[#E01A1A]/20 bg-[#E01A1A]/8 px-4 py-1.5 text-[11px] font-bold tracking-[0.16em] text-[#E01A1A] uppercase">
            Welcome to Cookscape
          </span>

          <h2 className="mt-5 font-serif text-4xl font-bold leading-[1.12] text-[#111111] sm:text-5xl">
            One Stop{" "}
            <span className="font-medium italic text-[#D91B1B]">
              Solution Provider
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-[#4A4340]">
            We are the{" "}
            <strong className="font-semibold text-[#111111]">
              Largest Home Interiors Store in Chennai with 25 years of Expertise
            </strong>
            . With our interior design services, you will be able to create a
            unique and creative space for your home. No other company offers a
            guarantee.
          </p>

          <p className="mt-4 font-serif text-[17px] font-medium italic text-[#D91B1B]">
            Let us help you design a luxurious home.
          </p>

          {/* Phone Callout Box */}
          <div className="mt-7 inline-flex items-center gap-4 rounded-2xl border border-neutral-200/80 bg-white px-5 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E01A1A] text-white shadow-sm">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-neutral-500 uppercase">
                Call Now :
              </p>
              <a
                href="tel:+919600005679"
                className="text-[17px] font-bold text-[#111111] transition-colors hover:text-[#E01A1A]"
              >
                +91 96000 05679
              </a>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="inline-flex items-center gap-3 rounded-full bg-[#E01A1A] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_28px_rgba(224,26,26,0.26)] transition-transform hover:-translate-y-0.5 hover:bg-[#c81616]"
            >
              <span>Get Services</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onBookConsultation}
              className="inline-flex items-center justify-center rounded-full border border-neutral-300 bg-white px-7 py-3.5 text-sm font-bold text-[#111111] shadow-sm transition-transform hover:-translate-y-0.5 hover:border-[#111111]"
            >
              Book Consultation
            </button>
          </div>
        </div>

        {/* Right Organic Blob Visual */}
        <div className="relative flex justify-center lg:col-span-6">
          <div className="relative w-full max-w-[520px]">
            <div className="relative overflow-hidden rounded-[44%_56%_52%_48%/48%_44%_56%_52%] border-8 border-white bg-gradient-to-br from-[#F3ECE6] via-[#FAF8F6] to-[#EEDFD5] p-6 shadow-[0_28px_60px_rgba(0,0,0,0.09)]">
              <Image
                src="/hero-house.png"
                alt="Cookscape bespoke turnkey interiors showcase"
                width={956}
                height={1024}
                className="mx-auto h-auto w-full max-w-[410px] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.14)]"
              />
            </div>

            {/* Experience Badge */}
            <div className="absolute -bottom-3 left-6 rounded-2xl border border-neutral-200/80 bg-white/95 px-5 py-3 shadow-lg backdrop-blur-md">
              <p className="font-serif text-2xl font-extrabold text-[#E01A1A]">
                25+ Years
              </p>
              <p className="text-xs font-semibold text-[#524A47]">
                Turnkey Craftsmanship
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
