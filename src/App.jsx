import { useEffect, useState } from 'react'
import { BookingProvider } from './context/BookingContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Rooms from './components/Rooms'
import Gallery from './components/Gallery'
import Destinations from './components/Destinations'
import Location from './components/Location'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import LoadingScreen from './components/LoadingScreen'
import JsonLd from './components/JsonLd'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <BookingProvider>
      <JsonLd />
      <LoadingScreen isLoading={isLoading} />

      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[200] focus:bg-gold-500 focus:px-4 focus:py-2 focus:text-white"
      >
        Saltar al contenido
      </a>

      <Navbar />
      <main>
        <Hero />
        <div id="experiencia">
          <About />
        </div>
        <Experience />
        <Rooms />
        <Gallery />
        <Destinations />
        <Location />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </BookingProvider>
  )
}
