import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { useWhatsAppReserve } from '../hooks/useWhatsAppReserve'

export default function WhatsAppFloat() {
  const reserveWhatsApp = useWhatsAppReserve()

  return (
    <motion.button
      type="button"
      onClick={reserveWhatsApp}
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.45)] transition-shadow hover:shadow-[0_12px_40px_rgba(37,211,102,0.55)] md:bottom-8 md:right-8 md:h-16 md:w-16"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      <MessageCircle size={28} fill="white" className="text-white" />
      <span className="absolute -top-1 -right-1 flex h-4 w-4">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-60" />
        <span className="relative inline-flex h-4 w-4 rounded-full bg-[#128C7E]" />
      </span>
    </motion.button>
  )
}
