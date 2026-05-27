import { useEffect, useMemo, useState } from 'react'
import { Calendar, Users, Search, BedDouble } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { useBooking } from '../context/BookingContext'
import { buildBookingMessage, openWhatsApp } from '../utils/whatsapp'

export default function BookingBar({ variant = 'hero' }) {
  const { booking } = siteConfig
  const {
    checkIn,
    setCheckIn,
    checkOut,
    setCheckOut,
    roomTypeId,
    setRoomTypeId,
    guests,
    setGuests,
    selectedRoom,
  } = useBooking()

  const [error, setError] = useState('')

  const isHero = variant === 'hero'
  const today = new Date().toISOString().split('T')[0]

  const guestOptions = useMemo(() => {
    const max = selectedRoom.capacity
    return Array.from({ length: max }, (_, i) => i + 1)
  }, [selectedRoom.capacity])

  useEffect(() => {
    if (Number(guests) > selectedRoom.capacity) {
      setGuests(String(selectedRoom.capacity))
    }
  }, [selectedRoom.capacity, guests, setGuests])

  const handleCheckInChange = (value) => {
    setCheckIn(value)
    setError('')

    if (value) {
      const nextDay = addDays(value, 1)
      if (!checkOut || checkOut <= value) {
        setCheckOut(nextDay)
      }
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    setError('')

    if (!checkIn || !checkOut) {
      setError('Seleccioná fecha de entrada y salida para continuar.')
      return
    }

    if (checkOut <= checkIn) {
      setError('La salida debe ser posterior al día de entrada.')
      return
    }

    const message = buildBookingMessage({
      checkIn,
      checkOut,
      guests,
      roomType: selectedRoom.label,
      checkInTime: booking.checkInTime,
      checkOutTime: booking.checkOutTime,
    })
    openWhatsApp(message)
  }

  const minCheckOut = checkIn ? addDays(checkIn, 1) : addDays(today, 1)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-6xl"
    >
      <form
        onSubmit={handleSearch}
        className={`w-full ${
          isHero
            ? 'mx-auto rounded-none bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)] md:rounded-sm'
            : 'rounded-2xl bg-white shadow-[0_8px_40px_-12px_rgba(44,42,39,0.15)]'
        }`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5">
          <Field label="Entrada" icon={Calendar} hint={`Desde ${booking.checkInTime} hs`}>
            <input
              type="date"
              value={checkIn}
              min={today}
              onChange={(e) => handleCheckInChange(e.target.value)}
              className="booking-input"
              aria-label="Fecha de entrada"
              required
            />
          </Field>

          <Field label="Salida" icon={Calendar} hint={`Hasta ${booking.checkOutTime} hs`}>
            <input
              type="date"
              value={checkOut}
              min={minCheckOut}
              onChange={(e) => {
                setCheckOut(e.target.value)
                setError('')
              }}
              className="booking-input"
              aria-label="Fecha de salida"
              required
            />
          </Field>

          <Field label="Alojamiento" icon={BedDouble}>
            <select
              value={roomTypeId}
              onChange={(e) => setRoomTypeId(e.target.value)}
              className="booking-input cursor-pointer"
              aria-label="Tipo de alojamiento"
            >
              {booking.roomTypes.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-[10px] text-charcoal-800/45">{selectedRoom.capacityLabel}</p>
          </Field>

          <Field label="Huéspedes" icon={Users}>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="booking-input cursor-pointer"
              aria-label="Cantidad de huéspedes"
            >
              {guestOptions.map((n) => (
                <option key={n} value={String(n)}>
                  {n} {n === 1 ? 'huésped' : 'huéspedes'}
                </option>
              ))}
            </select>
          </Field>

          <div className="flex items-center p-4 sm:col-span-2 xl:col-span-1 xl:min-h-[88px] xl:p-4">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-3.5 text-[11px] font-semibold uppercase leading-tight tracking-[0.12em] text-white transition-all duration-300 hover:bg-gold-600 hover:shadow-lg active:scale-[0.98] xl:py-4"
            >
              <Search size={16} strokeWidth={2} />
              Buscar disponibilidad
            </button>
          </div>
        </div>

        {error && (
          <p className="border-t border-sand-200 px-5 py-3 text-xs text-red-600/90" role="alert">
            {error}
          </p>
        )}
      </form>
    </motion.div>
  )
}

function Field({ label, icon: Icon, hint, children }) {
  return (
    <div className="border-b border-sand-200 p-5 sm:border-b-0 sm:border-r lg:p-6">
      <label className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-600">
        <Icon size={12} strokeWidth={2} />
        {label}
      </label>
      {children}
      {hint && <p className="mt-1 text-[10px] text-charcoal-800/40">{hint}</p>}
    </div>
  )
}

function addDays(dateStr, days) {
  const date = new Date(`${dateStr}T12:00:00`)
  date.setDate(date.getDate() + days)
  return date.toISOString().split('T')[0]
}
