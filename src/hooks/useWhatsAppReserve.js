import { useBooking } from '../context/BookingContext'
import { openWhatsApp } from '../utils/whatsapp'

/** Abre WhatsApp con los datos del formulario de reserva si están completos. */
export function useWhatsAppReserve() {
  const { getWhatsAppMessage } = useBooking()
  return () => openWhatsApp(getWhatsAppMessage())
}
