import { Star } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'
import SectionHeading from './ui/SectionHeading'
import ScrollReveal from './ui/ScrollReveal'

function Stars({ count }) {
  return (
    <div className="flex gap-0.5 text-gold-500" aria-label={`${count} de 5 estrellas`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
      ))}
    </div>
  )
}

export default function Testimonials() {
  const { testimonials } = siteConfig

  return (
    <section className="section-padding bg-sand-100" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title={testimonials.heading} />

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.items.map((item, i) => (
            <ScrollReveal key={item.author} delay={i * 0.1}>
              <blockquote className="relative flex h-full flex-col rounded-2xl bg-white p-8 shadow-[0_8px_40px_-12px_rgba(44,42,39,0.1)] transition-shadow duration-500 hover:shadow-[0_16px_50px_-12px_rgba(44,42,39,0.15)]">
                <span className="font-serif text-5xl leading-none text-gold-400/30" aria-hidden>
                  "
                </span>
                <Stars count={item.rating} />
                <p className="mt-5 flex-1 text-base leading-relaxed text-charcoal-800/80 italic">
                  "{item.text}"
                </p>
                <footer className="mt-6 border-t border-sand-200 pt-6">
                  <cite className="not-italic">
                    <span className="font-medium text-charcoal-900">{item.author}</span>
                    <span className="mt-1 block text-xs text-charcoal-800/50">{item.location}</span>
                  </cite>
                </footer>
              </blockquote>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
