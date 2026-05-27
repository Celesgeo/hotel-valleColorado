import { Users } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import SectionHeading from './ui/SectionHeading'
import ScrollReveal from './ui/ScrollReveal'
import { openWhatsApp } from '../utils/whatsapp'

export default function Rooms() {
  const { rooms } = siteConfig
  const [cabana, ...hotelRooms] = rooms.items

  const handleReserve = (room) => {
    openWhatsApp(
      `Hola, me interesa reservar ${room.name.toLowerCase()} en Hotel Valle Colorado (${room.capacityLabel}). ¿Tienen disponibilidad?`,
    )
  }

  return (
    <section
      id="habitaciones"
      className="section-padding bg-white"
      aria-labelledby="rooms-heading"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading label="Alojamiento" title={rooms.heading} subtitle={rooms.subheading} />

        {/* Cabaña destacada */}
        {cabana && (
          <ScrollReveal className="mb-10">
            <FeaturedRoom room={cabana} onReserve={() => handleReserve(cabana)} />
          </ScrollReveal>
        )}

        {/* Habitaciones del hotel */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
          {hotelRooms.map((room, i) => (
            <ScrollReveal key={room.id} delay={i * 0.08}>
              <RoomCard room={room} onReserve={() => handleReserve(room)} />
            </ScrollReveal>
          ))}
        </div>

        {/* Resumen de capacidad */}
        <ScrollReveal delay={0.2} className="mt-12 text-center">
          <p className="text-sm text-charcoal-800/60">
            {rooms.totalUnits} unidades en total · Ambiente climatizado · TV cable · Amoblado
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}

function FeaturedRoom({ room, onReserve }) {
  return (
    <article className="group relative overflow-hidden rounded-2xl shadow-[0_20px_60px_-20px_rgba(44,42,39,0.2)] lg:grid lg:grid-cols-2">
      <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[420px]">
        <img
          src={room.image}
          alt={room.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/50 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-charcoal-900/20" />
      </div>

      <div className="flex flex-col justify-center bg-charcoal-900 p-8 md:p-12 lg:p-14">
        <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-gold-500/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-400">
          <Users size={12} />
          {room.capacityLabel}
        </span>
        <h3 className="font-serif text-3xl text-white md:text-4xl">{room.name}</h3>
        <p className="mt-4 text-sm leading-relaxed text-white/75 md:text-base">{room.description}</p>
        <ul className="mt-6 space-y-2">
          {room.amenities.map((item) => (
            <li key={item} className="flex items-center gap-2 text-xs text-white/60">
              <span className="h-1 w-1 rounded-full bg-gold-400" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm font-medium text-gold-400">{room.price}</p>
        <button type="button" onClick={onReserve} className="btn-primary mt-8 w-fit">
          Reservar cabaña
        </button>
      </div>
    </article>
  )
}

function RoomCard({ room, onReserve }) {
  return (
    <article className="card-luxury flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-charcoal-800">
          {room.capacityLabel}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="font-serif text-xl text-charcoal-900">{room.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-800/70">{room.description}</p>
        <p className="mt-4 text-sm font-medium text-gold-600">{room.price}</p>
        <button type="button" onClick={onReserve} className="btn-primary mt-6 w-full">
          Reservar
        </button>
      </div>
    </article>
  )
}
