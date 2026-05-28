import { MapPin, Phone, Mail, Globe, Share2, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl, siteConfig } from '../config/siteConfig'
import { useWhatsAppReserve } from '../hooks/useWhatsAppReserve'

export default function Footer() {
  const { brand, contact, address, social, navLinks, copyright } = siteConfig
  const reserveWhatsApp = useWhatsAppReserve()

  return (
    <footer id="contacto" className="bg-charcoal-900 text-white">
      <div className="section-padding !py-16">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div className="lg:col-span-1">
            <p className="font-serif text-xl tracking-wider">{brand.name}</p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-gold-400/80">
              {brand.tagline}
            </p>
            <div className="mt-6 flex gap-4">
              <SocialLink href={social.instagram} label="Instagram" icon={Share2} />
              <SocialLink href={social.facebook} label="Facebook" icon={Globe} />
              <SocialLink href={social.tripadvisor} label="TripAdvisor" icon={Globe} />
            </div>
          </div>

          {/* Navegación */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Enlaces
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/70 transition hover:text-gold-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Contacto
            </h3>
            <ul className="mt-5 space-y-4">
              <li>
                <a
                  href={contact.phoneHref}
                  className="flex items-start gap-3 text-sm text-white/70 transition hover:text-white"
                >
                  <Phone size={16} className="mt-0.5 shrink-0 text-gold-400" />
                  <span>
                    <span className="block text-white/90">{contact.phoneDisplay}</span>
                    <span className="mt-0.5 block text-xs text-white/50">
                      Llamadas y WhatsApp
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl(contact.whatsappMessage, contact.whatsappSecondaryNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-white/70 transition hover:text-white"
                >
                  <MessageCircle size={16} className="mt-0.5 shrink-0 text-[#25D366]" />
                  <span>
                    <span className="block text-white/90">{contact.whatsappSecondaryDisplay}</span>
                    <span className="mt-0.5 block text-xs text-white/50">Solo WhatsApp</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={contact.emailHref}
                  className="flex items-center gap-3 text-sm text-white/70 transition hover:text-white"
                >
                  <Mail size={16} className="text-gold-400" />
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/70">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold-400" />
                {address.street}
              </li>
            </ul>
          </div>

          {/* Reserva rápida */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
              Reservas
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              Sin registro ni login. Escribinos por WhatsApp y confirmamos tu estadía en minutos.
            </p>
            <button
              type="button"
              onClick={reserveWhatsApp}
              className="mt-6 inline-block text-sm font-medium uppercase tracking-wider text-[#25D366] transition hover:text-[#20bd5a]"
            >
              WhatsApp directo →
            </button>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-7xl border-t border-white/10 pt-8 text-center">
          <p className="text-xs text-white/40">{copyright}</p>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({ href, label, icon: Icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-gold-400 hover:text-gold-400"
    >
      <Icon size={18} strokeWidth={1.5} />
    </a>
  )
}
