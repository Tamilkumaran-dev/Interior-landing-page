"use client";

import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Studios", href: "#studios" },
];

const EXPERTISE_ITEMS = [
  { label: "Modular Kitchen", href: "#services" },
  { label: "Full Home Interiors", href: "#services" },
  { label: "Home Renovation", href: "#services" },
  { label: "Wardrobes", href: "#services" },
];

export default function FooterSection() {
  return (
    <footer className="border-t-[3px] border-[#E01A1A] bg-[#141414] text-neutral-300">
      <div className="mx-auto max-w-[1360px] px-5 pt-16 pb-10 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex flex-col items-end bg-[#E01A1A] px-3 py-1.5"
            >
              <span className="bg-[#0E6637] px-1.5 py-0.5 text-[7px] font-bold tracking-[0.14em] text-white uppercase">
                INTERIORS AND BEYOND
              </span>
              <span className="mt-0.5 text-lg font-extrabold tracking-[0.06em] text-white leading-none">
                COOKSCAPE
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-400">
              Transforming spaces into luxury experiences for over 25 years.
              Chennai&apos;s most trusted interior design partner.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {[
                { label: "FB", href: "https://www.facebook.com/cookscape/" },
                {
                  label: "IG",
                  href: "https://www.instagram.com/cookscape_interior/",
                },
                {
                  label: "IN",
                  href: "https://www.linkedin.com/company/cookscape/",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-xs font-bold text-white transition-colors hover:border-[#E01A1A] hover:bg-[#E01A1A]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation (Accessible High-Contrast Links) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.16em] text-white uppercase">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-neutral-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Expertise */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-[0.16em] text-white uppercase">
              Expertise
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {EXPERTISE_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-neutral-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get in Touch */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold tracking-[0.16em] text-white uppercase">
              Get in Touch
            </h3>

            <div className="mt-5 space-y-3 text-sm text-neutral-300">
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#E01A1A]" />
                <span>Chennai, Tamil Nadu, India</span>
              </p>
              <a
                href="tel:+919600005679"
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#E01A1A]" />
                <span>+91 96000 05679</span>
              </a>
              <a
                href="mailto:contact@cookscape.in"
                className="flex items-center gap-2.5 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#E01A1A]" />
                <span>contact@cookscape.in</span>
              </a>
            </div>

            {/* Studio Map Card */}
            <a
              href="https://maps.google.com/?q=Cookscape+Nandanam+Chennai"
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3.5 text-xs font-semibold text-neutral-200 transition-colors hover:border-white/25 hover:bg-white/10"
            >
              <span>Cookscape Studio — Anna Salai, Chennai</span>
              <ExternalLink className="h-4 w-4 text-[#E01A1A]" />
            </a>

            <a
              href="https://wa.me/919600005679"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2.5 rounded-full bg-[#1DB954] px-5 py-2.5 text-xs font-bold text-white shadow-md transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-neutral-400 sm:flex-row">
          <p>&copy; 2026 Cookscape Interiors. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#contact" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#contact" className="hover:text-white">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
