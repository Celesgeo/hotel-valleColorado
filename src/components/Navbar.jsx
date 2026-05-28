import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import { useScrollNavbar } from '../hooks/useScrollNavbar'
import { useWhatsAppReserve } from '../hooks/useWhatsAppReserve'

export default function Navbar() {
  const scrolled = useScrollNavbar()
  const [mobileOpen, setMobileOpen] = useState(false)
  const { brand, navLinks } = siteConfig
  const reserveWhatsApp = useWhatsAppReserve()

  const handleNav = (href) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 shadow-[0_4px_30px_rgba(0,0,0,0.06)] backdrop-blur-md'
          : 'bg-gradient-to-b from-charcoal-900/50 to-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        {/* Logo — CAMBIAR: siteConfig.brand.logo y useTextLogo */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault()
            handleNav('#inicio')
          }}
          className="group flex items-center gap-3"
        >
          {brand.useTextLogo ? (
            <div className="flex flex-col">
              <span
                className={`font-serif text-sm tracking-[0.15em] md:text-base ${
                  scrolled ? 'text-charcoal-900' : 'text-white'
                }`}
              >
                VALLE COLORADO
              </span>
              <span
                className={`text-[9px] uppercase tracking-[0.3em] ${
                  scrolled ? 'text-gold-600' : 'text-gold-400'
                }`}
              >
                Hotel & Cabañas
              </span>
            </div>
          ) : (
            <img src={brand.logo} alt={brand.logoAlt} className="h-10 w-auto" />
          )}
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                type="button"
                onClick={() => handleNav(link.href)}
                className={`text-xs font-medium uppercase tracking-[0.15em] transition-colors duration-300 hover:text-gold-500 ${
                  scrolled ? 'text-charcoal-800/80' : 'text-white/90'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <button type="button" onClick={reserveWhatsApp} className="btn-primary !py-2.5 !px-6 !text-xs">
              Reservar
            </button>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          type="button"
          className={`lg:hidden p-2 ${scrolled ? 'text-charcoal-900' : 'text-white'}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-charcoal-900/95 backdrop-blur-lg lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.href)}
                    className="w-full py-3 text-left text-sm uppercase tracking-[0.15em] text-white/90 hover:text-gold-400"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="pt-4">
                <button type="button" onClick={reserveWhatsApp} className="btn-primary w-full">
                  Reservar
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
