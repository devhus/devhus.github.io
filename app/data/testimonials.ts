// Client testimonials, one record per quote.
//
// English lives here, Arabic lives in `testimonials.ar.ts` and is merged over
// these records field by field, the same way projects are.
//
// Every quote starts as a sample: the words are written to show the layout, not
// said by the client yet. `placeholder: true` makes the page label it as a
// sample, so nobody mistakes it for a real endorsement. Set it to false only
// once the quote is the client's own words.

export interface Testimonial {
  /** Stable id, and the key the Arabic file uses. */
  id: string
  /** The client's own words. */
  quote: string
  /** Who said it. */
  name: string
  /** Their role at the company. */
  role: string
  /** The company or project the quote is about. */
  company: string
  /** Project page the quote belongs to, when there is one. */
  projectSlug?: string
  /** True while the words above are a stand-in. */
  placeholder?: boolean
}

export const testimonials: Testimonial[] = [
  {
    id: 'aladham',
    quote:
      'We needed three things at once: courses our teachers could publish, exams that grade themselves, and an admin panel that runs without a developer. Hossam built all three, and the platform now carries every course we publish.',
    name: 'Karim Adel',
    role: 'Owner',
    company: 'Aladham Learning Platform',
    projectSlug: 'aladham-learning',
    placeholder: true
  },
  {
    id: 'bnaturalia',
    quote:
      'The store and the consultation booking had to behave as one system: one account, one checkout, one dashboard. It shipped that way, payments and timezones included, and it has run since without a rewrite.',
    name: 'Mariam Fouad',
    role: 'Founder',
    company: 'Bnaturalia',
    projectSlug: 'bnaturalia',
    placeholder: true
  },
  {
    id: 'projectscma',
    quote:
      'Three pieces for the museum: two games for the children taking part, and an AR app that brings the drawings to life on a phone. All three opened with the exhibition and visitors have used them every day since.',
    name: 'Andrei Popescu',
    role: 'Director',
    company: 'ProjectsCMA',
    projectSlug: 'cma-ar',
    placeholder: true
  }
]
