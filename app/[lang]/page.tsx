import { getDictionary } from '../i18n/get-dictionary';
import HomeClient from "./HomeClient";
import { Metadata } from 'next';
import { getAllPosts } from '@/app/constants/blog-data';

export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await props.params;
  const dict = await getDictionary(lang);
  
  return {
    title: dict.home?.metaTitle || 'Nearshore Navigator | Industrial Manufacturing In Baja California',
    description: dict.home?.metaDescription || 'Strategic advisory for US companies expanding to Mexico.',
    alternates: {
      canonical: `https://nearshorenavigator.com/${lang}`,
      languages: {
        'en': 'https://nearshorenavigator.com/en',
        'es': 'https://nearshorenavigator.com/es',
        'de': 'https://nearshorenavigator.com/de',
        'ja': 'https://nearshorenavigator.com/ja',
        'x-default': 'https://nearshorenavigator.com/en',
      }
    }
  };
}

export default function Home() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://nearshorenavigator.com/#organization",
        "name": "Nearshore Navigator",
        "url": "https://nearshorenavigator.com",
        "logo": "https://nearshorenavigator.com/logo.webp",
        "description": "Premier North American trade compliance, industrial shelter services, and nearshore manufacturing advisory headquartered in San Diego and Tijuana.",
        "sameAs": [
          "https://www.linkedin.com/company/nearshore-navigator",
          "https://x.com/nearshorenav"
        ]
      },
      {
        "@type": "Person",
        "@id": "https://nearshorenavigator.com/en/about/denisse-martinez#person",
        "name": "Denisse Martinez",
        "jobTitle": "Founder & Principal Nearshore Advisor",
        "worksFor": {
          "@type": "Organization",
          "@id": "https://nearshorenavigator.com/#organization"
        },
        "url": "https://nearshorenavigator.com/en/about/denisse-martinez",
        "sameAs": [
          "https://www.linkedin.com/in/denissemartinez",
          "https://x.com/denisse_nearshore"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://nearshorenavigator.com/#website",
        "name": "Nearshore Navigator",
        "url": "https://nearshorenavigator.com",
        "publisher": {
          "@type": "Organization",
          "@id": "https://nearshorenavigator.com/#organization"
        }
      }
    ]
  };

  const FLAGSHIP_SLUGS = [
    'top-10-shelter-companies-in-mexico-2026-matrix',
    'contract-manufacturing-vs-shelter-vs-standalone-mexico-2027',
    'mexico-40-hour-workweek-2027-manufacturing-compliance-cost-guide',
  ];
  const allPosts = getAllPosts();
  const flagshipPosts = FLAGSHIP_SLUGS
    .map((slug) => allPosts.find((post) => post.slug === slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));
  const fallbackPosts = allPosts.filter((post) => !FLAGSHIP_SLUGS.includes(post.slug));
  const selectedPosts = [...flagshipPosts, ...fallbackPosts].slice(0, 3);

  const initialPosts = selectedPosts.map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    imageUrl: post.imageUrl,
    tags: post.tags,
    locales: post.locales
      ? Object.fromEntries(
          Object.entries(post.locales).map(([k, v]) => [
            k,
            { title: v.title, excerpt: v.excerpt, tags: v.tags },
          ])
        )
      : undefined,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />
      {/*
       * SSR-only H1 removed to fix double-H1 SEO violation.
       * The primary visible H1 is rendered by HomeClient.
       */}
      <HomeClient initialPosts={initialPosts} />
    </>
  );
}
