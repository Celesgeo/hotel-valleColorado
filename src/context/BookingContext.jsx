import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { siteConfig } from '../config/siteConfig'
import { buildBookingMessage } from '../utils/whatsapp'

const BookingContext = createContext(null)

export function BookingProvider({ children }) {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [roomTypeId, setRoomTypeId] = useState(siteConfig.booking.roomTypes[0].id)
  const [guests, setGuests] = useState('2')

  const selectedRoom = useMemo(
    () =>
      siteConfig.booking.roomTypes.find((r) => r.id === roomTypeId) ??
      siteConfig.booking.roomTypes[0],
    [roomTypeId],
  )

  const getWhatsAppMessage = useCallback(() => {
    if (checkIn && checkOut && checkOut > checkIn) {
      return buildBookingMessage({
        checkIn,
        checkOut,
        guests,
        roomType: selectedRoom.label,
        checkInTime: siteConfig.booking.checkInTime,
        checkOutTime: siteConfig.booking.checkOutTime,
      })
    }
    return siteConfig.contact.whatsappMessage
  }, [checkIn, checkOut, guests, selectedRoom.label])

  const value = useMemo(
    () => ({
      checkIn,
      setCheckIn,
      checkOut,
      setCheckOut,
      roomTypeId,
      setRoomTypeId,
      guests,
      setGuests,
      selectedRoom,
      getWhatsAppMessage,
    }),
    [checkIn, checkOut, roomTypeId, guests, selectedRoom, getWhatsAppMessage],
  )

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking debe usarse dentro de BookingProvider')
  return ctx
}
