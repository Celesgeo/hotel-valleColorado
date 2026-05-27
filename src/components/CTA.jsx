import { motion, useScroll, useTransform } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import ScrollReveal from './ui/ScrollReveal'
import { useWhatsAppReserve } from '../hooks/useWhatsAppReserve'

export default function CTA() {
  const { cta } = siteConfig
  const reserveWhatsApp = useWhatsAppReserve()
  const { scrollYProgress } = useScroll()
  const bgScale = useTransform(scrollYProgress, [0.6, 1], [1.1, 1])

  return (
    <section className="relative min-h-[70vh] overflow-hidden" aria-labelledby="cta-heading">
      {/* CAMBIAR: cta.backgroundImage en siteConfig */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `url(${cta.backgroundImage})`,
          scale: bgScale,
        }}
      />
      <div className="absolute inset-0 bg-charcoal-900/65" />

      <div className="relative z-10 flex min-h-[70vh] items-center justify-center section-padding">
        <ScrollReveal className="max-w-3xl text-center">
          <h2
            id="cta-heading"
            className="heading-display text-balance text-4xl text-white md:text-5xl lg:text-6xl"
          >
            {cta.title}
          </h2>
          <motion.div
            className="mt-10"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <button
              type="button"
              onClick={reserveWhatsApp}
              className="btn-primary !bg-[#25D366] !text-white hover:!bg-[#20bd5a] hover:!shadow-[#25D366]/30"
            >
              {cta.button}
            </button>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  )
}
