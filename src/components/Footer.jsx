import { buildWhatsAppUrl, CONTACT_CONFIG } from '../config/contact'
import WhatsAppIcon from './WhatsAppIcon'

export default function Footer() {
  return (
    <footer className="bg-[#112447] py-12 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center lg:px-10">
        {/* Brand */}
        <div>
          <img
            src="/images/ora-logo-light.png"
            alt="ORA Senior Care"
            className="h-9 w-auto object-contain"
          />
          <p className="mt-2.5 text-xs text-white/55 font-light">
            Luxury Assisted Living & Clinical Senior Care · {CONTACT_CONFIG.shortLocation}
          </p>
        </div>

        {/* Links */}
        <nav className="flex flex-wrap gap-6 text-xs text-white/70" aria-label="Footer navigation">
          <a href="#philosophy" className="hover:text-white transition">
            Our Care
          </a>
          <a href="#spaces" className="hover:text-white transition">
            Spaces
          </a>
          <a href="#life" className="hover:text-white transition">
            Life at ORA
          </a>
          <a href="#compare" className="hover:text-white transition">
            Compare
          </a>
          <a href="#location" className="hover:text-white transition">
            Location
          </a>
          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>
        </nav>

        {/* Right Meta */}
        <div className="flex flex-col items-start gap-1 text-xs text-white/55 md:items-end">
          <a
            href={buildWhatsAppUrl(
              'Hello ORA Senior Care, I would like to connect with your care team.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#a9c2ab] hover:text-white transition"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            WhatsApp: {CONTACT_CONFIG.displayPhone}
          </a>
          <p className="text-[11px] text-white/40">
            © {new Date().getFullYear()} {CONTACT_CONFIG.brandName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
