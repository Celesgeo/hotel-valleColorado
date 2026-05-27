import { motion, AnimatePresence } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'

export default function LoadingScreen({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-charcoal-900"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* CAMBIAR: podés reemplazar por tu logo animado */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center"
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center border border-gold-400/40">
              <MountainLogo />
            </div>
            <p className="font-serif text-xl tracking-[0.2em] text-white md:text-2xl">
              VALLE COLORADO
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.35em] text-gold-400/80">
              {siteConfig.brand.tagline}
            </p>
          </motion.div>

          <motion.div
            className="absolute bottom-16 h-px w-24 overflow-hidden bg-white/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.div
              className="h-full bg-gold-400"
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function MountainLogo() {
  return (
    <svg viewBox="0 0 40 40" className="h-8 w-8 text-gold-400" fill="none" aria-hidden>
      <path
        d="M8 28 L20 10 L32 28"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <line x1="8" y1="28" x2="32" y2="28" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
