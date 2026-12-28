'use client';

import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

const HREF = 'https://www.myseller.shop/?utm_source=proofoffund.com.ng&utm_medium=popup';
const SEEN_KEY = 'myseller-ad-seen';
const DELAY_MS = 15000;

// Shown once per browser session, after the visitor has had time to read.
export default function MySellerModal() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) return;
    const timer = setTimeout(() => {
      sessionStorage.setItem(SEEN_KEY, '1');
      ref.current?.showModal();
    }, DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-label="Advertisement: MySeller"
      // A click on the dialog element itself is a click on the backdrop.
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl bg-[#120E00] p-0 text-white backdrop:bg-black/60"
    >
      <div className="relative flex flex-col items-start gap-4 p-7">
        <button
          type="button"
          onClick={close}
          aria-label="Close advertisement"
          className="absolute right-4 top-4 rounded-full p-2 text-white/70 hover:bg-white/10 hover:text-white"
        >
          <X size={20} aria-hidden />
        </button>
        <span className="text-xs uppercase tracking-widest text-white/50">Sponsored</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://www.myseller.shop/apple-icon.png" alt="" width={56} height={56} loading="lazy" className="h-14 w-14 rounded-2xl" />
        <p className="text-2xl font-medium leading-tight tracking-tight">
          Create your own online store in minutes with Myseller.shop
        </p>
        <p className="text-base leading-relaxed text-white/75">
          Sell products, downloads and coaching from one link, take orders and get paid across Africa.
        </p>
        <a
          href={HREF}
          target="_blank"
          rel="sponsored noopener noreferrer"
          onClick={close}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f2b8f0] px-8 py-4 text-base font-medium text-[#111111] no-underline transition-opacity hover:opacity-90"
        >
          Create your store
          <ArrowUpRight size={18} aria-hidden />
        </a>
      </div>
    </dialog>
  );
}
