const SERVICES_URL = 'https://oraseniorcare.com/services'

const SERVICES = [
  {
    num: '01',
    title: 'Assisted Living',
    description:
      'Independent living with round-the-clock nursing support, medication management, and dignity-first care.',
  },
  {
    num: '02',
    title: 'Transition Care',
    description:
      'Expert nursing and rehabilitation that carries seniors safely from hospital discharge back to daily life.',
  },
  {
    num: '03',
    title: 'Palliative Care',
    description:
      'Compassionate symptom management and family support that preserves comfort and dignity.',
  },
  {
    num: '04',
    title: 'Oncology Support',
    description:
      'Specialised nursing, nutrition, and rehabilitation throughout the cancer treatment journey.',
  },
  {
    num: '05',
    title: 'Rehabilitation',
    description:
      'Physiotherapy-led programmes that rebuild strength, mobility, and independence.',
  },
]

export default function CareProgramsSection() {
  return (
    <section id="services" className="bg-[#faf9f5] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Eyebrow & Heading */}
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#879f89]">
          What We Offer
        </p>
        <h2 className="mt-3 max-w-xl text-3xl font-light leading-[1.18] tracking-[-0.015em] text-[#1e3b6d] sm:text-4xl lg:text-[44px]">
          Five ways we care for your family.
        </h2>

        {/* 5-Column Editorial Hairline-Divided Grid */}
        <div className="mt-14 grid grid-cols-1 divide-y divide-[#14284b]/10 sm:grid-cols-2 sm:divide-y-0 sm:gap-y-10 lg:grid-cols-5 lg:gap-y-0 lg:divide-x lg:divide-[#14284b]/10">
          {SERVICES.map((service, index) => (
            <div
              key={service.num}
              className={`flex flex-col justify-between py-8 sm:py-4 lg:py-2 ${
                index === 0
                  ? 'lg:pr-7'
                  : index === SERVICES.length - 1
                    ? 'lg:pl-7'
                    : 'lg:px-7'
              }`}
            >
              <div>
                <span className="text-xs font-medium tracking-[0.14em] text-[#879f89]">
                  {service.num}
                </span>
                <h3 className="mt-3 text-lg font-medium tracking-tight text-[#1e3b6d]">
                  {service.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#14284b]/65 font-light sm:text-[13px]">
                  {service.description}
                </p>
              </div>

              <div className="mt-7">
                <a
                  href={SERVICES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6b7a6e] hover:text-[#14284b] transition"
                >
                  Learn More
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
