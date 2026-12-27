import { ArrowUpRight } from 'lucide-react';

const HREF = 'https://www.myseller.shop/?utm_source=proofoffund.com.ng&utm_medium=banner';

export default function MySellerBanner({ className = '' }: { className?: string }) {
  return (
    <aside aria-label="Advertisement: MySeller" className={`@container ${className}`}>
      <div className="grid gap-6 rounded-3xl bg-[#120E00] p-6 md:p-8 @3xl:grid-cols-[minmax(0,1fr)_auto] @3xl:items-center @3xl:gap-10">
        <div className="flex flex-col items-start gap-4 @lg:flex-row">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://www.myseller.shop/apple-icon.png" alt="" width={56} height={56} loading="lazy" className="h-14 w-14 shrink-0 rounded-2xl" />
          <div className="min-w-0">
            <p className="text-2xl font-medium leading-tight tracking-tight text-white md:text-3xl">
              Create your own online store in minutes with Myseller.shop
            </p>
            <p className="mt-2 text-base leading-relaxed text-white/75 md:text-lg">
              Sell products, downloads and coaching from one link, take orders and get paid across Africa.
            </p>
          </div>
        </div>
        <a
          href={HREF}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#f2b8f0] px-8 py-4 text-base font-medium text-[#111111] no-underline transition-opacity hover:opacity-90"
        >
          Create your store
          <ArrowUpRight size={18} aria-hidden />
        </a>
      </div>
    </aside>
  );
}
