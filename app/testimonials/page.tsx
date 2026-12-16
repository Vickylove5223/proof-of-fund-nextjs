import type { Metadata } from 'next';
import { Quote, BadgeCheck, Compass } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { testimonials } from '../../lib/testimonials';

export const metadata: Metadata = {
  title: 'Collected Client Stories | POF NG by Clearato Global',
  description: 'Read what our clients say about getting their proof of funds with POF NG, and how they found us.',
  alternates: { canonical: 'https://www.proofoffund.com.ng/testimonials' },
  robots: { index: true, follow: true },
};

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen bg-[#EEE9FD] text-[#120E00] pb-20">
      <section className="pt-8 md:pt-12 pb-4 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-medium tracking-tight leading-[1.05]">
            Collected Client <span className="font-[family-name:var(--font-accent),Georgia,serif] italic font-normal text-[#2E1499]">Stories</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-[#120E00]/70 max-w-2xl leading-relaxed">
            Real words from clients we have funded, and how they first found us.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-10">
        {testimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t) => {
              return (
                <figure key={t.name + t.quote.slice(0, 12)} className="bg-white rounded-3xl border border-[#E7E1FB] p-7 md:p-8 flex flex-col">
                  <Quote size={22} className="text-[#2E1499]" aria-hidden="true" />
                  <blockquote className="mt-4 text-lg leading-relaxed flex-grow">{t.quote}</blockquote>

                  <figcaption className="mt-6 pt-5 border-t border-[#120E00]/10">
                    <div className="min-w-0">
                      <p className="font-medium text-lg leading-tight">{t.name}</p>
                      <p className="text-sm text-[#120E00]/60 leading-snug mt-0.5">{t.service}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {t.heardFrom && (
                        <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#120E00]/75 bg-[#EEE9FD] rounded-full px-3 py-1.5">
                          <Compass size={14} className="shrink-0 text-[#2E1499]" aria-hidden="true" />
                          Found us via {t.heardFrom}
                        </p>
                      )}
                      {t.outcome && (
                        <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2E1499] bg-[#EEE9FD] rounded-full px-3 py-1.5">
                          <BadgeCheck size={14} className="shrink-0" aria-hidden="true" />
                          {t.outcome}
                        </p>
                      )}
                    </div>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-[#E7E1FB] p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight">Client stories are coming soon</h2>
            <p className="mt-3 text-lg text-[#120E00]/65 max-w-xl mx-auto leading-relaxed">
              We are collecting feedback from clients we have funded. Meanwhile, ask our POF officer anything.
            </p>
          </div>
        )}
      </section>

      <section className="max-w-7xl mx-auto px-6 mt-10">
        <div className="bg-[#2E1499] text-white rounded-3xl p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight leading-[1.1]">
              Ready to get <span className="font-[family-name:var(--font-accent),Georgia,serif] italic font-normal">funded?</span>
            </h2>
            <p className="mt-3 text-white/80 text-lg">Chat with our POF officer for the exact amount, duration and rate for your visa.</p>
          </div>
          <a
            href="https://wa.link/a8pskc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#EEE9FD] text-[#120E00] font-medium py-4 px-8 rounded-full text-base transition-colors shrink-0"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
