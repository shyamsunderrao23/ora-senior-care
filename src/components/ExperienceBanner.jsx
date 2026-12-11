import { buildWhatsAppUrl, CONTACT_CONFIG } from '../config/contact'
import WhatsAppIcon from './WhatsAppIcon'

export default function ExperienceBanner() {
  return (
    <section className="bg-[#879f89] px-6 py-24 text-center text-white lg:py-32">
      <div className="mx-auto max-w-2xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-white/80">
          Experience ORA
        </p>

        <h2 className="mt-5 text-4xl font-light leading-[1.15] tracking-[-0.02em] text-white sm:text-5xl lg:text-[56px]">
          Some things are
          <br />
          only
          <br />
          <span className="font-editorial italic font-normal text-[1.08em]">
            felt in person.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-white/90 font-light">
          Walk through our sunlit lounges, meet our geriatric nurses over a cup
          of filter coffee, and feel the quiet calm of ORA for yourself.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 rounded-sm bg-[#1e3b6d] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-lg shadow-[#14284b]/20 hover:bg-[#14284b] transition"
          >
            Schedule a Private Visit
            <span aria-hidden="true">→</span>
          </a>

          <a
            href={buildWhatsAppUrl(
              'Hello ORA Senior Care, I would like to book an in-person tour of the residence in Vepery.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm border border-white/45 bg-white/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-white/20 transition"
          >
            <WhatsAppIcon className="h-4 w-4 text-white" />
            Book on WhatsApp
          </a>
        </div>

        <p className="mt-7 text-xs text-white/80 font-light">
          {CONTACT_CONFIG.visitingHours} · {CONTACT_CONFIG.shortLocation}
        </p>
      </div>
    </section>
  )
}
