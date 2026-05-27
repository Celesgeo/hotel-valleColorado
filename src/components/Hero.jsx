import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import BookingBar from './BookingBar'
import { useWhatsAppReserve } from '../hooks/useWhatsAppReserve'

export default function Hero() {
  const { hero } = siteConfig
  const reserveWhatsApp = useWhatsAppReserve()
  const [loaded, setLoaded] = useState(false)
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 600], [0, 150])
  const overlayOpacity = useTransform(scrollY, [0, 400], [0.95, 1])

  useEffect(() => {
    const img = new Image()
    img.src = hero.backgroundImage
    img.onload = () => setLoaded(true)
  }, [hero.backgroundImage])

  const scrollToRooms = () => {
    document.querySelector('#habitaciones')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="inicio" className="relative min-h-screen">
      {/* Fondo con parallax */}
      <motion.div className="absolute inset-0 z-0 overflow-hidden" style={{ y: bgY }}>
        <div
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${hero.backgroundImage})` }}
          role="img"
          aria-label="Vista del Hotel Valle Colorado"
        />
        {/* Overlay global MUY suave para preservar protagonismo de la foto */}
        <motion.div
          className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.15),rgba(0,0,0,0.30))]"
          style={{ opacity: overlayOpacity }}
        />
        {/* Viñeta cinematográfica muy suave en bordes */}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(0,0,0,0.12)_100%)]"
          aria-hidden
        />
      </motion.div>

      {/* Contenido + barra de reservas integrada */}
      <div className="relative z-10 flex min-h-screen flex-col justify-center px-5 pb-12 pt-28 sm:px-8 sm:pb-16 lg:px-16 lg:pt-32">
        <div className="mx-auto w-full max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="px-2"
          >
            <p className="hero-outline-kicker mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] hero-text-shadow sm:text-[11px]">
              Villa Unión · La Rioja · Argentina
            </p>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="heading-display hero-outline-title hero-title hero-text-shadow text-balance text-5xl font-semibold sm:text-6xl md:text-7xl lg:text-8xl"
            >
              {hero.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="hero-outline-subtitle hero-subtitle hero-text-shadow mt-7 text-base font-medium md:text-xl"
            >
              {hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <button type="button" onClick={reserveWhatsApp} className="btn-primary">
                {hero.ctaPrimary}
              </button>
              <button type="button" onClick={scrollToRooms} className="btn-outline">
                {hero.ctaSecondary}
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Barra de reservas */}
        <div className="mx-auto mt-12 w-full max-w-6xl sm:mt-14 lg:mt-16">
          <BookingBar variant="hero" />
        </div>
      </div>

      {/* Indicador scroll */}
      <motion.a
        href="#experiencia"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 text-white/70 md:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Desplazarse hacia abajo"
      >
        <ChevronDown size={28} strokeWidth={1} />
      </motion.a>
    </section>
  )
}
