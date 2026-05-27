import { siteConfig } from '../config/siteConfig'
import ExperienceIcon from './icons/ExperienceIcon'
import SectionHeading from './ui/SectionHeading'
import ScrollReveal from './ui/ScrollReveal'

export default function Experience() {
  const { experience } = siteConfig

  return (
    <section
      id="servicios"
      className="section-padding bg-sand-100"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Servicios"
          title={experience.heading}
          subtitle={experience.subheading}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experience.items.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.08}>
              <article className="group relative overflow-hidden rounded-2xl bg-white p-8 transition-all duration-500 hover:shadow-[0_20px_50px_-15px_rgba(44,42,39,0.12)]">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-sand-100 text-olive-600 transition-colors duration-300 group-hover:bg-gold-400/10 group-hover:text-gold-600">
                  <ExperienceIcon name={item.icon} />
                </div>
                <h3 className="font-serif text-xl text-charcoal-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-800/65">
                  {item.description}
                </p>
                <div className="absolute bottom-0 left-8 right-8 h-px scale-x-0 bg-gold-400/40 transition-transform duration-500 group-hover:scale-x-100" />
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
