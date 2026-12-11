const HOME_ICU_COSTS = [
  {
    title: 'Unreliable Attendants',
    description:
      'Frequent no-shows, sudden turnover, and inconsistent clinical training leave families scrambling at midnight.',
  },
  {
    title: 'Hidden Equipment & Setup',
    description:
      'Hospital beds, oxygen concentrators, monitors, nursing shifts, and emergency transport quickly escalate monthly bills.',
  },
  {
    title: 'Quiet Social Isolation',
    description:
      'Spending every day confined to one bedroom leads to disengagement, low mood, and faster cognitive decline.',
  },
  {
    title: 'Family Caregiver Burnout',
    description:
      'Managing shifts, medicines, and medical anxiety alone takes an unseen emotional toll on adult children.',
  },
]

const ORA_ADVANTAGES = [
  {
    title: 'All-Inclusive Clinical Team',
    description:
      'Geriatric doctors, registered nurses, physiotherapists, and trained caregivers working together under one roof.',
  },
  {
    title: 'Purpose-Built Senior Safety',
    description:
      'Anti-slip corridors, grab-assisted baths, 24/7 power backup, and instant nurse-call systems built into every room.',
  },
  {
    title: 'A Thriving Daily Community',
    description:
      'Warm sunlit lounges, shared meals, music, and meaningful peer friendships that keep spirits bright.',
  },
  {
    title: 'Transparent Peace of Mind',
    description:
      'One predictable monthly care plan with zero staffing headaches — so when you visit, you simply get to be family again.',
  },
]

export default function ComparisonSection() {
  return (
    <section id="compare" className="grid grid-cols-1 lg:grid-cols-2">
      {/* Left Column — Warm Sand (#e6e0d2) */}
      <div className="bg-[#e6e0d2] px-6 py-20 sm:px-12 lg:px-16 lg:py-24 xl:px-24">
        <div className="mx-auto max-w-lg lg:ml-auto lg:mr-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#14284b]/60">
            An Honest Comparison
          </p>
          <h2 className="mt-3 text-3xl font-light leading-[1.2] tracking-[-0.015em] text-[#14284b] sm:text-4xl">
            A home ICU costs more than ORA —{' '}
            <span className="font-editorial italic font-normal text-[#1e3b6d]">
              in more ways than one.
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#14284b]/70 font-light">
            Many families try piecing together 24/7 care at home first. Beyond
            the financial surprises, the hidden cost is isolation and constant
            family stress.
          </p>

          <p className="mt-10 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#14284b]/55">
            The Hidden Cost of Home Care
          </p>
          <div className="mt-4 divide-y divide-[#14284b]/12 border-t border-[#14284b]/12">
            {HOME_ICU_COSTS.map((item) => (
              <div key={item.title} className="flex gap-3.5 py-5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14284b]/40" />
                <div>
                  <h3 className="text-sm font-semibold text-[#14284b]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#14284b]/70 font-light sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column — Warm Off-White (#faf9f5) */}
      <div className="bg-[#faf9f5] px-6 py-20 sm:px-12 lg:px-16 lg:py-24 xl:px-24">
        <div className="mx-auto max-w-lg lg:ml-0 lg:mr-auto lg:pt-20">
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#879f89]">
            The ORA Advantage
          </p>
          <div className="mt-4 divide-y divide-[#14284b]/10 border-t border-[#14284b]/10">
            {ORA_ADVANTAGES.map((item) => (
              <div key={item.title} className="flex gap-3.5 py-6">
                <span className="mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#879f89]/20 text-[10px] font-bold text-[#5c785f]">
                  ✓
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#14284b]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#14284b]/65 font-light sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border-b border-[#14284b] pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#14284b] hover:border-[#879f89] hover:text-[#879f89] transition"
            >
              Request transparent monthly plans →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
