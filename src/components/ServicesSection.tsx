"use client";

const SERVICES = [
  {
    title: "Modular Kitchen",
    tag: "German Hardware",
    gradient: "from-[#2B1F1B] via-[#5C3D2E] to-[#A47148]",
  },
  {
    title: "Wardrobe",
    tag: "Floor-to-Ceiling",
    gradient: "from-[#1F2937] via-[#374151] to-[#6B7280]",
  },
  {
    title: "Crockery Unit",
    tag: "Backlit Glass",
    gradient: "from-[#3B2621] via-[#6D4C41] to-[#8D6E63]",
  },
  {
    title: "Laundry Unit",
    tag: "Space-Saving",
    gradient: "from-[#253237] via-[#4A636E] to-[#78909C]",
  },
  {
    title: "Living Room",
    tag: "Bespoke Seating",
    gradient: "from-[#2E251F] via-[#685345] to-[#A68B76]",
  },
  {
    title: "Bedroom",
    tag: "Serene Finishes",
    gradient: "from-[#232028] via-[#4C4359] to-[#7C6F8E]",
  },
  {
    title: "TV Unit",
    tag: "Floating Consoles",
    gradient: "from-[#1B262C] via-[#324A5F] to-[#5C768D]",
  },
  {
    title: "Pooja Unit",
    tag: "Carved Elegance",
    gradient: "from-[#3D2616] via-[#7A4B27] to-[#B07B4F]",
  },
  {
    title: "Kids Furniture",
    tag: "Playful & Safe",
    gradient: "from-[#1F3A3D] via-[#3E7075] to-[#679E9F]",
  },
  {
    title: "Full Home Interiors",
    tag: "End-to-End Turnkey",
    gradient: "from-[#4A151B] via-[#8E1B24] to-[#C83E47]",
  },
  {
    title: "Home Renovation",
    tag: "Modern Upgrades",
    gradient: "from-[#242423] via-[#494945] to-[#7A7A72]",
  },
];

export default function ServicesSection() {
  const marqueeItems = [...SERVICES, ...SERVICES];

  return (
    <section id="services" className="relative overflow-hidden bg-white py-20 lg:py-28">
      {/* Header */}
      <div className="mx-auto max-w-[1360px] px-5 text-center lg:px-10">
        <h2 className="font-serif text-4xl font-bold text-[#111111] sm:text-5xl">
          Our{" "}
          <span className="font-medium italic text-[#D91B1B]">Services</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-xs font-bold tracking-[0.2em] text-[#524A47] uppercase sm:text-[13px]">
          Exquisite Design Solutions Tailored for Your Lifestyle.
        </p>
      </div>

      {/* Continuous Marquee Carousel with Side Fade Masks */}
      <div className="relative mt-14 w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-white to-transparent sm:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-white to-transparent sm:w-32"
        />

        <div className="services-marquee-track flex w-max gap-6 py-4">
          {marqueeItems.map((service, idx) => (
            <a
              key={`${service.title}-${idx}`}
              href="#contact"
              className="group relative flex h-[340px] w-[250px] shrink-0 flex-col justify-end overflow-hidden rounded-[26px] p-6 text-white shadow-[0_18px_40px_rgba(0,0,0,0.12)] transition-transform duration-300 hover:-translate-y-2 hover:scale-[1.03] sm:h-[370px] sm:w-[270px]"
            >
              {/* Layered Architectural Gradient Backdrop */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.gradient} transition-transform duration-500 group-hover:scale-105`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_55%)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
              />

              {/* Subtle Architectural Framing Lines */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-2xl border border-white/15 transition-colors group-hover:border-white/30"
              />

              <div className="relative z-10">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold tracking-wider text-white/90 uppercase backdrop-blur-sm">
                  {service.tag}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-bold leading-tight">
                  {service.title}
                </h3>
                <div className="my-3 h-[2px] w-10 bg-[#E01A1A] transition-all duration-300 group-hover:w-16" />
                <span className="text-[11px] font-bold tracking-[0.16em] text-white/85 uppercase">
                  Discover Designs →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
