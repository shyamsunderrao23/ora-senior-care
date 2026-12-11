import { buildWhatsAppUrl } from '../config/contact'
import WhatsAppIcon from './WhatsAppIcon'

const KEY_STATS = [
  {
    value: '24/7',
    label: 'Clinical & Nursing Care',
    detail: 'Round-the-clock monitoring',
  },
  {
    value: '< 3 km',
    label: 'From Major Hospitals',
    detail: 'Rapid emergency continuity',
  },
  {
    value: 'Vepery',
    label: 'Heart of Chennai',
    detail: 'Easy for family visits',
  },
  {
    value: 'On-site',
    label: 'Doctors & Rehab',
    detail: 'Geriatric & physio specialists',
  },
]

export default function HeroSection() {
  return (
    <section id="top" className="relative">
      {/* Full-bleed Editorial Hero */}
      <div className="relative flex min-h-[86vh] items-center overflow-hidden bg-[#1e3b6d]">
        {/* Architectural Background Image */}
        <img
          src="/images/hero-lounge.jpg"
          alt="ORA Senior Care sunlit residential lounge"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Editorial Navy-to-Clear Left Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#14284b]/90 via-[#1e3b6d]/65 to-[#1e3b6d]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14284b]/45 via-transparent to-[#14284b]/25" />

        {/* Content Container */}
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-10 px-6 pb-16 pt-32 lg:grid-cols-12 lg:px-10 lg:pb-20 lg:pt-36">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7">
            <h1 className="text-4xl font-light leading-[1.12] tracking-[-0.02em] text-white sm:text-5xl lg:text-[62px]">
              They gave you
              <br />
              everything.
              <br />
              <span className="font-editorial italic font-normal text-[#c8dac9] text-[1.08em]">
                We give it back.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base font-light">
              Thoughtful assisted living, memory care, and post-operative recovery
              in Vepery, Chennai — where clinical precision meets the quiet warmth
              of home.
            </p>

            {/* Primary Sage CTA + WhatsApp Secondary */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 rounded-sm bg-[#879f89] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-lg shadow-[#14284b]/20 hover:bg-[#738b75] transition"
              >
                Book a Private Visit
                <span aria-hidden="true">→</span>
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Hello ORA Senior Care, I would like to know more about your senior care residence in Vepery.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-white/30 bg-white/10 px-5 py-3.5 text-xs font-medium tracking-[0.08em] text-white backdrop-blur-sm hover:bg-white/20 transition"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                WhatsApp Care Desk
              </a>
            </div>
          </div>

          {/* Bottom-Right Subtle Frosted Quote Card */}
          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <div className="max-w-xs rounded-sm border border-white/20 bg-white/12 p-5 backdrop-blur-md">
              <p className="text-xs leading-relaxed text-white/90 font-light">
                “Warmth in every corridor, calm in every conversation, and
                dedicated doctors just a few steps away.”
              </p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-white/65">
                ORA Residence · Vepery, Chennai
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Key Stats Strip */}
      <div className="border-b border-[#e6e0d2] bg-[#f8f7f3]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[#e6e0d2]/70 px-6 sm:divide-y-0 lg:grid-cols-4 lg:px-10">
          {KEY_STATS.map((stat) => (
            <div key={stat.value} className="py-7 pr-6 lg:py-9">
              <div className="text-2xl font-light tracking-tight text-[#14284b] sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs font-medium text-[#14284b]/85">
                {stat.label}
              </div>
              <div className="mt-0.5 text-[11px] text-[#14284b]/55">
                {stat.detail}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
