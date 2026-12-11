import { useState } from 'react'

const SPACES = [
  {
    num: '01',
    title: 'Private Suites',
    subtitle: 'Sunlit rooms with anti-skid floors & 24/7 nurse call',
    image: '/images/space-suite.jpg',
    description:
      'Boutique private suites with fluted timber warmth, natural daylight, anti-slip flooring, and discreet bedside emergency support.',
    span: 'lg:col-span-5',
    height: 'h-64 sm:h-72',
  },
  {
    num: '02',
    title: 'Community Lounge',
    subtitle: 'Amphitheatre seating for gatherings & music evenings',
    image: '/images/space-courtyard.jpg',
    description:
      'Air-conditioned indoor gathering lounge with warm timber stepped seating for community activities, music, and family events.',
    span: 'lg:col-span-4',
    height: 'h-64 sm:h-72',
  },
  {
    num: '03',
    title: 'Reception',
    subtitle: 'Calm concierge welcome',
    image: '/images/space-reception.jpg',
    description:
      'A serene hospitality-inspired lobby designed to feel immediately welcoming — never clinical.',
    span: 'lg:col-span-3',
    height: 'h-64 sm:h-72',
  },
  {
    num: '04',
    title: 'Exterior',
    subtitle: 'Leafy Vepery enclave',
    image: '/images/space-exterior.jpg',
    description:
      'A calm, contemporary residential facade nestled in a quiet central Chennai neighbourhood.',
    span: 'lg:col-span-3',
    height: 'h-60 sm:h-68',
  },
  {
    num: '05',
    title: 'Hygienic Kitchen',
    subtitle: 'Stainless-steel nutritionist-planned kitchen',
    image: '/images/space-dining.jpg',
    description:
      'Spotless commercial-grade stainless-steel kitchen where balanced, freshly cooked meals are prepared daily for every resident.',
    span: 'lg:col-span-4',
    height: 'h-60 sm:h-68',
  },
  {
    num: '06',
    title: 'Assisted Care Wing',
    subtitle: 'Wide wheelchair-friendly recovery & 24/7 nursing',
    image: '/images/space-care.jpg',
    description:
      'Wide, wheelchair-friendly assisted living and post-operative recovery wing with constant geriatric nursing presence.',
    span: 'lg:col-span-5',
    height: 'h-60 sm:h-68',
  },
]

export default function SpacesSection() {
  const [activeSpace, setActiveSpace] = useState(null)

  return (
    <section id="spaces" className="bg-[#faf9f5] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Editorial Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#879f89]">
              Our Spaces
            </p>
            <h2 className="mt-2.5 max-w-lg text-3xl font-light leading-[1.18] tracking-[-0.015em] text-[#14284b] sm:text-4xl">
              Spaces that feel like home.
              <br />
              <span className="font-editorial italic font-normal text-[#1e3b6d]/80 text-[1.06em]">
                Spaces that actually heal.
              </span>
            </h2>
          </div>

          <div className="max-w-md lg:text-right">
            <p className="text-xs leading-relaxed text-[#14284b]/65 sm:text-sm font-light">
              Thoughtfully architected with natural daylight, anti-skid floors,
              acoustic calm, and discreet 24/7 nurse-call systems.
            </p>
            <a
              href="#contact"
              className="mt-3 inline-flex items-center gap-1.5 border-b border-[#14284b] pb-0.5 text-xs font-semibold tracking-wide text-[#14284b] hover:border-[#879f89] hover:text-[#879f89] transition"
            >
              Schedule a private walkthrough →
            </a>
          </div>
        </div>

        {/* 2-Row Mirrored Editorial Bento Grid (5-4-3 / 3-4-5) */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {SPACES.map((space) => (
            <button
              key={space.num}
              type="button"
              onClick={() => setActiveSpace(space)}
              className={`group relative overflow-hidden rounded-lg bg-[#e6e0d2] text-left focus:outline-none cursor-pointer ${space.span} ${space.height}`}
            >
              <img
                src={space.image}
                alt={`${space.title} — ${space.subtitle}`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14284b]/85 via-[#14284b]/20 to-transparent opacity-90 group-hover:opacity-95 transition-opacity" />

              {/* Subtle Top-Left Index Pill */}
              <span className="absolute left-4 top-4 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] text-white backdrop-blur-md">
                {space.num}
              </span>

              {/* Bottom Editorial Caption */}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="text-base font-medium tracking-wide text-white">
                      {space.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-white/75 font-light">
                      {space.subtitle}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    ↗
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeSpace && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14284b]/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveSpace(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-lg bg-[#faf9f5] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveSpace(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-[#14284b]/80 p-2 text-white hover:bg-[#14284b] cursor-pointer"
              aria-label="Close preview"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <img
              src={activeSpace.image}
              alt={activeSpace.title}
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#879f89]">
                {activeSpace.num} · {activeSpace.subtitle}
              </p>
              <h3 className="mt-1 text-2xl font-light text-[#14284b]">
                {activeSpace.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#14284b]/70 font-light">
                {activeSpace.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
