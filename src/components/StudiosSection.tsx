"use client";

import { MapPin, Phone } from "lucide-react";

const STUDIOS = [
  {
    city: "CHENNAI",
    name: "Experience Studio (H.O)",
    address: "#517/338, Anna Salai, Nandanam, Chennai - 600035",
  },
  {
    city: "CHENNAI",
    name: "OMR Studio",
    address:
      "Second Floor, No 3/331, Old Mahabalipuram Road, Mettukuppam, Thuraipakkam, Chennai - 600097",
  },
  {
    city: "CHENNAI",
    name: "Porur Studio",
    address: "#64, 1st floor, Poonamalle Road, Porur, Chennai - 600116",
  },
  {
    city: "COIMBATORE",
    name: "Coimbatore Studio",
    address:
      "1095, 1st Floor, Mettupalayam Road, Vadakovai, RS Puram West, Coimbatore - 641002",
  },
  {
    city: "BANGALORE",
    name: "Bangalore Studio",
    address:
      "1565, 1st sector HSR layout, Service road, outer ring road, Bangalore - 560102",
  },
  {
    city: "VIJAYAWADA",
    name: "Vijayawada Studio",
    address:
      "59-8-3, Potluri Venkteswara Rao St, Gayathri Nagar, Vijayawada - 520008",
  },
];

export default function StudiosSection() {
  return (
    <section
      id="studios"
      className="relative overflow-hidden bg-[#FAF8F6] py-20 lg:py-28"
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 lg:px-10">
        {/* Header */}
        <div className="text-center">
          <span className="inline-block rounded-full border border-[#E01A1A]/20 bg-[#E01A1A]/8 px-4 py-1.5 text-[11px] font-bold tracking-[0.16em] text-[#E01A1A] uppercase">
            Visit Our Centers
          </span>
          <h2 className="mt-4 font-serif text-4xl font-bold text-[#111111] sm:text-5xl">
            Our Experience{" "}
            <span className="font-medium italic text-[#D91B1B]">Studios</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-xs font-bold tracking-[0.16em] text-[#524A47] uppercase sm:text-[13px]">
            Cookscape Home Interiors, An Exclusive Indian Brand, Meets All the
            Functional Challenges of Designs With Its Finest Finish.
          </p>
        </div>

        {/* 3x2 Studio Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STUDIOS.map((studio) => (
            <div
              key={studio.name}
              className="flex flex-col justify-between rounded-[24px] border border-neutral-200/75 bg-white p-7 shadow-[0_14px_38px_rgba(0,0,0,0.04)] transition-transform duration-300 hover:-translate-y-1"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDE8E8] px-3 py-1 text-[10.5px] font-bold tracking-[0.14em] text-[#E01A1A] uppercase">
                  <MapPin className="h-3 w-3" />
                  {studio.city}
                </span>
                <h3 className="mt-4 font-serif text-xl font-bold text-[#111111]">
                  {studio.name}
                </h3>
                <div className="my-3 h-[2px] w-10 bg-[#E01A1A]" />
                <p className="text-sm leading-relaxed text-[#524A47]">
                  {studio.address}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Dark CTA Banner */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-[28px] bg-[#141414] px-8 py-8 text-white shadow-xl sm:flex-row sm:px-12">
          <p className="text-center font-serif text-lg italic text-neutral-100 sm:text-left sm:text-xl">
            If you have any question or need help, feel free to contact with our
            team.
          </p>
          <a
            href="tel:+919600005679"
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#E01A1A] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#c81616]"
          >
            <Phone className="h-4 w-4" />
            <span>Call +91 96000 05679</span>
          </a>
        </div>
      </div>
    </section>
  );
}
