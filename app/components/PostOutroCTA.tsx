import { ArrowRight } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';

export default function PostOutroCTA() {
  return (
    <div className="bg-[#2E1499] text-white rounded-3xl p-8 md:p-12 mt-16 mb-12 text-center flex flex-col items-center gap-6">
      <div className="max-w-2xl">
        <h3 className="text-3xl md:text-4xl font-medium tracking-tight text-white mb-4 leading-[1.1]">
          Chat us Via Whatsapp to Get up to ₦500 million Proof of fund Today.
        </h3>
        <p className="text-white/75 text-lg leading-relaxed">
          Whether you are applying for studentship, business deals, contracts, student visas, and immigration, we can fund you.
        </p>
      </div>

      <div className="mt-4">
        <a
          href="https://wa.link/a8pskc"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex bg-white text-[#120E00] hover:bg-[#EEE9FD] font-medium py-4 px-8 rounded-full items-center justify-center gap-3 text-base transition-colors"
        >
          <WhatsAppIcon className="w-5 h-5" />
          Chat with our POF officer
          <ArrowRight size={20} />
        </a>
      </div>
    </div>
  );
}
