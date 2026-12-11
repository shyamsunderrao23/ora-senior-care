import { useEffect, useState } from 'react'
import { CONTACT_CONFIG } from '../config/contact'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Spaces', href: '#spaces' },
  { label: 'Why ORA', href: '#compare' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#14284b]/95 backdrop-blur-md shadow-lg shadow-[#14284b]/15 py-3.5'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Brand Logo inside Banner */}
        <a href="#top" onClick={() => setMenuOpen(false)} className="flex items-center">
          <img
            src="/images/ora-logo-light.png"
            alt="ORA Senior Care"
            className="h-9 w-auto object-contain sm:h-10"
          />
        </a>

        {/* Desktop Anchor Links */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-[0.06em] text-white/80 hover:text-white transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions + Animated Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${CONTACT_CONFIG.whatsappNumber}`}
            className="hidden items-center gap-1.5 text-xs font-medium text-white/90 hover:text-white transition sm:inline-flex"
          >
            {CONTACT_CONFIG.displayPhone}
          </a>

          <a
            href="#contact"
            className="rounded-sm bg-[#879f89] px-4 py-2 text-xs font-semibold tracking-wide text-white hover:bg-[#738b75] transition"
          >
            Book a Visit
          </a>

          {/* Animated Hamburger / Close Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="relative inline-flex h-9 w-9 flex-col items-center justify-center rounded-sm border border-white/25 text-white hover:bg-white/10 transition lg:hidden cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span
              className={`block h-0.5 w-4 rounded-full bg-white transition-all duration-300 ease-in-out ${
                menuOpen ? 'translate-y-[3px] rotate-45' : '-translate-y-1'
              }`}
            />
            <span
              className={`block h-0.5 w-4 rounded-full bg-white transition-all duration-300 ease-in-out ${
                menuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'
              }`}
            />
            <span
              className={`block h-0.5 w-4 rounded-full bg-white transition-all duration-300 ease-in-out ${
                menuOpen ? '-translate-y-[3px] -rotate-45' : 'translate-y-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Smooth Accordion Slide-Down Mobile Menu Drawer */}
      <div
        className={`grid transition-all duration-300 ease-in-out lg:hidden ${
          menuOpen
            ? 'mt-3 grid-rows-[1fr] opacity-100'
            : 'mt-0 grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Mobile navigation"
            className={`border-t border-white/10 bg-[#14284b] px-6 py-5 transition-transform duration-300 ease-in-out ${
              menuOpen ? 'translate-y-0' : '-translate-y-2'
            }`}
          >
            <div className="flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-sm font-medium tracking-wide text-white/90 hover:text-[#c8dac9] transition"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
              <a
                href={`tel:${CONTACT_CONFIG.whatsappNumber}`}
                className="rounded-sm border border-white/20 px-4 py-2.5 text-center text-xs font-medium text-white hover:bg-white/10 transition"
              >
                Call {CONTACT_CONFIG.displayPhone}
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="rounded-sm bg-[#879f89] px-4 py-2.5 text-center text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#738b75] transition"
              >
                Book a Private Visit
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
