import ScrollReveal from './ScrollReveal'

export default function SectionHeading({ label, title, subtitle, light = false, align = 'center' }) {
  const alignClass =
    align === 'center' ? 'text-center mx-auto' : align === 'left' ? 'text-left' : 'text-right'

  return (
    <ScrollReveal className={`mb-14 md:mb-16 max-w-2xl ${alignClass}`}>
      {label && (
        <p
          className={`mb-3 text-xs font-medium uppercase tracking-[0.25em] ${
            light ? 'text-gold-400' : 'text-gold-600'
          }`}
        >
          {label}
        </p>
      )}
      <h2
        className={`heading-display text-3xl md:text-4xl lg:text-5xl ${
          light ? 'text-white' : 'text-charcoal-900'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base md:text-lg leading-relaxed ${
            light ? 'text-white/75' : 'text-charcoal-800/70'
          }`}
        >
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  )
}
