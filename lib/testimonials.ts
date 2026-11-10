export type Testimonial = {
  /** The client's own words. Lightly tidied for typos is fine; do not invent or embellish. */
  quote: string;
  /** Display name. Initials or first name + last initial is fine for privacy (e.g. "Tunde A."). */
  name: string;
  /** What was actually delivered, e.g. "UK Student Visa POF — £13,761, 28 days". */
  service: string;
  /** The result after the service, e.g. "Visa approved, March 2026". Omit if not confirmed. */
  outcome?: string;
};

/**
 * REAL client testimonials only.
 *
 * Add entries below using quotes you actually received (WhatsApp messages, emails,
 * reviews). Keep a copy of the original message on file — if you ever display
 * star ratings or AggregateRating schema, Google expects the reviews to be genuine
 * and verifiable, and fabricated reviews carry legal exposure under the FCCPA.
 *
 * Nothing renders on the site while this array is empty, so the site stays clean
 * until you fill it in.
 *
 * Example shape:
 *
 * {
 *   quote: 'I needed POF for my UK student visa in 3 days and thought it was impossible. They funded my account the next morning and the statement passed verification.',
 *   name: 'Tunde A.',
 *   service: 'UK Student Visa POF — £13,761, 28-day retention',
 *   outcome: 'Visa approved, March 2026',
 * },
 */
export const testimonials: Testimonial[] = [];

/**
 * Picks up to `count` testimonials, rotated deterministically by slug so different
 * posts surface different clients instead of every page showing the same three.
 */
export function getTestimonialsForSlug(slug: string, count = 3): Testimonial[] {
  if (testimonials.length === 0) return [];
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  const start = hash % testimonials.length;
  const picked: Testimonial[] = [];
  const take = Math.min(count, testimonials.length);
  for (let i = 0; i < take; i++) {
    picked.push(testimonials[(start + i) % testimonials.length]);
  }
  return picked;
}
