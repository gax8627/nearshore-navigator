import { getAlternateLanguages } from '@/app/constants/seo-config';
import { Metadata } from 'next';
import CostCalculatorClient from './CostCalculatorClient';

type Props = {
  params: Promise<{
    lang: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;

  return {
    title: { absolute: 'Mexico Manufacturing Cost Calculator (2026 Planning Tool)' },
    description: 'Model directional Mexico vs. US manufacturing scenarios, Class A industrial footprint, and operating model trade-offs. Request a custom quote for budgeting.',
    openGraph: {
      title: 'Mexico Manufacturing Cost Calculator (2026 Planning Tool)',
      description: 'Model directional Mexico vs. US manufacturing scenarios, Class A industrial footprint, and operating model trade-offs. Request a custom quote for budgeting.',
      url: `https://nearshorenavigator.com/${lang}/tools/cost-calculator`,
    },
    alternates: {
      canonical: `https://nearshorenavigator.com/${lang}/tools/cost-calculator`,
      languages: getAlternateLanguages('/tools/cost-calculator')
    }
  };
}

export default async function CostCalculatorPage({ params }: Props) {
  const { lang } = await params;

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Baja California Manufacturing Cost Calculator",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "author": {
      "@type": "Person",
      "name": "Denisse Martinez",
      "url": `https://nearshorenavigator.com/${lang}/about/denisse-martinez`
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <CostCalculatorClient language={lang} />
    </>
  );
}
