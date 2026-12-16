import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How We Work',
  description: 'Learn about the 3 easy steps to get your Proof of Funds sorted in 24-48 hours with POF NG by Clearato Global.',
  alternates: {
    canonical: 'https://www.proofoffund.com.ng/step-guides',
  },
  openGraph: {
    title: 'How We Work | POF NG by Clearato Global',
    description: 'Learn about the 3 easy steps to get your Proof of Funds sorted in 24-48 hours with POF NG by Clearato Global.',
    url: 'https://www.proofoffund.com.ng/step-guides',
  }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
