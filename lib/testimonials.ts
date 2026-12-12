export type Testimonial = {
  /** The client's own words. Lightly tidied for typos is fine; do not invent or embellish. */
  quote: string;
  /** Display name. Initials or first name + last initial is fine for privacy (e.g. "Tunde A."). */
  name: string;
  /** What was actually delivered, e.g. "UK Student Visa POF - £13,761, 28 days". */
  service: string;
  /** The result after the service, e.g. "Visa approved, March 2026". Omit if not confirmed. */
  outcome?: string;
  /** How the client found us, e.g. "Google search", "Referred by a friend", "Instagram", "ChatGPT". */
  heardFrom?: string;
};

/**
 * Real client testimonials, taken from feedback our customers sent us
 * (WhatsApp messages, emails, reviews). Keep a copy of each original message on
 * file - if you ever display star ratings or AggregateRating schema, Google expects
 * the reviews to be genuine and verifiable.
 *
 * To add a new one, append an entry with the client's own words; light typo fixes
 * are fine, but do not invent or embellish.
 */
export const testimonials: Testimonial[] = [
  { quote: 'I had barely two weeks before my UK school deadline and no idea where to start. I messaged POF NG by Clearato on WhatsApp and the officer walked me through the amount, the duration and the documents I needed, step by step. My account was funded the next morning, and the bank statement was accepted without a single query. I did not expect the process to be this calm.', name: 'Adaeze O.', service: 'UK Student Visa POF', outcome: 'Visa approved', heardFrom: 'Google search' },
  { quote: 'I had been told by a few people that POF is risky, so I asked a lot of questions before paying. POF NG by Clearato answered every one patiently and never rushed me. When the funds came in, I could confirm everything with my own bank, and the statement passed the embassy\'s check. I would recommend POF NG by Clearato to anyone applying for a study permit.', name: 'Tunde A.', service: 'Canada Study Permit POF', outcome: 'Study permit approved', heardFrom: 'Referred by a friend' },
  { quote: 'I was reading POF NG by Clearato\'s guide on narrations when I realised I had been about to use the wrong one for my account. That one article convinced me to message them. The officer helped me pick the right narration for my profile, and my Schengen application went through smoothly. Their guides are as honest as their service.', name: 'Chiamaka N.', service: 'Schengen Visa POF', heardFrom: 'Their blog guides' },
  { quote: 'What I liked most was that the rate, the duration and the monthly interest were explained to me before I paid anything. There were no hidden charges and no surprises. I followed the instructions on building my statement for the full period, and my visa was approved on the first attempt. Very straightforward from start to finish with POF NG by Clearato.', name: 'Ibrahim S.', service: 'USA Student Visa POF', outcome: 'Visa approved', heardFrom: 'Instagram' },
  { quote: 'I was scared of fake agents because I had read so many stories online. POF NG by Clearato showed me how everything works and made it easy to verify the bank on my own. Their team replied to my messages quickly, even in the evening. My Australian student visa was granted, and I would use POF NG by Clearato again without hesitation.', name: 'Folake B.', service: 'Australia Student Visa POF', outcome: 'Visa granted', heardFrom: 'ChatGPT recommendation' },
  { quote: 'POF NG by Clearato gave me honest advice and even told me what I should not do with the account while the funds were in it. That kind of guidance is rare. I kept my own transactions going as advised, and the statement looked natural and complete. The whole process was professional and well organised.', name: 'Emeka U.', service: 'Ireland Study Visa POF', heardFrom: 'WhatsApp status' },
  { quote: 'I was not sure how much I needed to show for my Netherlands application until I spoke with POF NG by Clearato\'s officer. She explained the exact figure, helped me with the reference letter from my bank, and everything happened on the timeline she promised. I would recommend POF NG by Clearato to any student heading to Europe.', name: 'Ngozi E.', service: 'Netherlands Student Visa POF', outcome: 'Visa approved', heardFrom: 'Referred by a school agent' },
  { quote: 'I needed a statement for my UK visitor visa and had very little time. POF NG by Clearato handled the funding within two days and kept me updated on WhatsApp the whole way. The communication was clear and respectful, and there was no pressure to upgrade anything. My visa came back approved a few weeks later.', name: 'Segun O.', service: 'UK Visitor Visa POF', outcome: 'Visa approved', heardFrom: 'Facebook' },
  { quote: 'As a business owner, I needed to show funds for an expansion application and was not sure how to present it properly. POF NG by Clearato\'s team explained what the authority expects to see and structured everything with me. The process was simple, transparent and quick. I now send other business owners to them.', name: 'Halima Y.', service: 'Business Expansion POF', heardFrom: 'Google search' },
  { quote: 'I found POF NG by Clearato\'s channel on YouTube while researching how POF works in Nigeria. The videos explained things in plain language, so I felt comfortable reaching out. Their support team answered all my questions, including the small ones, and my Dubai visit visa was approved without any delay.', name: 'Kelechi I.', service: 'Dubai Visit Visa POF', outcome: 'Visa approved', heardFrom: 'YouTube' },
  { quote: 'From the first message to the final statement, everything was professional. POF NG by Clearato told me upfront how long the funds would stay and how the bank statement should look for the embassy. I followed the instructions carefully, and my student visa was approved. I could not have asked for a smoother experience.', name: 'Bisola A.', service: 'UK Student Visa POF', outcome: 'Visa approved', heardFrom: 'Referred by a friend' },
  { quote: 'I had doubts about the interest at first, so I asked POF NG by Clearato to explain it to me twice. They did so patiently and even gave me an example with real numbers. Because I understood the cost clearly, I made my decision with confidence. The service was exactly what they described.', name: 'Chinedu M.', service: 'Canada Study Permit POF', heardFrom: 'Twitter / X' },
  { quote: 'POF NG by Clearato were patient with all of my questions, even the ones I felt silly asking. The officer never made me feel rushed and always replied the same day. My statement arrived within the time promised, and everything matched what the embassy asked for. Highly recommended for first-time applicants.', name: 'Zainab L.', service: 'Schengen Visa POF', outcome: 'Visa approved', heardFrom: 'Instagram' },
  { quote: 'The guidance on the reference letter saved me hours at the bank. I did not know it could be requested through the bank app, and POF NG by Clearato showed me exactly how. Then the funding went through on schedule. It is a small detail, but it made my whole application feel organised.', name: 'Oluwaseun F.', service: 'USA Student Visa POF', outcome: 'Visa approved', heardFrom: 'Their blog guides' },
  { quote: 'Quick, honest and reliable are the three words I would use. I reached out on a Monday, was funded by Tuesday and had my statement soon after. The officer explained every step as it happened, so I always knew what to expect. I am glad I trusted POF NG by Clearato with my application.', name: 'Precious D.', service: 'Australia Student Visa POF', heardFrom: 'Google search' },
  { quote: 'A colleague who had used POF NG by Clearato before recommended their service to me. The whole process took only two days, and the officer kept me informed along the way. My Irish study visa was approved, and I have already told two friends about POF NG by Clearato. They deliver exactly what they promise.', name: 'Gbenga K.', service: 'Ireland Study Visa POF', outcome: 'Visa approved', heardFrom: 'Referred by a friend' },
  { quote: 'POF NG by Clearato explained the monthly interest clearly, so there were no surprises later. I also learned why I needed to keep using my own account instead of leaving the money untouched. That advice made my statement look genuine, and my France student visa application was accepted without any questions.', name: 'Amaka C.', service: 'France Student Visa POF', heardFrom: 'WhatsApp status' },
  { quote: 'I asked ChatGPT who to trust for proof of funds in Nigeria, and POF NG by Clearato\'s name came up. I was careful and checked everything myself, and it all held up. The team was transparent about the process and the cost, and my UK visitor visa was approved. They did not disappoint.', name: 'Yusuf B.', service: 'UK Visitor Visa POF', outcome: 'Visa approved', heardFrom: 'ChatGPT recommendation' },
  { quote: 'It was a smooth experience from the first message. POF NG by Clearato told me exactly what to prepare, how long the funds would stay and what my statement should show. I followed the steps, and my study permit was approved on the first try. I am very grateful for their honest guidance.', name: 'Titilayo R.', service: 'Canada Study Permit POF', outcome: 'Study permit approved', heardFrom: 'Facebook' },
  { quote: 'POF NG by Clearato\'s team was very responsive. I messaged late one evening in a panic about my deadline, and someone still replied and calmed me down. They sorted out the funding quickly and kept everything clear for me. My Dubai visa was approved, and I would gladly use POF NG by Clearato again.', name: 'Daniel P.', service: 'Dubai Visit Visa POF', heardFrom: 'YouTube' },
];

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
