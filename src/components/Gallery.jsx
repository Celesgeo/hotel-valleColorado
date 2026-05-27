import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import SectionHeading from './ui/SectionHeading'
import ScrollReveal from './ui/ScrollReveal'

export default function Gallery() {
  const { gallery } = siteConfig
  const [lightbox, setLightbox] = useState(null)

  return (
    <section id="galeria" className="section-padding bg-sand-50" aria-labelledby="gallery-heading">
      <div className="mx-auto max-w-7xl">
        <SectionHeading label="Momentos" title={gallery.heading} subtitle={gallery.subheading} />

        {/* Masonry grid — CAMBIAR: gallery.images en siteConfig */}
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5">
          {gallery.images.map((img, i) => (
            <ScrollReveal key={i} delay={(i % 3) * 0.06} className="mb-4 break-inside-avoid lg:mb-5">
              <button
                type="button"
                onClick={() => setLightbox(img)}
                className="group relative block w-full overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    img.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
                  }`}
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-charcoal-900/0 transition-all duration-500 group-hover:bg-charcoal-900/40">
                  <ZoomIn
                    className="text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    size={32}
                    strokeWidth={1}
                  />
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal-900/95 p-4 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Vista ampliada de imagen"
          >
            <button
              type="button"
              className="absolute right-5 top-5 text-white/80 hover:text-white"
              onClick={() => setLightbox(null)}
              aria-label="Cerrar"
            >
              <X size={28} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-[85vh] max-w-5xl rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
