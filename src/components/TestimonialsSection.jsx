import { useRef, useState } from 'react'

const TESTIMONIALS = [
  {
    rating: '★★★★★',
    tag: 'Post-Stroke Recovery',
    quote:
      'We spent six exhausting months trying to manage nurses at home after Appa’s stroke. Within two weeks at ORA, he was smiling at breakfast again, doing physiotherapy daily, and we finally slept peacefully.',
    author: 'Meenakshi R.',
    role: 'Daughter of Resident · Chennai',
  },
  {
    rating: '★★★★★',
    tag: 'NRI Family Care',
    quote:
      'Living in the US, our biggest fear was an emergency we couldn’t reach in time. The ORA team sends us thoughtful WhatsApp updates every week, arranges video calls, and treats Amma like their own family.',
    author: 'Karthik & Priya S.',
    role: 'NRI Family · California, USA',
  },
  {
    rating: '★★★★★',
    tag: 'Clinical Excellence',
    quote:
      'As a physician myself, I walked in inspecting hygiene, vitals protocols, and staff ratios. What won me over wasn’t just the clinical rigour — it was how gently every nurse spoke to my mother.',
    author: 'Dr. Arvind Natarajan',
    role: 'Son of Resident · Anna Nagar',
  },
]

function TestimonialCard({ item }) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-md border border-white/12 bg-white/5 p-6 backdrop-blur-xs">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs tracking-widest text-[#facc15]">
            {item.rating}
          </span>
          <span className="rounded-sm bg-white/10 px-2 py-0.5 text-[10px] font-medium text-[#c8dac9]">
            {item.tag}
          </span>
        </div>
        <blockquote className="mt-4 text-sm leading-relaxed text-white/85 font-light">
          “{item.quote}”
        </blockquote>
      </div>
      <figcaption className="mt-6 border-t border-white/10 pt-4">
        <div className="text-xs font-semibold tracking-wide text-white">
          {item.author}
        </div>
        <div className="mt-0.5 text-[11px] text-[#a9c2ab]">{item.role}</div>
      </figcaption>
    </figure>
  )
}

export default function TestimonialsSection() {
  const [activeSlide, setActiveSlide] = useState(0)
  const touchStartX = useRef(0)

  const goPrev = () =>
    setActiveSlide((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    )
  const goNext = () =>
    setActiveSlide((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    )

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    const delta = touchStartX.current - e.changedTouches[0].clientX
    if (delta > 40) goNext()
    if (delta < -40) goPrev()
  }

  return (
    <section id="reviews" className="bg-[#1e3b6d] py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#a9c2ab]">
              Verified Family Reviews · 4.9 / 5 Rating
            </p>
            <h2 className="mt-2.5 max-w-xl text-3xl font-light leading-[1.2] tracking-[-0.015em] text-white sm:text-4xl">
              The ones who know us best{' '}
              <span className="font-editorial italic font-normal text-[#c8dac9] text-[1.06em]">
                are the ones who visited.
              </span>
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 border-b border-white/40 pb-1 text-xs font-medium tracking-[0.08em] text-white hover:border-[#879f89] hover:text-[#c8dac9] transition"
          >
            Book your own family visit →
          </a>
        </div>

        {/* Mobile Single-Card Carousel (1 review per slide) */}
        <div className="mt-10 md:hidden">
          <div
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-300 ease-out"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {TESTIMONIALS.map((item) => (
                <div key={item.author} className="w-full shrink-0 px-0.5">
                  <TestimonialCard item={item} />
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Slide Controls & Dots */}
          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.author}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Go to review ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeSlide
                      ? 'w-6 bg-[#879f89]'
                      : 'w-2 bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous review"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-sm text-white hover:bg-white/15 transition cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next review"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-sm text-white hover:bg-white/15 transition cursor-pointer"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Desktop 3-Column Grid */}
        <div className="mt-10 hidden gap-6 md:grid md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <TestimonialCard key={item.author} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
