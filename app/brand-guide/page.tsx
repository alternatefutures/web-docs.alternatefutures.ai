import { Instrument_Serif } from 'next/font/google';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { docsLayoutProps } from '@/lib/layout.docs';
import BrandGuideContent from './brand-guide-content';
import type { Metadata } from 'next';

const serif = Instrument_Serif({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-instrument-serif',
});

export const metadata: Metadata = {
  title: 'Brand guide',
  description:
    'Use the Alternate Futures V4 colors, type scale, editorial illustrations, logos and writing guidelines.',
};

export default function BrandGuidePage() {
  return (
    <DocsLayout {...docsLayoutProps()}>
      <main className={`brand-guide-page ${serif.variable}`}>
        <BrandGuideContent />
      </main>
    </DocsLayout>
  );
}
