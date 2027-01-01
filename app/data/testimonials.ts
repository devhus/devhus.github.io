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
  /** The company or project the quote is about. Empty when the role already names it. */
  company: string
  /** Two letters for the round badge, when the name's own initials would read badly. */
  initials?: string
  /** Project page the quote belongs to, when there is one. */
  projectSlug?: string
  /** True while the words above are a stand-in. */
  placeholder?: boolean
}

export const testimonials: Testimonial[] = [
  {
    id: 'aladham',
    // The client's own words, in English. The Arabic original is in
    // `testimonials.ar.ts`; this is a translation of the same sentences, with
    // nothing added or left out.
    quote:
      'Working with the engineer is one of the experiences I take pride in: he took on the design of my educational website and was an example of professionalism and commitment. He is precise with deadlines, delivers at a high standard, follows up well, and cares about the finest details. Most important of all, he brings a forward-thinking mindset that always seeks renewal and keeps pace with everything new in the world of technology.\n\nAn engineer who brings together creativity, professionalism and commitment, with all appreciation for his effort and his outstanding work.',
    name: 'Islam Al-Basousi',
    role: 'Owner',
    company: 'Aladham Learning Platform',
    projectSlug: 'aladham-learning',
    placeholder: false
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
