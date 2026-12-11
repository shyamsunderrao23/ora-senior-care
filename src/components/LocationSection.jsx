import { CONTACT_CONFIG } from '../config/contact'

const NEARBY_HOSPITALS = [
  {
    name: 'Apollo Hospitals, Greams Road',
    detail: '~10 mins · Tertiary multi-specialty & cardiac excellence',
  },
  {
    name: 'Rajiv Gandhi Govt. General Hospital / MMC',
    detail: '~8 mins · Rapid critical & trauma care access',
  },
  {
    name: 'Billroth & Kilpauk Medical Centres',
    detail: '~7 mins · Specialist consultations & diagnostics',
  },
  {
    name: 'Egmore & Central Chennai Transit',
    detail: '~6 mins · Convenient access for visiting family members',
  },
  {
    name: 'Purasawalkam & Kilpauk Neighbourhoods',
    detail: '~5 mins · Familiar residential warmth & temples nearby',
  },
]

export default function LocationSection() {
  return (
    <section id="location" className="grid grid-cols-1 lg:grid-cols-2">
      {/* Left Column — Deep Midnight Navy (#14284b) */}
      <div className="bg-[#14284b] px-6 py-20 text-white sm:px-12 lg:px-16 lg:py-24 xl:px-24">
        <div className="mx-auto max-w-lg lg:ml-auto lg:mr-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#a9c2ab]">
            Vepery, Chennai
          </p>
          <h2 className="mt-3 text-3xl font-light leading-[1.2] tracking-[-0.015em] text-white sm:text-4xl">
            Close to many hospitals.{' '}
            <span className="font-editorial italic font-normal text-[#c8dac9] text-[1.06em]">
              Far from feeling like one.
            </span>
          </h2>

          <ul className="mt-8 space-y-4 text-sm text-white/75 font-light">
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#879f89]" />
              <span>
                Located in the heart of central Chennai so family visits fit
                naturally into your week — not a two-hour highway commute.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#879f89]" />
              <span>
                Under 3 km from Chennai’s leading multi-specialty hospitals with
                24/7 ambulance tie-ups for instant emergency continuity.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#879f89]" />
              <span>
                Tucked inside a peaceful residential pocket with warm daylight,
                greenery, and zero clinical harshness.
              </span>
            </li>
          </ul>

          <div className="mt-10 border-t border-white/15 pt-6">
            <p className="text-xs leading-relaxed text-white/65">
              {CONTACT_CONFIG.address}
            </p>
            <a
              href={CONTACT_CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 border-b border-white/40 pb-1 text-xs font-medium tracking-[0.1em] text-white hover:border-[#879f89] hover:text-[#c8dac9] transition"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </div>

      {/* Right Column — Warm Off-White (#faf9f5) */}
      <div className="bg-[#faf9f5] px-6 py-20 sm:px-12 lg:px-16 lg:py-24 xl:px-24">
        <div className="mx-auto max-w-lg lg:ml-0 lg:mr-auto">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#879f89]">
            Nearby Hospitals & Landmarks
          </p>

          <div className="mt-6 divide-y divide-[#14284b]/10 border-t border-b border-[#14284b]/10">
            {NEARBY_HOSPITALS.map((place) => (
              <div key={place.name} className="py-5">
                <h3 className="text-sm font-semibold text-[#14284b]">
                  {place.name}
                </h3>
                <p className="mt-1 text-xs text-[#14284b]/65 font-light">
                  {place.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
