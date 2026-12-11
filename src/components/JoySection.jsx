const LIFE_PILLARS = [
  {
    num: '01',
    title: 'Therapeutic Dining',
    description:
      'Freshly prepared, nutritionist-designed South Indian & comfort meals tailored to every resident’s palate and health plan.',
  },
  {
    num: '02',
    title: 'Cognitive & Creative Clubs',
    description:
      'Carnatic & retro music evenings, art, memory workshops, and gentle storytelling circles that spark curiosity.',
  },
  {
    num: '03',
    title: 'Gentle Daily Movement',
    description:
      'Guided physiotherapy, chair yoga, breathwork, and assisted walks to protect strength, balance, and confidence.',
  },
  {
    num: '04',
    title: 'Family Celebrations',
    description:
      'Festivals, birthdays, and Sunday family lunches — keeping traditions alive and loved ones joyfully involved.',
  },
]

export default function JoySection() {
  return (
    <section
      id="life"
      className="relative overflow-hidden bg-[#1e3b6d] py-24 text-white lg:py-32"
    >
      {/* Full-bleed Architectural Background */}
      <img
        src="/images/joy-lounge.jpg"
        alt="Calm evening lounge at ORA Senior Care"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Deep Royal Navy Atmospheric Overlay (matching reference) */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#14284b]/95 via-[#1e3b6d]/82 to-[#1e3b6d]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#14284b]/90 via-transparent to-[#14284b]/40" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Editorial Statement */}
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#b7cdb9]">
            Life at ORA
          </p>
          <h2 className="mt-4 text-3xl font-light leading-[1.18] tracking-[-0.015em] text-white sm:text-4xl lg:text-[46px]">
            Joy is not a luxury.
            <br />
            <span className="font-editorial italic font-normal text-[#c8dac9] text-[1.08em]">
              It is essential. It is a clinical outcome.
            </span>
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-white/75 font-light sm:text-base">
            Loneliness accelerates decline; belonging restores vitality. Every
            week at ORA is purposefully rhythm-built around warmth, laughter,
            gentle movement, and genuine companionship.
          </p>
        </div>

        {/* Hairline Divider */}
        <div className="mt-16 border-t border-white/15 pt-10 lg:mt-20">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {LIFE_PILLARS.map((pillar) => (
              <div key={pillar.num}>
                <span className="text-xs font-medium tracking-[0.2em] text-[#a9c2ab]">
                  {pillar.num}
                </span>
                <h3 className="mt-2.5 text-sm font-semibold tracking-wide text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/70 font-light">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
