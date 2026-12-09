"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Gift,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";

const NAV_LINKS = [
  "Home",
  "Portfolio",
  "Services",
  "Blog",
  "Testimonials",
  "Careers",
  "About",
  "Contact",
];

const WATERMARK_LETTERS = "LIFESTYLE".split("");

interface HeroSectionProps {
  onOpenModal?: (heading: string) => void;
}

export default function HeroSection({ onOpenModal }: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalHeading, setModalHeading] = useState(
    "Book Your Free Design Consultation"
  );
  const [submitted, setSubmitted] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isScrolled = scrollY > 45;
  const clampedScroll = Math.min(scrollY, 700);

  const openModal = (heading: string) => {
    if (onOpenModal) {
      onOpenModal(heading);
      return;
    }
    setModalHeading(heading);
    setSubmitted(false);
    setModalOpen(true);
  };

  return (
    <div className="relative w-full overflow-x-clip bg-[#F8F8F8] text-[#111111]">
      {/* Sticky Top Navigation */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 py-3 shadow-[0_6px_24px_rgba(0,0,0,0.06)] backdrop-blur-md"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-5 lg:px-10">
          {/* Brand Mark */}
          <a
            href="#home"
            className="flex shrink-0 flex-col items-end bg-[#E01A1A] px-3 py-1.5 shadow-sm"
          >
            <span className="bg-[#0E6637] px-1.5 py-0.5 text-[7px] font-bold tracking-[0.14em] text-white uppercase">
              INTERIORS AND BEYOND
            </span>
            <span className="mt-0.5 text-lg font-extrabold tracking-[0.06em] text-white leading-none">
              LIFESTYLE
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 xl:flex 2xl:gap-8"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[14px] font-medium text-[#222222] transition-colors hover:text-[#E01A1A]"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => openModal("Book Your Free Design Consultation")}
              className="hidden items-center gap-3 rounded-full border border-[#C8A24A] bg-[#111111] px-6 py-3 text-[13.5px] font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5 sm:inline-flex"
            >
              <span>Book Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111111] xl:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="mx-5 mt-3 rounded-2xl border border-neutral-200 bg-white p-5 shadow-lg xl:hidden">
            <div className="grid grid-cols-2 gap-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-2 py-1.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100"
                >
                  {item}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openModal("Book Your Free Design Consultation");
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[#C8A24A] bg-[#111111] px-5 py-3 text-sm font-semibold text-white"
            >
              <span>Book Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </header>

      {/* Hero Stage */}
      <main
        id="home"
        className="relative mx-auto flex min-h-screen max-w-[1360px] flex-col justify-center px-5 pt-24 pb-24 lg:px-10 lg:pb-14"
      >
        {/* Oversized Staggered-Parallax Background Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[46%] z-0 -translate-y-1/2 select-none text-center"
        >
          <div className="inline-flex justify-center text-[16vw] font-black tracking-[0.02em] leading-none 2xl:text-[235px]">
            {WATERMARK_LETTERS.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="cookscape-watermark inline-block will-change-transform"
                style={{
                  transform: `translateY(${(0.1 + 0.04 * idx) * clampedScroll}px)`,
                  transition: "transform 0.1s ease-out",
                }}
              >
                {char}
              </span>
            ))}
          </div>
        </div>

        {/* 2-Column Hero Grid */}
        <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-4">
          {/* Left Copy & CTAs */}
          <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-5 lg:pt-12">
            <h1 className="font-serif text-[38px] leading-[1.08] tracking-tight sm:text-[46px] xl:text-[52px]">
              <span className="block font-extrabold text-[#111111] lg:whitespace-nowrap">
                Design &amp; Living
              </span>
              <span className="block font-medium italic text-[#D91B1B] lg:whitespace-nowrap">
                That Feel Alive
              </span>
            </h1>

            <p className="mt-4 font-serif text-[16px] text-[#524A47] sm:text-[17px]">
              We design interiors that feel like home.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#portfolio"
                className="inline-flex items-center gap-5 rounded-full bg-[#E01A1A] px-8 py-4 text-[14.5px] font-bold text-white shadow-[0_14px_30px_rgba(224,26,26,0.28)] transition-transform hover:-translate-y-0.5 hover:bg-[#c81616]"
              >
                <span>Our Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => openModal("Get in Touch With Our Designers")}
                className="inline-flex items-center justify-center rounded-full border border-neutral-200/80 bg-white px-9 py-4 text-[14.5px] font-bold text-[#111111] shadow-[0_10px_28px_rgba(0,0,0,0.06)] transition-transform hover:-translate-y-0.5"
              >
                Contact us
              </button>
            </div>
          </div>

          {/* Center Cutaway House Image with Scroll Parallax + 3D Tilt */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-7">
            <div
              className="relative w-full max-w-[540px] will-change-transform xl:max-w-[580px]"
              style={{
                transform: `perspective(1000px) translateY(${0.15 * clampedScroll}px) rotateX(${0.02 * clampedScroll}deg)`,
                transition: "transform 0.1s ease-out",
              }}
            >
              <Image
                src="/hero-house.png"
                alt="LifeStyle Modern Architectural Cutaway Interior"
                width={956}
                height={1024}
                priority
                className="h-auto w-full select-none object-contain drop-shadow-[0_26px_38px_rgba(0,0,0,0.16)]"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Bottom-Left Floating Offer Pill */}
      <button
        type="button"
        onClick={() => openModal("Claim Your Exclusive 20% OFF Offer")}
        className="fixed bottom-5 left-5 z-30 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8E0B13] to-[#B8141E] px-4 py-2.5 text-white shadow-[0_12px_28px_rgba(142,11,19,0.35)] transition-transform hover:scale-105"
      >
        <Gift className="h-4 w-4 text-[#FFD54F]" />
        <span className="text-[12.5px] font-bold">Claim 20% OFF</span>
        <span className="rounded-full bg-[#F5C518] px-2 py-0.5 text-[10px] font-extrabold text-[#111111]">
          OFFER
        </span>
      </button>

      {/* Bottom-Right Floating Action Stack */}
      <div className="fixed right-5 bottom-5 z-30 flex flex-col gap-3">
        <button
          type="button"
          aria-label="Special Offer"
          onClick={() => openModal("Claim Your Exclusive 20% OFF Offer")}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D91B1B] text-white shadow-lg transition-transform hover:scale-110"
        >
          <Gift className="h-5 w-5" />
        </button>
        <a
          href="tel:+919600005679"
          aria-label="Call Us"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B2181E] text-white shadow-lg transition-transform hover:scale-110"
        >
          <Phone className="h-5 w-5" />
        </a>
        <a
          href="https://wa.me/919600005679"
          target="_blank"
          rel="noreferrer"
          aria-label="WhatsApp"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1DB954] text-white shadow-lg transition-transform hover:scale-110"
        >
          <MessageCircle className="h-5 w-5" />
        </a>
        <button
          type="button"
          aria-label="Email Us"
          onClick={() => openModal("Send Us a Message")}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-[#222222] text-white shadow-lg transition-transform hover:scale-110"
        >
          <Mail className="h-5 w-5" />
        </button>
      </div>

      {/* Consultation / Offer Modal */}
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
              LifeStyle Studio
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
    </div>
  );
}
