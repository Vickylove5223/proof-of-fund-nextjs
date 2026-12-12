import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

export default function PostIntroCTA() {
  return (
    <div className="bg-[#2E1499] rounded-3xl p-6 md:p-10 mb-10 text-white">
      <p className="text-lg md:text-xl text-white/85 leading-relaxed mb-4">
        Every year, thousands of Nigerians require <strong>Proof of Fund (POF)</strong> for different purposes, from studying abroad, securing immigration visas, to winning business contracts and tenders.
      </p>
      <p className="text-lg md:text-xl text-white/85 leading-relaxed mb-4">
        In all these cases, you must provide <strong>verifiable financial evidence</strong> that you have the required funds. But the process can be stressful, confusing, and time-sensitive.
      </p>
      <p className="text-lg md:text-xl text-white/85 leading-relaxed mb-8">
        That's where <strong>POF NG by Clearato Global</strong> comes in. We provide <strong>legitimate, verifiable Proof of Fund and investment certificate documents</strong> tailored to your specific needs:
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <a 
          href="https://wa.link/a8pskc" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-white hover:bg-[#EEE9FD] text-[#120E00] font-medium py-4 px-8 rounded-full text-base flex items-center justify-center gap-2.5 transition-colors"
        >
          <WhatsAppIcon className="w-5 h-5" />
          Chat with us on WhatsApp
        </a>
        <Link 
          href="/see-requirements" 
          className="inline-flex items-center justify-center gap-2 text-white font-medium px-3 py-4 text-base hover:underline"
        >
          See Requirements
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
