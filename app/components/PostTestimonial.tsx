import { Quote, BadgeCheck } from 'lucide-react';
import type { Testimonial } from '../../lib/testimonials';

export default function PostTestimonial({ testimonial }: { testimonial: Testimonial }) {
  const initials = testimonial.name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <figure className="not-prose my-12 bg-white rounded-3xl p-6 md:p-8 border-[3px] border-[#120E00] shadow-[-8px_8px_0px_#120E00]">
      <div className="flex items-start gap-4">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#2E1499] text-white font-bold text-base shrink-0 border-[2px] border-[#120E00]">
          {initials}
        </div>

        <div className="flex-grow min-w-0">
          <Quote size={22} className="text-[#2E1499] mb-3" aria-hidden="true" />

          <blockquote className="text-[17px] leading-relaxed text-[#120E00] mb-5">
            {testimonial.quote}
          </blockquote>

          <figcaption>
            <p className="font-bold text-[#120E00] font-serif text-lg leading-tight">
              {testimonial.name}
            </p>
            <p className="text-sm text-slate-600 mt-1 leading-relaxed">
              {testimonial.service}
            </p>
            {testimonial.outcome && (
              <p className="inline-flex items-center gap-1.5 mt-3 text-xs font-bold uppercase tracking-wide text-[#2E1499] bg-[#2E1499]/5 border border-[#2E1499]/15 rounded-full px-3 py-1.5">
                <BadgeCheck size={14} className="shrink-0" aria-hidden="true" />
                {testimonial.outcome}
              </p>
            )}
          </figcaption>
        </div>
      </div>
    </figure>
  );
}
