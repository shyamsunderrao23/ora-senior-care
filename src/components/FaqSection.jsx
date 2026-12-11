import { useState } from 'react'
import { buildWhatsAppUrl } from '../config/contact'
import WhatsAppIcon from './WhatsAppIcon'

const FAQS = [
  {
    q: 'What is included in the monthly care plan at ORA?',
    a: 'Our transparent all-inclusive plans cover private or companion suite accommodation, 24/7 nursing & attendant care, daily doctor rounds, freshly cooked South Indian & therapeutic meals, housekeeping, laundry, and daily engagement activities.',
  },
  {
    q: 'Can families visit anytime or take parents out for the day?',
    a: 'Yes! We welcome family visits daily between 9:00 AM and 7:00 PM with no rigid hospital-style restrictions. Families are always welcome to join for meals or take their loved ones out for family occasions.',
  },
  {
    q: 'How do you handle medical emergencies?',
    a: 'We have 24/7 on-site nursing, geriatric doctor supervision, emergency stabilization protocols, and 24/7 ambulance tie-ups. Because we are located in Vepery, Apollo Hospitals, MMC, and Billroth are all within 7–12 minutes.',
  },
  {
    q: 'Do you care for dementia, Alzheimer’s, and bedridden seniors?',
    a: 'Yes. Our clinical team is specially trained in dementia & Alzheimer’s care, post-stroke rehabilitation, mobility assistance, and high-dependency geriatric nursing — all delivered with warmth and dignity.',
  },
  {
    q: 'We are an NRI family — how will we stay updated?',
    a: 'Our care coordinators provide regular WhatsApp health & wellness updates, share photos of activities, and arrange scheduled video calls so you always feel close to your parents.',
  },
  {
    q: 'Can we try a short-term stay before deciding long-term?',
    a: 'Absolutely. Many families start with a 1-to-4 week respite or trial stay so both the parent and family can experience ORA’s warmth and clinical care firsthand.',
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="bg-[#faf9f5] py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-10">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#879f89]">
            Common Questions
          </p>
          <h2 className="mt-2.5 text-3xl font-light tracking-[-0.015em] text-[#14284b] sm:text-4xl">
            Answers for{' '}
            <span className="font-editorial italic font-normal text-[#1e3b6d]">
              peace of mind.
            </span>
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#e6e0d2] rounded-md border border-[#e6e0d2] bg-white">
          {FAQS.map((item, idx) => {
            const isOpen = idx === openIndex
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                >
                  <span className="text-sm font-semibold text-[#14284b]">
                    {item.q}
                  </span>
                  <span className="shrink-0 text-lg font-light text-[#879f89]">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-xs leading-relaxed text-[#14284b]/70 sm:text-sm font-light">
                    {item.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-[#14284b]/65">
            Have a specific question about your parent’s condition or monthly costs?
          </p>
          <a
            href={buildWhatsAppUrl(
              'Hello ORA Senior Care, I have a quick question about care plans and availability.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-sm bg-[#25D366] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#0c2d17] hover:bg-[#20bd5a] transition"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Ask Our Care Advisor on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
