import WhatsAppIcon from "./components/WhatsAppIcon";
import MySellerModal from './components/MySellerModal';
import Image from 'next/image';
import { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';
import Navbar from './components/Navbar';
import { Inter, Instrument_Serif } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const instrumentSerif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-accent', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.proofoffund.com.ng'),
  title: {
    default: 'POF NG by Clearato Global | 100% Verifiable Proof of Funds Nigeria',
    template: '%s | POF NG by Clearato Global'
  },
  description: 'POF NG by Clearato Global makes it easy to meet financial requirements for visas, business, or education with fast processing (24-48 hours) and 100% verifiable proof of funds in Nigeria.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'POF NG by Clearato Global | 100% Verifiable Proof of Funds',
    description: 'Get your proof of funds sorted in 24-48 hours with POF NG by Clearato Global. Fast, reliable, and verifiable for visa or business applications.',
    url: 'https://www.proofoffund.com.ng',
    siteName: 'POF NG by Clearato Global',
    images: [
      {
        url: '/logo.png',
        width: 800,
        height: 600,
        alt: 'POF NG by Clearato Global Logo',
      }
    ],
    locale: 'en_NG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'POF NG by Clearato Global',
    description: 'Fast, reliable, and verifiable Proof of Funds in Nigeria by POF NG by Clearato Global (24-48 hours processing).',
    images: ['/logo.png'],
  },
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  }
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FinancialService',
  name: 'POF NG by Clearato Global',
  alternateName: ['POF NG', 'POFNG', 'Proof of Fund NG', 'Proof of Funds Nigeria', 'Clearato Global'],
  url: 'https://www.proofoffund.com.ng',
  logo: 'https://www.proofoffund.com.ng/logo.png',
  telephone: '+2348103669924',
  email: 'info@proofoffund.com.ng',
  description: 'Fast, reliable, and verifiable Proof of Funds in Nigeria provided by POF NG by Clearato Global for visa, business, and education applications.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '161C Raufu Taylor Close, Off Idejo Street, Victoria Island',
    addressLocality: 'Lagos',
    addressRegion: 'Lagos',
    addressCountry: 'NG'
  },
  openingHours: 'Mo-Fr 09:00-17:00',
  areaServed: 'NG',
  parentOrganization: {
    '@type': 'Organization',
    name: 'Clearato Global',
    url: 'https://clearato.com'
  },
  provider: {
    '@type': 'Organization',
    name: 'POF NG by Clearato Global'
  }
};

// TODO: replace with your real profile links
const SOCIAL = {
  facebook: 'https://www.facebook.com/',
  instagram: 'https://www.instagram.com/',
  tiktok: 'https://www.tiktok.com/',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning className={`${inter.variable} ${instrumentSerif.variable} bg-[#EEE9FD] text-slate-800 antialiased min-h-screen flex flex-col font-sans`}>
        {/* Top Banner */}
        <div className="bg-[#120E00] text-white text-center py-2.5 px-4 text-sm font-medium tracking-wide">
          Get 100% Verifiable Commercial Bank Proof of Funds (₦3M - ₦500M) in 24 to 48 Hours.
        </div>

        {/* Top Navbar */}
        <Navbar />
        
        <main className="flex-grow">{children}</main>
        
        <footer className="bg-[#EEE9FD] px-3 md:px-6 pb-3 md:pb-6 pt-10 mt-auto">
          <div className="relative max-w-[88rem] mx-auto bg-[#120E00] text-white rounded-3xl overflow-hidden">
            <div className="relative px-6 md:px-12 pt-12 md:pt-16">
              <div className="grid lg:grid-cols-[1.1fr_0.7fr_1.5fr] gap-12">
                {/* Left: heading, contact, social */}
                <div>
                  <h2 className="text-3xl md:text-4xl font-medium leading-tight tracking-tight max-w-md">
                    Get reliable proof of funds at an affordable rate.
                  </h2>
                  <div className="mt-6 flex flex-col gap-2 text-xl text-white/90">
                    <a href="tel:08103669924" className="hover:text-white transition-colors">08103669924</a>
                    <p className="text-white/65 text-base md:text-lg mt-2 leading-relaxed">
                      6, Babatunde Jose Street, Off Ademola Adetokunbo, V.I, Lagos<br />
                      161C Raufu Taylor Close, Off Idejo Street, Victoria Island, Lagos<br />
                      Plot 1–7 Muri Okunola Street, Victoria Island, Lagos, Nigeria<br />
                      Mon-Fri: 09:00 am - 05:00 pm · Sat-Sun: Closed
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-5"><a href="https://wa.me/2348103669924" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="hover:text-[#b9a8f5] transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                  </a><a href={SOCIAL.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-[#b9a8f5] transition-colors"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.026 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971h-1.514c-1.491 0-1.956.931-1.956 1.886v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z"/></svg></a><a href={SOCIAL.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-[#b9a8f5] transition-colors"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z"/></svg></a><a href={SOCIAL.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok" className="hover:text-[#b9a8f5] transition-colors"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z"/></svg></a></div>
                </div>

                {/* Middle: links */}
                <ul className="flex flex-col gap-4 text-lg md:text-xl font-medium">
                  <li><Link href="/" className="hover:text-[#b9a8f5] transition-colors">Home</Link></li>
                  <li><Link href="/see-requirements" className="hover:text-[#b9a8f5] transition-colors">POF Requirements</Link></li>
                  <li><Link href="/step-guides" className="hover:text-[#b9a8f5] transition-colors">How We Work</Link></li>
                  <li><Link href="/guides" className="hover:text-[#b9a8f5] transition-colors">Insights &amp; Updates</Link></li>
                  <li><Link href="/proof-of-fund-calculator" className="hover:text-[#b9a8f5] transition-colors">POF Calculator</Link></li>
                  <li><Link href="/testimonials" className="hover:text-[#b9a8f5] transition-colors">Client Stories</Link></li>
                  <li><Link href="/contact" className="hover:text-[#b9a8f5] transition-colors">Contact Us</Link></li>
                </ul>

                {/* Right: requirements card */}
                <div className="relative rounded-2xl bg-[#2E1499] p-8 sm:pr-[44%] flex flex-col justify-center self-start sm:min-h-[300px] lg:mt-10">
                  <p className="text-2xl font-medium leading-snug mb-6">
                    Know the requirements before you apply.
                  </p>
                  <div className="flex flex-col items-start gap-4">
                    <Link href="/see-requirements" className="bg-white text-[#120E00] hover:bg-[#EEE9FD] text-base font-medium px-5 py-2.5 rounded-lg transition-colors">
                      See requirements
                    </Link>
                    <a href="https://wa.link/a8pskc" target="_blank" rel="noopener noreferrer" className="text-base font-medium text-white/90 hover:text-white inline-flex items-center gap-2">
                      <WhatsAppIcon className="w-5 h-5" />Ask us on WhatsApp →
                    </a>
                  </div>
                  <Image
                    src="/images/extracted/how-to-get-proof-of-funds-in-nigeria-for-embassy-interview-ad7a37ff7f.jpg"
                    alt="POF requirements checklist"
                    width={600}
                    height={400}
                    sizes="(min-width: 640px) 400px, 100vw"
                    className="mt-6 w-full h-44 object-cover rounded-lg shadow-2xl sm:mt-0 sm:h-auto sm:absolute sm:right-6 sm:-top-10 sm:bottom-0 sm:w-[38%] sm:rotate-3"
                  />
                </div>
              </div>

              <div className="mt-14 pt-6 border-t border-white/15 flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/60">
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  <p>&copy; {new Date().getFullYear()} POF NG by Clearato Global</p>
                  <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                  <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
                </div>
              </div>

              {/* Brand logo (same as header) */}
              <div className="mt-10 pb-10 md:pb-14 flex flex-col items-center">
                <Image src="/logo-footer.png" alt="POF NG by Clearato Global" width={1257} height={345} sizes="(min-width: 1152px) 1152px, 100vw" className="w-full h-auto select-none" />
                <span className="mt-4 text-sm md:text-base font-bold tracking-[0.25em] uppercase text-[#b9a8f5]">by Clearato Global</span>
              </div>
            </div>
          </div>
        </footer>
        <div className="fixed bottom-6 right-6 z-[999] flex items-center gap-3 group">
          <span className="inline bg-white text-slate-800 text-sm font-bold py-2 px-4 rounded-full shadow-lg border border-slate-100 pointer-events-none whitespace-nowrap">Live Chat our POF Officer</span>
          <a href="https://wa.link/a8pskc" target="_blank" rel="noreferrer" aria-label="WhatsApp Chat Button" className="bg-[#25D366] text-white p-3 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center justify-center h-12 w-12">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
          </a>
        </div>
        <MySellerModal />
      </body>
    </html>
  );
}

