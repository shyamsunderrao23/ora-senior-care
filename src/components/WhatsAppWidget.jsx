import { useState } from 'react'
import { buildWhatsAppUrl, CONTACT_CONFIG } from '../config/contact'
import WhatsAppIcon from './WhatsAppIcon'

const PRESET_MESSAGES = [
  'I’d like monthly pricing & care plans',
  'Book a free visit to ORA Vepery',
  'Inquiring about dementia / memory care',
]

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false)
  const [customMessage, setCustomMessage] = useState('')

  const handleSend = (e) => {
    e.preventDefault()
    const text =
      customMessage.trim() ||
      'Hello ORA Senior Care, I would like to speak with your care advisor.'
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer')
    setCustomMessage('')
    setOpen(false)
  }

  return (
    <>
      {/* Desktop Floating WhatsApp Concierge */}
      <div className="fixed bottom-5 right-5 z-50 hidden flex-col items-end md:flex">
        {open && (
          <div className="mb-3 w-80 overflow-hidden rounded-lg border border-[#14284b]/15 bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#14284b] px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#25D366]" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-wide">
                    {CONTACT_CONFIG.brandName}
                  </p>
                  <p className="text-[10px] text-white/70">
                    Care Advisor · Replies in minutes
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded p-1 text-white/70 hover:bg-white/10 hover:text-white cursor-pointer"
                aria-label="Close WhatsApp chat"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="bg-[#f8f7f3] p-4">
              <div className="rounded-md bg-white p-3 text-xs leading-relaxed text-[#14284b]/85 shadow-xs border border-[#e6e0d2]/70">
                Namaste! Looking for assisted living, memory care, or post-op recovery in Chennai? Tap a topic below:
              </div>

              <div className="mt-3 flex flex-col gap-1.5">
                {PRESET_MESSAGES.map((msg) => (
                  <a
                    key={msg}
                    href={buildWhatsAppUrl(msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-[#14284b]/12 bg-white px-3 py-2 text-left text-[11px] font-medium text-[#14284b] hover:border-[#25D366] hover:bg-[#25D366]/10 transition"
                  >
                    {msg} ↗
                  </a>
                ))}
              </div>
            </div>

            <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-[#e6e0d2] bg-white p-2.5">
              <input
                type="text"
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 bg-transparent px-2 py-1.5 text-xs text-[#14284b] placeholder:text-[#14284b]/40 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-md bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-[#0c2d17] hover:bg-[#20bd5a] transition cursor-pointer"
              >
                Send
              </button>
            </form>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Open WhatsApp Care Concierge"
          className="flex items-center gap-2.5 rounded-full bg-[#25D366] py-3 pl-4 pr-5 text-[#0c2d17] shadow-xl shadow-[#14284b]/25 hover:bg-[#20bd5a] transition cursor-pointer"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span className="text-xs font-semibold tracking-wide">
            WhatsApp Us
          </span>
        </button>
      </div>

      {/* Sticky Mobile Bottom PPC Conversion Bar (Call + WhatsApp + Book Visit) */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-white/15 bg-[#14284b] shadow-2xl md:hidden">
        <a
          href={`tel:${CONTACT_CONFIG.whatsappNumber}`}
          className="flex items-center justify-center gap-1.5 py-3.5 text-xs font-semibold text-white border-r border-white/10"
        >
          Call Now
        </a>
        <a
          href={buildWhatsAppUrl(
            'Hello ORA Senior Care, I found you on Google and would like pricing & visit details.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 bg-[#25D366] py-3.5 text-xs font-semibold text-[#0c2d17]"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp
        </a>
        <a
          href="#contact"
          className="flex items-center justify-center gap-1.5 bg-[#879f89] py-3.5 text-xs font-semibold text-white"
        >
          Book Visit
        </a>
      </div>
    </>
  )
}
