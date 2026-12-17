/**
 * Verified customer testimonials for Burmese Harp.
 *
 * Entry schema for verified reviews:
 * {
 *   id: string,
 *   author: string,
 *   rating: number, // e.g. 5
 *   paragraphs: string[],
 *   source: string,
 *   verified: true,
 * }
 *
 * Original customer quotations, ratings, source attributions, and publication
 * permissions remain pending verification. Do not store unverified or
 * fabricated customer quotations in this public repository. Components must
 * render verified testimonials only and omit the section in production while
 * `verifiedTestimonials` is empty.
 */

export const verifiedTestimonials = []

export const testimonialVerificationMeta = {
  status: 'pending',
  pendingFields: [
    'original-quotations',
    'verified-ratings',
    'source-attribution',
    'publication-permission',
  ],
  candidateCount: 3,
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
