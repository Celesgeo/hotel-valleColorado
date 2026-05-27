import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import SectionHeading from './ui/SectionHeading'
import ScrollReveal from './ui/ScrollReveal'

export default function Destinations() {
  const { destinations } = siteConfig

  return (
    <section className="section-padding bg-charcoal-900 text-white" aria-labelledby="destinations-heading">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Explorar"
          title={destinations.heading}
          subtitle={destinations.subheading}
          light
        />

        <div className="grid gap-8 md:grid-cols-3">
          {destinations.items.map((dest, i) => (
            <ScrollReveal key={dest.name} delay={i * 0.1}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group overflow-hidden rounded-2xl bg-charcoal-800/50 ring-1 ring-white/10"
              >
                <div className="relative aspect-[16/11] overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/20 to-transparent" />
                  <span className="absolute bottom-4 left-4 flex items-center gap-1.5 text-xs uppercase tracking-wider text-gold-400">
                    <MapPin size={12} />
                    {dest.distance}
                  </span>
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="font-serif text-2xl text-white">{dest.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{dest.description}</p>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
