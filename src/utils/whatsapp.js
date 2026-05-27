import { getWhatsAppUrl } from '../config/siteConfig'

/**
 * Abre WhatsApp con el mensaje indicado.
 * Usa navegación directa para compatibilidad en móvil (evita bloqueo de popups).
 */
export function openWhatsApp(message) {
  const url = getWhatsAppUrl(message)
  window.location.href = url
}

function formatDateEs(dateStr) {
  if (!dateStr) return ''
  const date = new Date(`${dateStr}T12:00:00`)
  return date.toLocaleDateString('es-AR', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function buildBookingMessage({ checkIn, checkOut, guests, roomType, checkInTime, checkOutTime }) {
  const lines = ['Hola, quiero consultar disponibilidad en Hotel Valle Colorado.']

  if (roomType) lines.push(`Tipo de alojamiento: ${roomType}`)
  if (checkIn) lines.push(`Entrada: ${formatDateEs(checkIn)}${checkInTime ? ` (${checkInTime} hs)` : ''}`)
  if (checkOut) lines.push(`Salida: ${formatDateEs(checkOut)}${checkOutTime ? ` (${checkOutTime} hs)` : ''}`)
  if (guests) lines.push(`Huéspedes: ${guests}`)

  lines.push('¿Tienen disponibilidad? Gracias.')
  return lines.join('\n')
}
