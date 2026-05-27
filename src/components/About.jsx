import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import ExperienceIcon from './icons/ExperienceIcon'
import ScrollReveal from './ui/ScrollReveal'

function renderParagraph(text) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-medium text-charcoal-900">
        {part}
      </strong>
    ) : (
      part
    ),
  )
}

export default function About() {
  const { about } = siteConfig

  return (
    <section className="section-padding bg-white" aria-labelledby="about-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Imagen — CAMBIAR: about.image en siteConfig */}
        <ScrollReveal className="relative">
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-2xl rounded-bl-2xl"
          >
            <img
              src={about.image}
              alt="Hotel Valle Colorado - Villa Unión"
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/20 to-transparent" />
          </motion.div>
          <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 border border-gold-400/30 lg:block" />
        </ScrollReveal>

        <div>
          <ScrollReveal>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-gold-600">
              Bienvenidos
            </p>
            <h2 id="about-heading" className="heading-display text-4xl md:text-5xl text-gold-600">
              {about.heading}
            </h2>
            <p className="mt-2 font-serif text-xl italic text-charcoal-800/60">
              {about.highlight}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.15} className="mt-8 space-y-5">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="text-base leading-relaxed text-charcoal-800/75 md:text-lg">
                {renderParagraph(p)}
              </p>
            ))}
          </ScrollReveal>
        </div>
      </div>

      {/* Mini features row — estilo Entre Viñedos */}
      <div className="mx-auto mt-20 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-5">
        {about.features.map((feat, i) => (
          <ScrollReveal key={feat.title} delay={i * 0.08} className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center text-olive-600">
              <ExperienceIcon name={feat.icon} className="h-7 w-7" />
            </div>
            <h3 className="font-serif text-sm uppercase tracking-wider text-gold-600">
              {feat.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-charcoal-800/60">{feat.description}</p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
