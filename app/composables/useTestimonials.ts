// The testimonials in the visitor's language: English from `testimonials.ts`,
// with the Arabic record from `testimonials.ar.ts` merged over it. A quote that
// has no Arabic yet still shows, in English, instead of disappearing.
import type { Testimonial } from '~/data/testimonials'
import { testimonials as englishTestimonials } from '~/data/testimonials'
import { testimonialsAr } from '~/data/testimonials.ar'

function localizeTestimonial(testimonial: Testimonial, locale: string): Testimonial {
  if (locale !== 'ar') return testimonial

  const ar = testimonialsAr[testimonial.id]
  if (!ar) return testimonial

  // `ar` never decides which project a quote belongs to, nor whether it is a
  // sample: those stay with the English record. Everything a reader sees, the
  // name and the role line included, comes from the Arabic record when it has
  // one, so an Arabic client is named in Arabic.
  return {
    ...testimonial,
    ...ar,
    id: testimonial.id,
    projectSlug: testimonial.projectSlug,
    placeholder: testimonial.placeholder
  }
}

export function useTestimonials() {
  const { locale } = useI18n()

  const all = computed<Testimonial[]>(() =>
    englishTestimonials.map((testimonial) => localizeTestimonial(testimonial, locale.value))
  )

  /** How many of them are still stand-ins, so the page can say so once. */
  const samples = computed(() => all.value.filter((testimonial) => testimonial.placeholder).length)

  return { all, samples }
}
