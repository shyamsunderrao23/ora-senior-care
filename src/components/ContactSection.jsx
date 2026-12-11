import { useState } from 'react'
import { buildWhatsAppUrl, CONTACT_CONFIG } from '../config/contact'
import WhatsAppIcon from './WhatsAppIcon'

const CARE_TYPES = [
  'Assisted Living',
  'Memory & Dementia Care',
  'Post-Operative Recovery',
  'Short-Term Respite Stay',
  'Just Exploring / Tour',
]

const QUICK_TOPICS = [
  {
    label: 'Book a Visit',
    message:
      'Hello ORA Senior Care, I would like to schedule a private family visit to your Vepery residence.',
  },
  {
    label: 'Pricing & Plans',
    message:
      'Hello ORA Senior Care, could you please share details on your monthly care plans and suite options?',
  },
  {
    label: 'Memory Care',
    message:
      'Hello ORA Senior Care, I am inquiring about specialized memory and dementia care for my parent.',
  },
  {
    label: 'Post-Op Recovery',
    message:
      'Hello ORA Senior Care, I would like to know about short-term post-operative recovery and physiotherapy care.',
  },
]

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    careType: CARE_TYPES[0],
    preferredDate: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setError('')
    setSubmitted(false)
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const composeWhatsAppMessage = () => {
    const lines = [
      'Hello ORA Senior Care Team,',
      '',
      `Name: ${form.name || 'Not provided'}`,
      `Phone: ${form.phone || 'Not provided'}`,
      `Care Requirement: ${form.careType}`,
      form.preferredDate ? `Preferred Visit Date: ${form.preferredDate}` : null,
      form.message ? `Notes: ${form.message}` : null,
      '',
      'Please get in touch with me to discuss further.',
    ].filter(Boolean)
    return lines.join('\n')
  }

  const handleWhatsAppSubmit = () => {
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please enter your name and phone number before continuing.')
      return
    }
    const url = buildWhatsAppUrl(composeWhatsAppMessage())
    window.open(url, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  const handleCallbackSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim()) {
      setError('Please enter your name and phone number so we can call you back.')
      return
    }
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-[#f8f7f3] py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left Column — Direct Contact & Instant WhatsApp Desk */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#879f89]">
              Contact & Care Desk
            </p>
            <h2 className="mt-3 text-3xl font-light leading-[1.2] tracking-[-0.015em] text-[#14284b] sm:text-4xl">
              Let’s talk about your{' '}
              <span className="font-editorial italic font-normal text-[#1e3b6d]">
                loved one’s care.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#14284b]/65 font-light">
              Whether you’re planning ahead, transitioning from a hospital stay,
              or coordinating from abroad, our care advisors are here to listen
              with zero pressure.
            </p>

            {/* Instant WhatsApp Card */}
            <div className="mt-8 rounded-sm border border-[#879f89]/35 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]/15 text-[#1da851]">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[#14284b]">
                    WhatsApp Care Concierge
                  </h3>
                  <p className="text-xs text-[#14284b]/60">
                    Fastest response · Typically replies within minutes
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.16em] text-[#14284b]/50">
                Quick-start a conversation
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {QUICK_TOPICS.map((topic) => (
                  <a
                    key={topic.label}
                    href={buildWhatsAppUrl(topic.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-sm border border-[#14284b]/15 bg-[#f8f7f3] px-3 py-1.5 text-xs font-medium text-[#14284b] hover:border-[#25D366] hover:bg-[#25D366]/10 hover:text-[#14284b] transition"
                  >
                    {topic.label} ↗
                  </a>
                ))}
              </div>
            </div>

            {/* Direct Details */}
            <div className="mt-8 space-y-4 border-t border-[#e6e0d2] pt-6 text-sm text-[#14284b]/80">
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.14em] text-[#14284b]/50">
                  Phone
                </span>
                <a
                  href={`tel:${CONTACT_CONFIG.whatsappNumber}`}
                  className="font-medium text-[#14284b] hover:text-[#879f89] transition"
                >
                  {CONTACT_CONFIG.displayPhone}
                </a>
              </div>
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.14em] text-[#14284b]/50">
                  Email
                </span>
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  className="font-medium text-[#14284b] hover:text-[#879f89] transition"
                >
                  {CONTACT_CONFIG.email}
                </a>
              </div>
              <div className="flex items-start justify-between gap-4">
                <span className="text-xs uppercase tracking-[0.14em] text-[#14284b]/50">
                  Residence
                </span>
                <span className="text-right text-xs leading-relaxed text-[#14284b]/75 max-w-xs">
                  {CONTACT_CONFIG.address}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column — Private Visit & Care Inquiry Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleCallbackSubmit}
            className="rounded-sm border border-[#e6e0d2] bg-white p-7 shadow-sm sm:p-10"
          >
            <div className="flex items-center justify-between border-b border-[#e6e0d2]/80 pb-5">
              <div>
                <h3 className="text-xl font-light text-[#14284b]">
                  Schedule a Private Visit or Inquiry
                </h3>
                <p className="mt-1 text-xs text-[#14284b]/60">
                  Submit below for a callback, or send directly to our WhatsApp Care Desk.
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14284b]/70"
                >
                  Your Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Lakshmi Narayanan"
                  className="mt-2 w-full rounded-sm border border-[#14284b]/15 bg-[#faf9f5] px-4 py-3 text-sm text-[#14284b] placeholder:text-[#14284b]/35 focus:border-[#1e3b6d] focus:bg-white focus:outline-none transition"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14284b]/70"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98400 00000"
                  className="mt-2 w-full rounded-sm border border-[#14284b]/15 bg-[#faf9f5] px-4 py-3 text-sm text-[#14284b] placeholder:text-[#14284b]/35 focus:border-[#1e3b6d] focus:bg-white focus:outline-none transition"
                />
              </div>

              <div>
                <label
                  htmlFor="careType"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14284b]/70"
                >
                  Care Requirement
                </label>
                <select
                  id="careType"
                  name="careType"
                  value={form.careType}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-sm border border-[#14284b]/15 bg-[#faf9f5] px-4 py-3 text-sm text-[#14284b] focus:border-[#1e3b6d] focus:bg-white focus:outline-none transition"
                >
                  {CARE_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="preferredDate"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14284b]/70"
                >
                  Preferred Visit Date (Optional)
                </label>
                <input
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  value={form.preferredDate}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-sm border border-[#14284b]/15 bg-[#faf9f5] px-4 py-3 text-sm text-[#14284b] focus:border-[#1e3b6d] focus:bg-white focus:outline-none transition"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="message"
                className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#14284b]/70"
              >
                Tell us about your parent or loved one
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Share any mobility, medical, or timeline details you’d like our care director to know..."
                className="mt-2 w-full rounded-sm border border-[#14284b]/15 bg-[#faf9f5] px-4 py-3 text-sm text-[#14284b] placeholder:text-[#14284b]/35 focus:border-[#1e3b6d] focus:bg-white focus:outline-none transition"
              />
            </div>

            {error && (
              <p className="mt-4 rounded-sm bg-red-50 px-4 py-2.5 text-xs text-red-700 border border-red-200">
                {error}
              </p>
            )}

            {submitted && (
              <div className="mt-4 rounded-sm border border-[#879f89]/40 bg-[#879f89]/12 px-4 py-3 text-xs text-[#14284b]">
                <span className="font-semibold">Thank you, {form.name}.</span>{' '}
                Your inquiry has been received. Our Vepery care advisor will
                reach out shortly on <span className="font-medium">{form.phone}</span>.
              </div>
            )}

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleWhatsAppSubmit}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#25D366] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0c2d17] shadow-sm hover:bg-[#20bd5a] transition cursor-pointer"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Send via WhatsApp
              </button>

              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#1e3b6d] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#14284b] transition cursor-pointer"
              >
                Request a Callback →
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
