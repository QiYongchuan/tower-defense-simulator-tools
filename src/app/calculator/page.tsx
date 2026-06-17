import type { Metadata } from 'next';
import { generateSEOMetadata, generateFAQSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import CalculatorClient from './CalculatorClient';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Tower Defense Simulator DPS Calculator',
  description: 'Calculate tower DPS, cost efficiency, and buff combinations for Tower Defense Simulator. Free and updated for 2026.',
  path: '/calculator',
});

export default function CalculatorPage() {
  const faqSchema = generateFAQSchema([
    {
      question: 'How does the TDS DPS Calculator work?',
      answer: 'Enter your tower damage, fire rate, range, and cost. Select a buff combination to see real-time DPS and cost efficiency calculations.',
    },
    {
      question: 'Is the calculator free?',
      answer: 'Yes, the calculator is completely free to use.',
    },
  ]);

  return (
    <>
      <JsonLd data={faqSchema} />
      <CalculatorClient />
    </>
  );
}
