import { Metadata } from 'next';
import { getAlternateLanguages, BASE_URL } from '@/app/constants/seo-config';
import { getDictionary } from '@/app/i18n/get-dictionary';
import CustomsBrokerageClient from './CustomsBrokerageClient';

export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);

  const title = lang === 'en'
    ? 'Customs Brokerage & Trade Compliance Mexico | Annex 24/30 & USMCA'
    : `${dict.customsPage?.heroTitle || 'Customs Brokerage & Trade Compliance'} ${dict.customsPage?.heroTitleHighlight || 'in Mexico'}`;

  const description = lang === 'en'
    ? 'Standalone unbundled customs brokerage advisory in Mexico: Pedimentos coordination, Annex 24/30 IMMEX inventory tracking, USMCA qualification, and Section 301 strategy.'
    : dict.customsPage?.heroSubtitle || 'Customs brokerage and cross-border trade compliance advisory in Mexico.';

  return {
    title,
    description,
    openGraph: {
      title: 'Customs Brokerage & Cross-Border Trade Compliance Mexico | Nearshore Navigator',
      description: 'Pedimentos coordination, Annex 24/30 digital inventory tracking, USMCA origin frameworks, and Section 301 compliance strategy.',
      url: `${BASE_URL}/${lang}/services/customs-brokerage`,
      siteName: 'Nearshore Navigator',
      type: 'website',
    },
    alternates: {
      canonical: `${BASE_URL}/${lang}/services/customs-brokerage`,
      languages: getAlternateLanguages('/services/customs-brokerage')
    }
  };
}

export default async function CustomsBrokeragePage(props: { params: Promise<{ lang: string }> }) {
  const { lang } = await props.params;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/${lang}` },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": `${BASE_URL}/${lang}/services` },
        { "@type": "ListItem", "position": 3, "name": "Customs Brokerage & Trade Compliance", "item": `${BASE_URL}/${lang}/services/customs-brokerage` }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Mexico Customs Brokerage & Cross-Border Compliance",
      "provider": {
        "@type": "Organization",
        "name": "Nearshore Navigator",
        "url": BASE_URL
      },
      "serviceType": "Customs Brokerage & International Trade Compliance Advisory",
      "areaServed": [
        { "@type": "Country", "name": "Mexico", "identifier": "MX" },
        { "@type": "State", "name": "Baja California" },
        { "@type": "City", "name": "Tijuana" },
        { "@type": "City", "name": "Mexicali" },
        { "@type": "City", "name": "Ciudad Juarez" },
        { "@type": "City", "name": "Monterrey" }
      ],
      "description": "Standalone unbundled customs brokerage advisory in Mexico: Pedimentos coordination, Annex 24/30 IMMEX digital inventory control, USMCA origin qualification, and Section 301 compliance strategy.",
      "offers": {
        "@type": "Offer",
        "url": `${BASE_URL}/${lang}/services/customs-brokerage`
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Customs & Trade Compliance Services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Pedimentos de Importación & Exportación Processing" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Anexo 24 & Anexo 30 Digital Inventory Control" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "USMCA (T-MEC) Rules of Origin Qualification & Certificates" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Section 301 Tariff Strategy via Substantial Transformation" } }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is standalone unbundled customs brokerage in Mexico?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Standalone unbundled customs brokerage allows US companies to contract directly with licensed Mexican Agentes Aduanales and trade compliance experts without bundling full-scope shelter administrative packages. Companies maintain direct visibility into Pedimentos and Annex 24/30 inventory controls with customized fee structures."
          }
        },
        {
          "@type": "Question",
          "name": "How does a Pedimento de Importación clear Mexican customs?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A Pedimento is the legal customs declaration submitted to Mexico's SAT (Servicio de Administración Tributaria) via VUCEM. A licensed Agente Aduanal classifies your items by tariff code (Fracción Arancelaria & NICO), calculates applicable duties or IMMEX exemptions, attaches digital invoices (COVE), and routes the shipment through border customs (such as Otay Mesa or Laredo) with electronic pre-clearance."
          }
        },
        {
          "@type": "Question",
          "name": "Why are Annex 24 and Annex 30 inventory systems legally mandatory?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Under Mexican tax law, IMMEX companies may import qualifying raw materials temporarily with deferred/credited 16% VAT under CIVA certification. Annex 24 tracks raw material entry, BOM explosion, finished goods export, and statutory residency periods. Annex 30 (formerly Annex 31) manages VAT/IEPS credit balances with SAT. Failing to reconcile Annex 24/30 can expose companies to retroactive VAT assessments and IMMEX suspension."
          }
        },
        {
          "@type": "Question",
          "name": "How can manufacturing in Mexico affect US Section 301 tariffs on Chinese inputs?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Under U.S. Customs Substantial Transformation regulations (19 CFR § 134.1 / 19 U.S.C. § 1304), when foreign raw materials or components undergo qualifying substantial processing in Mexico, the country of origin may shift to Mexico. Eligibility depends on CBP rules, binding rulings, and product-specific tariffs, so consult licensed US customs counsel before relying on duty changes."
          }
        },
        {
          "@type": "Question",
          "name": "What is required to qualify goods for 0% duty under USMCA (T-MEC)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "To qualify for preferential 0% USMCA tariffs, products must satisfy specific Rules of Origin—either Regional Value Content (RVC) requirements (e.g., 60-75% North American content) or Tariff Shift rules (Change in Tariff Classification). Our team conducts origin verification, prepares USMCA Certificates of Origin (Form CBP 434), and maintains audit-ready defense files for 5 years."
          }
        },
        {
          "@type": "Question",
          "name": "What is a Virtual Pedimento (V1 / V5 entry)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A Virtual Pedimento allows IMMEX maquiladoras to transfer raw materials, sub-assemblies, or tooling to another IMMEX facility or supplier within Mexico without physically hauling goods back into the United States first. This eliminates thousands of dollars in cross-border freight and speeds up local supply chain integration."
          }
        }
      ]
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CustomsBrokerageClient />
    </>
  );
}
