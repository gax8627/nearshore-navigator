import { getAlternateLanguages } from '@/app/constants/seo-config';
import { Metadata } from 'next';
import RealEstateClient from './RealEstateClient';
import { getDictionary } from '@/app/i18n/get-dictionary';


export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await props.params;
  const canonical = `https://nearshorenavigator.com/${lang}/services/industrial-real-estate-baja`;

  const title = lang === 'es'
    ? 'Parques Industriales en Baja California y Tijuana (2026)'
    : 'Baja California & Tijuana Industrial Parks | Class A (2026)';

  const description = lang === 'es'
    ? 'Parques industriales Clase A en Tijuana y Mexicali: Pacífico, El Florido, FINSA y Nordika. Naves en renta y build-to-suit. Solicite cotización a medida.'
    : 'Class A industrial parks in Tijuana & Mexicali: Pacifico, El Florido, FINSA, Nordika. Lease & build-to-suit site selection. Request custom options.';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'Nearshore Navigator',
      type: 'website',
    },
    alternates: {
      canonical,
      languages: getAlternateLanguages('/services/industrial-real-estate-baja')
    }
  };
}

export default function IndustrialRealEstatePage() {
  return <RealEstateClient />;
}
