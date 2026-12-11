const PILLARS = [
  {
    title: 'Round-the-Clock Geriatric Doctors',
    description:
      'On-site medical oversight with proactive daily rounds, vitals tracking, and immediate clinical escalation when needed.',
  },
  {
    title: 'Personalized Care Ratios',
    description:
      'Trained caregivers who know your parent’s morning tea, favourite ragas, mobility rhythms, and medication schedules by heart.',
  },
  {
    title: 'Seamless Hospital Continuity',
    description:
      'Structured coordination with Chennai’s top multi-specialty hospitals, ambulance readiness, and specialist consultations.',
  },
  {
    title: 'Family Transparency & Warmth',
    description:
      'Regular updates on WhatsApp, effortless video calls for NRI families, and welcoming open visiting hours every day.',
  },
]

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="bg-[#1e3b6d] py-20 text-white lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left Column */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#a9c2ab]">
              Our Philosophy
            </p>
            <h2 className="mt-4 text-3xl font-light leading-[1.2] tracking-[-0.015em] text-white sm:text-4xl lg:text-[42px]">
              We don’t treat symptoms.{' '}
              <span className="font-editorial italic font-normal text-[#b7cdb9] text-[1.08em]">
                We soothe emotions.
              </span>
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-white/75 font-light">
              Clinical excellence is our baseline, never our ceiling. At ORA,
              every care journey begins by listening — honoring your parent’s
              independence, dignity, and emotional comfort alongside their
              medical needs.
            </p>
          </div>

          <div className="mt-10">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border-b border-white/40 pb-1 text-xs font-medium tracking-[0.1em] text-white/90 hover:border-[#879f89] hover:text-[#c8dac9] transition"
            >
              Speak with our care director
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Right Column — 4 Clinical Pillars */}
        <div className="lg:col-span-7">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/50">
            How We Care
          </p>
          <div className="mt-4 divide-y divide-white/12 border-t border-b border-white/12">
            {PILLARS.map((item) => (
              <div key={item.title} className="flex gap-4 py-6">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#879f89]" />
                <div>
                  <h3 className="text-sm font-medium tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/70 font-light sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
