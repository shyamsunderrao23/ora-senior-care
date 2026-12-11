const STEPS = [
  {
    num: '01',
    title: '2-Minute Call or WhatsApp',
    description:
      'Tell our care advisor about your parent’s health, mobility, and preferences. Get transparent monthly plan estimates immediately.',
  },
  {
    num: '02',
    title: 'Private Family Tour in Vepery',
    description:
      'Visit ORA in person (or via live video tour for NRI families). Meet our doctors, inspect suites, and taste our homestyle kitchen.',
  },
  {
    num: '03',
    title: 'Gentle, Stress-Free Move-In',
    description:
      'Our clinical team creates a personalized care & meal plan so your loved one settles in comfortably from day one.',
  },
]

export default function HowItWorksSection() {
  return (
    <section className="bg-[#14284b] py-16 text-white lg:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#a9c2ab]">
              Simple Admission Process
            </p>
            <h2 className="mt-2.5 text-3xl font-light tracking-[-0.015em] text-white sm:text-4xl">
              From your first call to{' '}
              <span className="font-editorial italic font-normal text-[#c8dac9]">
                complete peace of mind.
              </span>
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-[#879f89] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#738b75] transition"
          >
            Start Step 1 — Free Consultation →
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="rounded-md border border-white/12 bg-white/5 p-6 backdrop-blur-xs"
            >
              <span className="text-xs font-semibold tracking-[0.2em] text-[#a9c2ab]">
                STEP {step.num}
              </span>
              <h3 className="mt-3 text-lg font-medium text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/75 font-light sm:text-sm">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
