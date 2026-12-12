"use client";

import { useState } from 'react';
import { User, Building2, FileText, Users, ShieldCheck, Wallet } from 'lucide-react';

const accent = "font-[family-name:var(--font-accent),Georgia,serif] italic font-normal";

const personalDetails = [
  "BVN", "Title", "Surname", "First Name", "Middle Name (optional)", "Gender", "Marital Status",
  "Date of Birth", "Country of Birth", "Nationality", "State of Origin", "LGA of Origin",
  "Mother's Maiden Name", "Phone Number", "Email", "POF Amount Needed", "Bank", "Account Number",
  "Occupation", "Residential Address", "State of Residence", "City/Town", "Nearest Bus Stop",
];

const nextOfKin = [
  "Title", "Surname", "First Name", "Middle Name (optional)", "Date of Birth", "Relationship", "Gender",
  "Phone Number", "Email", "Residential Address", "Nearest Bus Stop", "City/Town", "State", "LGA",
];

const individualDocs = [
  { t: "Valid ID", d: "Names must match your BVN." },
  { t: "Utility bill", d: "Must be current." },
  { t: "Passport photograph", d: "Clear, recent photo." },
  { t: "Signature", d: "Signed on plain paper." },
  { t: "Proof of travel (optional)", d: "Admission letter, contract letter, visa or other, if applicable." },
];

const fundSources = [
  "Personal savings account",
  "Family sponsorship account",
];

const narrations = [
  { t: "Liquidation of Investment", d: "Sale of stocks, bonds or treasury bills." },
  { t: "Investment Proceeds", d: "Profits or returns earned from an investment." },
  { t: "Liquidation of Assets", d: "Sale of a physical asset such as a car or equipment." },
  { t: "Assets Proceeds", d: "Money received from the sale of that asset." },
  { t: "Dividend Proceeds", d: "Dividends paid on shares you own." },
  { t: "Salary", d: "Pay from your employer." },
  { t: "Sales of Property/Land", d: "Large one-time deposits, backed by a deed or contract of sale." },
  { t: "Payment for Goods/Services", d: "Business or freelance income." },
  { t: "Gift from Sponsor's Name", d: "Sponsored by a family member, with a deed of gift." },
  { t: "Educational Funds/Sponsorship", d: "Funds for academic purposes only." },
  { t: "IFO Customer's Name", d: "\"In Favour Of\": a third party deposits on someone's behalf." },
  { t: "Rent", d: "Income from properties you own." },
];

const whyItMatters = [
  "The funds are genuinely yours, or legally accessible to you.",
  "The money has been in your account for the required duration (e.g. 28 days for UK visas).",
  "The source of the funds is legitimate and verifiable.",
];

const businessRegistration = [
  { t: "Certificate of Incorporation", d: "Issued by the CAC." },
  { t: "MEMART", d: "Memorandum and Articles of Association." },
  { t: "Status report", d: "Form CAC 1.1." },
  { t: "Tax Clearance Certificate", d: "TCC, up to date." },
  { t: "Company profile", d: "Overview of the business and its activities." },
  { t: "Board resolution", d: "Authorising the POF request." },
  { t: "Directors' valid ID", d: "Passport or NIN." },
];

const businessFinancial = [
  { t: "Audited financial statements", d: "Last 3 years." },
  { t: "Company bank statements", d: "6 to 12 months." },
  { t: "Proforma invoices or contract agreements", d: "Justifying the amount required." },
  { t: "Evidence of previous executions", d: "If applicable." },
];

type Entry = { t: string; d?: string };

function NumberedCard({ step, title, icon: Icon, items, cols = 'lg:grid-cols-3', intro }: {
  step?: string; title: string; icon: React.ComponentType<{ size?: number }>; items: Entry[]; cols?: string; intro?: string;
}) {
  return (
    <section className="bg-white rounded-3xl border border-[#E7E1FB] p-8 md:p-10">
      <div className="mb-2">
        <div>
          {step && <p className="text-sm font-medium text-[#2E1499]">{step}</p>}
          <h2 className="text-2xl md:text-3xl font-medium">{title}</h2>
        </div>
      </div>
      {intro && <p className="text-base md:text-lg text-[#120E00]/65 mt-4">{intro}</p>}
      <ol className={`mt-6 grid sm:grid-cols-2 ${cols} gap-x-10`}>
        {items.map((it, i) => (
          <li key={it.t + i} className="flex gap-4 py-4 border-t border-[#120E00]/10">
            <span className={`${accent} text-3xl text-[#2E1499] w-9 shrink-0 leading-none pt-1`}>{i + 1}</span>
            <div>
              <p className="text-lg font-medium leading-snug">{it.t}</p>
              {it.d && <p className="text-base text-[#120E00]/60 leading-snug mt-0.5">{it.d}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

type Tab = 'individual' | 'business';

export default function RequirementsPage() {
  const [tab, setTab] = useState<Tab>('individual');

  return (
    <div className="min-h-screen bg-[#EEE9FD] font-sans text-[#120E00]">
      {/* Hero */}
      <div className="bg-[#EEE9FD] text-[#120E00] pt-8 md:pt-12 pb-10 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-[2.75rem] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-medium tracking-tight leading-[1.05] text-[#120E00] max-w-4xl">
            POF <span className={`${accent} text-[#2E1499]`}>Requirements</span>
          </h1>
          <p className="mt-8 text-base md:text-lg text-[#120E00]/80 max-w-xl md:max-w-3xl leading-relaxed">
            Visas, loans and international transactions often ask for Proof of Funds. Pick who you are applying as, and see exactly what to prepare.
          </p>

          {/* Tabs */}
          <div role="tablist" aria-label="Applicant type" className="mt-10 flex flex-nowrap w-fit max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden p-1.5 rounded-full bg-white border border-[#E7E1FB] shadow-sm">
            {([
              { id: 'individual', label: 'Individual', icon: User },
              { id: 'business', label: 'Business', icon: Building2 },
            ] as const).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                onClick={(e) => { setTab(id); e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }}
                className={`inline-flex shrink-0 whitespace-nowrap items-center gap-2 px-6 sm:px-8 py-3 rounded-full text-base font-medium transition-colors ${
                  tab === id ? 'bg-[#2E1499] text-white' : 'text-[#120E00]/70 hover:text-[#2E1499]'
                }`}
              >
                <Icon size={18} /> {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-20">
        {tab === 'individual' ? (
          <div role="tabpanel" className="space-y-6">
            <NumberedCard step="Step 1" title="Personal details" icon={User} items={personalDetails.map((t) => ({ t }))} />
            <NumberedCard step="Step 2" title="Next of kin" icon={Users} items={nextOfKin.map((t) => ({ t }))} />
            <NumberedCard step="Step 3" title="Documents to upload" icon={FileText} cols="lg:grid-cols-2" items={individualDocs} />
            <section className="bg-white rounded-3xl border border-[#E7E1FB] overflow-hidden">
              <div className="grid lg:grid-cols-2 lg:divide-x divide-y lg:divide-y-0 divide-[#120E00]/10">
                {[
                  { title: 'How to get funds', sub: 'Where your proof of funds can come from.', icon: Wallet, items: fundSources },
                  { title: 'Why these matter', sub: 'Embassies and institutions need certainty that:', icon: ShieldCheck, items: whyItMatters },
                ].map(({ title, sub, icon: Icon, items }) => (
                  <div key={title} className="p-8 md:p-10">
                    <div>
                      <h2 className="text-2xl md:text-3xl font-medium">{title}</h2>
                    </div>
                    <p className="mt-4 text-base md:text-lg text-[#120E00]/65">{sub}</p>
                    <ol className="mt-6">
                      {items.map((t, i) => (
                        <li key={t} className="flex gap-4 py-4 border-t border-[#120E00]/10">
                          <span className={`${accent} text-3xl text-[#2E1499] w-9 shrink-0 leading-none pt-1`}>{i + 1}</span>
                          <p className="text-lg font-medium leading-snug">{t}</p>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </section>
            <NumberedCard title="Narrations to use" icon={FileText} cols="lg:grid-cols-2" intro="12 embassy-approved narrations for large deposits in your account." items={narrations} />
          </div>
        ) : (
          <div role="tabpanel" className="space-y-6">

            <div className="grid lg:grid-cols-2 gap-6">
              {[
                { title: 'Corporate registration & details', icon: Building2, items: businessRegistration, start: 1 },
                { title: 'Financial documentation', icon: Wallet, items: businessFinancial, start: businessRegistration.length + 1 },
              ].map(({ title, icon: Icon, items, start }) => (
                <section key={title} className="bg-white rounded-3xl border border-[#E7E1FB] p-8">
                  <div className="mb-6">
                    <h2 className="text-2xl font-medium">{title}</h2>
                  </div>
                  <ol className="divide-y divide-[#120E00]/10">
                    {items.map((it, i) => (
                      <li key={it.t} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                        <span className={`${accent} text-3xl text-[#2E1499] w-8 shrink-0 leading-none pt-1`}>{start + i}</span>
                        <div>
                          <p className="text-lg font-medium">{it.t}</p>
                          <p className="text-base text-[#120E00]/60 leading-snug">{it.d}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>
          </div>
        )}

        <section className="mt-6 bg-[#2E1499] text-white rounded-3xl p-8 md:p-10">
              <h2 className="text-2xl md:text-3xl font-medium mb-3">A note on every institution</h2>
              <p className="text-base md:text-lg text-white/80 max-w-3xl leading-relaxed">
                Every institution or embassy has its own rules on formatting, currency conversion and holding periods. Working with experienced professionals like POF NG by Clearato Global means your documents are structured properly the first time, avoiding costly delays or rejections.
              </p>
            </section>
      </div>
    </div>
  );
}
