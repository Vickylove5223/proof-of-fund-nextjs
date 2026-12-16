"use client";

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, ArrowRight } from 'lucide-react';

export default function HowWeWorkPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [tab, setTab] = useState<'before' | 'during' | 'after'>('before');
  const tabs = [
    { id: 'before', label: 'Before you get funded' },
    { id: 'during', label: 'When you get it' },
    { id: 'after', label: 'After getting it' },
  ] as const;

  const faqs: { q: string; a: string; cat: 'before' | 'during' | 'after'; href?: string }[] = [
    { 
      q: "How and when will I pay the interest fee?", href: "/cost-of-proof-of-funds-for-uk-canada-visa-from-nigeria-2026-complete-pricing-guide", cat: "during", 
      a: "You provide us with your details, we open the mandate for you, you pay for the interest rate for the 1st month, then we fund your account. After the mandate expires you can either tell us you want to extend the fund in your account or we take the money back if you don't want to extend it." 
    },
    { 
      q: "Which narration can I use?", href: "/12-best-narration-for-proof-of-funds-in-nigeria", cat: "before", 
      a: "You should choose a narration that fits your profile, visa type, and the source of funds in your account. For example, you can use 'Investment Return' from a finance company (we can provide an investment certificate to back this up). If you are a student, you can use 'Study Allowance' issued by a family member's company. You can also use 'Sponsorship' if you are under 40 and have a parent with a strong income (₦1M+) or who is retired. Other options include 'Sales of Assets' and more. We will help you pick the perfect narration!" 
    },
    { 
      q: "Who am I paying to?", cat: "before", 
      a: "Clearato Global (the parent company behind POF NG by Clearato Global). You can learn more about our parent company here: https://clearato.com/" 
    },
    { 
      q: "Can I get an investment certificate?", href: "/how-to-get-investment-letter-for-pof-in-nigeria", cat: "before", 
      a: "Yes, we also can provide anyone that needs it at a price." 
    },
    { 
      q: "What are the documents required for starting?", href: "/see-requirements", cat: "before", 
      a: "See the requirement here: https://www.proofoffund.com.ng/see-requirements/" 
    },
    { 
      q: "How long will this take?", href: "/how-long-does-it-take-to-arrange-proof-of-funds-in-nigeria", cat: "during", 
      a: "24 hrs to 48 hrs is our disbursement process for you to get the fund." 
    },
    { 
      q: "Can I use a new account?", href: "/can-i-use-a-newly-opened-bank-account-for-visa-proof-of-funds", cat: "before", 
      a: "Yes, if you are building your account for the 6 months or number of months your embassy required." 
    },
    { 
      q: "Can I use my Opay, Moniepoint or any micro finance bank?", href: "/can-i-use-opay-as-proof-of-funds", cat: "before", 
      a: "It depends on the embassy you are applying to, as some countries do accept microfinance banks. We advise you to check your embassy's official website to confirm if they accept them. Otherwise, we highly recommend using commercial banks as they are widely accepted for all official purposes." 
    },
    { 
      q: "How will my account be liened? Will I still be able to use the account?", href: "/learn-how-proof-of-fund-pof-works-in-nigeria-step-by-step-guide", cat: "during", 
      a: "To place the lien, you will provide us with your account details, and we will open a mandate with your bank. The bank then places a lien (a temporary hold) only on the specific funded amount. Yes, you will still be able to use your account for your regular transactions, but you cannot withdraw the specific POF amount." 
    },
    {
      q: "Is the Proof of Funds legal and verifiable?", href: "/how-to-verify-if-a-pof-provider-in-nigeria-is-legit-or-a-scam", cat: "before",
      a: "Yes, our Proof of Funds is 100% legal and verifiable by any embassy, school, or financial institution. The funds are physically deposited into your account by our partner finance houses."
    },
    {
      q: "Do I need to give you my ATM card, PIN, or banking passwords?", href: "/how-not-to-get-scammed-by-fake-proof-of-funds-agents-in-nigeria", cat: "before",
      a: "No, you retain full control of your account at all times. We only require a bank mandate to place a lien on the funded amount. We will never ask for your ATM card, PIN, or login passwords."
    },
    {
      q: "What happens if my visa processing takes longer than expected?", href: "/how-long-must-pof-stay-in-account-for-canada-visa", cat: "after",
      a: "If your visa processing takes longer than 30 days, you can easily renew the Proof of Funds for another 30-day cycle by paying the interest fee for the extended period."
    },
    {
      q: "Do you provide Proof of Funds for family or dependent visas?", cat: "before",
      a: "Absolutely. We can provide Proof of Funds that covers the required amount for the principal applicant as well as all accompanying dependents."
    },
    {
      q: "Can you fund my spouse's or parent's account and then transfer it to me?",
      cat: "before",
      a: "No, we can't do that. The Proof of Funds is placed directly in your own account, in your name."
    },
    {
      q: "How will I know my account has been funded?",
      cat: "during",
      a: "Check your bank app or bank statement. The POF amount shows in your account balance and on your statement as a credit with a narration explaining the source of the funds. If you don't see it within our 24 to 48 hour window, message us on WhatsApp with your payment receipt and we will follow it up.",
      href: "/learn-how-proof-of-fund-pof-works-in-nigeria-step-by-step-guide"
    },
    {
      q: "Can I withdraw the POF money once it arrives?",
      cat: "during",
      a: "No. The lien blocks only the exact POF amount, so it cannot be withdrawn or transferred until the period ends. That is what makes the funds verifiable for the embassy, school or institution."
    },
    {
      q: "What can I still do with my account while the funds are in it?",
      cat: "during",
      a: "Everything else. You can receive other deposits, make transfers, use your debit card and pay bills. Only the specific POF amount is blocked, so keep your normal money movements separate from it.",
      href: "/learn-how-proof-of-fund-pof-works-in-nigeria-step-by-step-guide"
    },
    {
      q: "What narration will show on my statement?",
      cat: "during",
      a: "The credit comes with a narration that fits your profile and the source of funds we agreed with you, such as Liquidation of Investment, Salary, Educational Funds/Sponsorship or Gift from Sponsor. It should match the documents you submit, so do not change it or add your own.",
      href: "/12-best-narration-for-proof-of-funds-in-nigeria"
    },
    {
      q: "What happens when my funding period ends?",
      cat: "after",
      a: "Each cycle lasts 30 days from the day you receive the funds. If you don't extend, we release the lien and the POF amount goes back to us, which settles the transaction. The balance history stays on your statement.",
      href: "/learn-how-proof-of-fund-pof-works-in-nigeria-step-by-step-guide"
    },
    {
      q: "How do I get my bank statement after the period ends?",
      cat: "after",
      a: "Download it from your mobile banking app, or visit your bank branch to request an official stamped statement. It shows the full period during which the funds were in your account, and that is what you submit as proof of funds.",
      href: "/bank-statement-and-reference-letter-costs-in-nigeria-gtb-access-zenith-uba"
    },
    {
      q: "Can I extend after the first month?",
      cat: "after",
      a: "Yes. You can extend for one or more months by paying the interest fee for each renewal period. Tell us before your due date so the extension starts exactly when the first cycle ends and your statement has no gap."
    },
    {
      q: "Will I be reminded before the period ends?",
      cat: "after",
      a: "Yes. We contact you before your due date so you can decide whether to extend or let the funds go back. Replying early helps us avoid any gap in your statement."
    },
    {
      q: "Will the embassy be able to verify my statement?",
      cat: "after",
      a: "Yes. The funds are real money in your own account, shown on a statement from your bank, so embassies and schools can verify them. Submit the statement exactly as your bank issues it and keep the narration consistent with your other documents.",
      href: "/how-do-embassies-verify-bank-statements-in-nigeria"
    },
    {
      q: "What if my visa is refused?",
      cat: "after",
      a: "A refusal is not always about your funds, so read the reason on your refusal letter first. If it was financial, we can help you set up a fresh Proof of Funds with a clean statement before you reapply.",
      href: "/how-to-reapply-after-uk-visa-refusal-appendix-v-4-2-financial-reasons"
    }
  ];

  const mustKnow: { t: string; d: string; href?: string }[] = [
    { t: "The exact amount required", d: "Confirm the actual amount your embassy or school requires before you start, so you fund the right figure." },
    { t: "Your source of funds", d: "Know the source you want to claim, for example an investment certificate or a gift deed. Your narration must match it.", href: "/12-best-narration-for-proof-of-funds-in-nigeria" },
    { t: "You must have access to your account", d: "You need full access to the account so you can transfer and withdraw your own money." },
    { t: "A reference letter from your bank", d: "You will need one. You can get it through your bank app or by visiting the bank." },
    { t: "Build your statement for the full duration", d: "Do not leave only the POF money in the account. Your statement must show the activity of your own account for the whole period required." },
    { t: "The POF money is a loan", d: "Interest must be paid every month for as long as the funds stay in your account." },
  ];

  return (
    <main className="min-h-screen bg-[#EEE9FD] pb-24 font-sans text-[#120E00]">
      <div className="bg-[#EEE9FD] text-[#120E00] pt-8 md:pt-12 pb-32 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-medium tracking-tight leading-[1.05] text-[#120E00] max-w-4xl">How We <span className="font-[family-name:var(--font-accent),Georgia,serif] italic font-normal text-[#2E1499]">Work</span></h1>
          <p className="mt-8 text-base md:text-lg text-[#120E00]/80 max-w-xl md:max-w-3xl leading-relaxed">
            Getting your Proof of Funds is a simple, straightforward process. Follow these three easy steps to get funded.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-16 relative z-10 mb-20">
        <div className="relative rounded-3xl overflow-hidden border-[3px] border-[#120E00]">
          <Image src="/featured-info-v2.webp" alt="Featured Proof of Funds Information" width={1024} height={559} priority sizes="(min-width: 1152px) 1152px, 100vw" className="w-full h-auto object-cover" />
        </div>
      </div>

      <section className="px-6 pt-4 pb-12">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-[#E7E1FB] p-8 md:p-10">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight leading-[1.1]">
            Must know before getting <span className="font-[family-name:var(--font-accent),Georgia,serif] italic font-normal text-[#2E1499]">funded</span>
          </h2>
          <p className="mt-3 text-base md:text-lg text-[#120E00]/65 leading-relaxed">
            Go through these six points first. They save you time and help your application succeed.
          </p>
          <ol className="mt-6 grid sm:grid-cols-2 gap-x-10">
            {mustKnow.map((it, i) => (
              <li key={it.t} className="flex gap-4 py-5 border-t border-[#120E00]/10">
                <span className="font-[family-name:var(--font-accent),Georgia,serif] italic font-normal text-3xl text-[#2E1499] w-9 shrink-0 leading-none pt-1">{i + 1}</span>
                <div>
                  <p className="text-lg font-medium leading-snug">{it.t}</p>
                  <p className="text-base text-[#120E00]/60 leading-snug mt-1">{it.d}</p>
                  {it.href && (
                    <Link href={it.href} className="inline-flex items-center gap-1.5 mt-2 font-medium text-[#2E1499] hover:underline">
                      Learn more <ArrowRight size={16} />
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pt-4 pb-20 px-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqs.map((faq) => ({
                "@type": "Question",
                "name": faq.q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.a
                }
              }))
            })
          }}
        />
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-medium leading-[1.05] tracking-tight text-[#120E00] mb-10 text-center">
            Frequently asked <span className="font-[family-name:var(--font-accent),Georgia,serif] italic font-normal text-[#2E1499]">questions</span>
          </h2>
          <div role="tablist" aria-label="FAQ stage" className="flex flex-nowrap gap-1 p-1.5 mx-auto w-fit max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden rounded-full bg-white border border-[#E7E1FB] shadow-sm mb-8">
            {tabs.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id}
                onClick={(e) => { setTab(t.id); setOpenFaq(null); e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }}
                className={`shrink-0 whitespace-nowrap px-5 sm:px-6 py-2.5 rounded-full text-sm sm:text-base font-medium transition-colors ${tab === t.id ? 'bg-[#2E1499] text-white' : 'text-[#120E00]/70 hover:text-[#2E1499]'}`}>
                {t.label}
              </button>
            ))}
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => faq.cat !== tab ? null : (
              <div key={i} className={`rounded-2xl ${openFaq === i ? "bg-white shadow-sm" : "bg-white/60"}`} itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-5 flex justify-between items-center gap-4 text-left" aria-expanded={openFaq === i}
                >
                  <span itemProp="name" className="text-lg md:text-xl">{faq.q}</span>
                  <ChevronDown size={22} className={`shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                <div 
                  itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer"
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-[32rem] pb-6' : 'max-h-0'}`}
                >
                  {faq.a.includes('https://') ? (
                    <div itemProp="text" className="text-[#120E00]/65 text-base md:text-lg leading-relaxed">
                      {faq.a.split('https://')[0]}
                      <a href={`https://${faq.a.split('https://')[1]}`} target="_blank" rel="noopener noreferrer" className="text-[#2E1499] underline font-medium">
                        https://{faq.a.split('https://')[1]}
                      </a>
                    </div>
                  ) : (
                    <div itemProp="text" className="text-[#120E00]/65 text-base md:text-lg leading-relaxed">{faq.a}</div>
                  )}
{faq.href && (
                    <Link href={faq.href} className="inline-flex items-center gap-1.5 mt-4 font-medium text-[#2E1499] hover:underline">
                      Learn more <ArrowRight size={16} />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col gap-12 text-left">
          
          <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
            <span className="text-6xl md:text-8xl font-[family-name:var(--font-accent),Georgia,serif] italic font-normal text-[#2E1499] opacity-80 leading-none">1</span>
            <div>
              <h3 className="text-3xl md:text-4xl font-medium leading-[1.1] tracking-tight text-[#120E00] mb-4">Chat with us & Get Funded</h3>
              <p className="text-[#120E00] text-lg leading-relaxed opacity-90">
                Contact us via WhatsApp on <strong>08103669924</strong> to discuss the exact amount you need, the bank you prefer to use, and the rate for that bank. Once everything is agreed and approved, we proceed to transfer the requested POF amount directly to your Bank Account.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
            <span className="text-6xl md:text-8xl font-[family-name:var(--font-accent),Georgia,serif] italic font-normal text-[#2E1499] opacity-80 leading-none">2</span>
            <div>
              <h3 className="text-3xl md:text-4xl font-medium leading-[1.1] tracking-tight text-[#120E00] mb-4">Confirm & Secure Your POF</h3>
              <p className="text-[#120E00] text-lg leading-relaxed opacity-90">
                After receiving the funds, you can instantly confirm by checking your bank app or bank statement. The funds are "frozen" by a lien during your verification period. You retain full control to use your account for other regular transactions, but you cannot withdraw the POF principal.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
            <span className="text-6xl md:text-8xl font-[family-name:var(--font-accent),Georgia,serif] italic font-normal text-[#2E1499] opacity-80 leading-none">3</span>
            <div>
              <h3 className="text-3xl md:text-4xl font-medium leading-[1.1] tracking-tight text-[#120E00] mb-4">Extension or Liquidation</h3>
              <p className="text-[#120E00] text-lg leading-relaxed opacity-90">
                Each funding cycle lasts exactly 30 days starting from the date you receive the funds. We will notify you 5 days and 1 day before your due date. You can choose to extend (for 1 or more months) by paying the renewal fee, and your extension will start precisely when the first cycle ends. Otherwise, if you confirm the funds are no longer needed, we initiate the lien release and liquidate the funds back to our account to officially settle the transaction.
              </p>
            </div>
          </div>

        </div>


      </div>
    </main>
  );
}
