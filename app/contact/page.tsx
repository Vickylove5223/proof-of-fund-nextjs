import { Metadata } from 'next';
import { Phone, MapPin, Clock } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact POF NG by Clearato Global for inquiries, support, and fast processing of your proof of funds in Nigeria. We are available to help you meet your financial requirements.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Us | POF NG by Clearato Global',
    description: 'Get in touch with POF NG by Clearato Global. We process 100% verifiable proof of funds within 24-48 hours.',
    url: 'https://www.proofoffund.com.ng/contact',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact POF NG by Clearato Global',
  description: 'Contact POF NG by Clearato Global for fast, reliable, and verifiable proof of funds.',
  url: 'https://www.proofoffund.com.ng/contact',
  mainEntity: {
    '@type': 'Organization',
    name: 'POF NG by Clearato Global',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+234-810-366-9924',
      contactType: 'customer service',
      email: 'info@proofoffund.com.ng',
      areaServed: 'NG',
      availableLanguage: 'English'
    }
  }
};

const details = [
  { icon: Phone, title: 'Phone', lines: ['08103669924'], href: 'tel:08103669924' },
  { icon: MapPin, title: 'Office Address 1', lines: ['6, Babatunde Jose Street', 'Off Ademola Adetokunbo, V.I', 'Lagos'] },
  { icon: MapPin, title: 'Office Address 2', lines: ['161C Raufu Taylor Close', 'Off Idejo Street, Victoria Island', 'Lagos'] },
  { icon: MapPin, title: 'Office Address 3', lines: ['Plot 1–7 Muri Okunola Street', 'Victoria Island', 'Lagos, Nigeria'] },
  { icon: Clock, title: 'Working Hours', lines: ['Mon-Fri: 09:00 am - 05:00 pm', 'Sat-Sun: Closed'] },
];

export default function ContactPage() {
  return (
    <div className="bg-[#EEE9FD] min-h-screen pb-24 text-[#120E00]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero Section */}
      <div className="bg-[#EEE9FD] pt-8 md:pt-12 pb-4 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-medium tracking-tight leading-[1.05] text-[#120E00] max-w-4xl">
            Contact <span className="font-[family-name:var(--font-accent),Georgia,serif] italic font-normal text-[#2E1499]">Us</span>
          </h1>
          <p className="mt-8 text-base md:text-lg text-[#120E00]/80 max-w-xl md:max-w-3xl leading-relaxed">
            Have questions or need assistance with your proof of funds? Our team is here to help you every step of the way.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-10 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Contact Information */}
          <section className="lg:col-span-8 bg-white rounded-3xl border border-[#E7E1FB] p-8 md:p-10">
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight leading-[1.1]">
              Get in <span className="font-[family-name:var(--font-accent),Georgia,serif] italic font-normal text-[#2E1499]">touch</span>
            </h2>
            <p className="mt-3 text-base md:text-lg text-[#120E00]/65 leading-relaxed">
              We understand the urgency of your applications. Reach out by phone, or visit one of our offices during working hours.
            </p>
            <ul className="mt-8 grid sm:grid-cols-2 gap-x-10">
              {details.map(({ icon: Icon, title, lines, href }) => (
                <li key={title} className="flex items-start gap-4 py-5 border-t border-[#120E00]/10">
                  <span className="w-12 h-12 rounded-full bg-gradient-to-b from-white to-[#E7E1FB] shadow flex items-center justify-center text-[#2E1499] shrink-0">
                    <Icon size={22} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-medium">{title}</h3>
                    {href ? (
                      <a href={href} className="text-base text-[#120E00]/65 hover:text-[#2E1499] transition-colors">{lines[0]}</a>
                    ) : (
                      <p className="text-base text-[#120E00]/65 leading-relaxed">
                        {lines.map((l, i) => (<span key={l} className="md:whitespace-nowrap">{l}{i < lines.length - 1 && <br />}</span>))}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Quick Action / CTA */}
          <section className="lg:col-span-4 bg-[#2E1499] text-white rounded-3xl p-8 md:p-10 flex flex-col justify-between gap-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight leading-[1.1]">
                Fastest way to <span className="font-[family-name:var(--font-accent),Georgia,serif] italic font-normal">reach us</span>
              </h2>
              <p className="mt-4 text-base md:text-lg text-white/80 leading-relaxed">
                For immediate assistance and a faster response, chat with our POF Officer on WhatsApp.
              </p>
            </div>
            <a
              href="https://wa.link/a8pskc"
              target="_blank"
              rel="noreferrer"
              className="self-start inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#EEE9FD] text-[#120E00] font-medium py-4 px-8 rounded-full text-base transition-colors"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </section>
        </div>
      </div>
    </div>
  );
}
