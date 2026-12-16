import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Proof Of Fund Calculator',
  description: 'Calculate your Proof of Funds effortlessly. Get a detailed breakdown of monthly and total interest for Nigerian banks.',
  alternates: {
    canonical: 'https://www.proofoffund.com.ng/proof-of-fund-calculator',
  },
  openGraph: {
    title: 'Proof Of Fund Calculator | POF NG by Clearato Global',
    description: 'Calculate your Proof of Funds effortlessly with POF NG by Clearato Global. Get a detailed breakdown of monthly and total interest for Nigerian banks.',
    url: 'https://www.proofoffund.com.ng/proof-of-fund-calculator',
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
