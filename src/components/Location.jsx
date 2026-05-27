import { ExternalLink, MapPin } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import SectionHeading from './ui/SectionHeading'
import ScrollReveal from './ui/ScrollReveal'

export default function Location() {
  const { address } = siteConfig

  return (
    <section
      id="ubicacion"
      className="section-padding bg-white"
      aria-labelledby="location-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              label="Ubicación"
              title="Villa Unión, La Rioja"
              subtitle="Ubicado estratégicamente para descubrir Talampaya, Laguna Brava y los paisajes únicos riojanos."
              align="left"
            />

            <ScrollReveal delay={0.15}>
              <div className="flex items-start gap-3 text-charcoal-800/75">
                <MapPin className="mt-1 shrink-0 text-gold-600" size={20} strokeWidth={1.5} />
                <p className="text-base leading-relaxed">{address.street}</p>
              </div>

              <a
                href={address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-gold-600 transition hover:text-gold-500"
              >
                Abrir en Google Maps
                <ExternalLink size={14} />
              </a>
            </ScrollReveal>
          </div>

          {/* Mapa — CAMBIAR: address.mapsEmbed en siteConfig */}
          <ScrollReveal delay={0.2} className="overflow-hidden rounded-2xl shadow-[0_20px_60px_-20px_rgba(44,42,39,0.15)] ring-1 ring-sand-200">
            <iframe
              title="Ubicación Hotel Valle Colorado en Villa Unión"
              src={address.mapsEmbed}
              className="aspect-[4/3] w-full border-0 grayscale-[20%] contrast-[1.05] transition hover:grayscale-0 lg:aspect-square"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
