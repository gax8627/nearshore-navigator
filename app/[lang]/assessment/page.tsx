import { getAlternateLanguages } from '@/app/constants/seo-config';
import { Metadata } from 'next';
import AssessmentClient from './AssessmentClient';

export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await props.params;
  const title = '2027 Mexico Manufacturing Readiness Assessment | Free';
  const description =
    'Take our free 6-question 2027 Mexico readiness check. Benchmark Shelter vs. Contract Mfg vs. Lease across 15+ cities with 46h workweek & turnover buffers.';

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `https://nearshorenavigator.com/${lang}/assessment`,
      languages: getAlternateLanguages('/assessment'),
    },
    openGraph: {
      title,
      description,
      url: `https://nearshorenavigator.com/${lang}/assessment`,
      siteName: 'Nearshore Navigator',
      locale: lang === 'es' ? 'es_MX' : 'en_US',
      type: 'website',
    },
  };
}

export default function AssessmentPage() {
  return <AssessmentClient />;
}
