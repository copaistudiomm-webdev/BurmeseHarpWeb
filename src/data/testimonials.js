/**
 * Owner-confirmed customer testimonials for Burmese Harp.
 *
 * All three reviews below are owner-confirmed genuine 5-star Google Maps
 * reviews with publication permission obtained for the Burmese Harp website.
 * Individual original review URLs are intentionally left `null` rather than
 * invented. Original reviewer wording, spelling, capitalization, punctuation,
 * and paragraph structure are preserved verbatim.
 */

export const verifiedTestimonials = [
  {
    id: 'sandy-dai',
    author: 'Sandy Dai',
    rating: 5,
    paragraphs: [
      'A hidden gem for us! Workers were friendly and kind. We got the chicken biryani and a rice noodle soup dish. Both had a nice homemade taste to it that got me interested in coming back for more.',
    ],
    source: 'Google Maps',
    sourceUrl: null,
    verified: true,
  },
  {
    id: 'yan-aung',
    author: 'Yan Aung',
    rating: 5,
    paragraphs: [
      'If you are looking for authentic Burmese food, I highly recommend Burmese Harp. This has become my go-to place whenever I crave Burmese cuisine. I tried the Coconut Noodle, Shan Noodle, and Mixed Tempura, and every dish was flavorful and authentic.',
      'Their Coconut milk jelly and Faluda are also excellent and a perfect way to finish the meal. The food tastes fresh, portions are great, and the staff are friendly and welcoming. Highly recommended for anyone who wants  to experience real Burmese flavors!',
    ],
    source: 'Google Maps',
    sourceUrl: null,
    verified: true,
  },
  {
    id: 'israel-santana',
    author: 'Israel Santana',
    rating: 5,
    paragraphs: [
      'Loved the food! You can tell they make it fresh. From the salad, rice dish to the Mohinga EVERYTHING was delicious. This is my second time having Burmese food and it blew all of my expectations. I will definitely return.',
    ],
    source: 'Google Maps',
    sourceUrl: null,
    verified: true,
  },
]

export const testimonialVerificationMeta = {
  status: 'owner-confirmed',
  verifiedCount: verifiedTestimonials.length,
  pendingFields: ['source-urls'],
}

export function getVerifiedTestimonials() {
  return verifiedTestimonials.filter(
    (entry) =>
      entry.verified === true &&
      Boolean(entry.author) &&
      Array.isArray(entry.paragraphs) &&
      entry.paragraphs.length > 0,
  )
}

export function hasVerifiedTestimonials() {
  return getVerifiedTestimonials().length > 0
}
