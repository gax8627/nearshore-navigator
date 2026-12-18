import { getAlternateLanguages } from '@/app/constants/seo-config';
import { InsightsClient } from "./InsightsClient";
import { getDictionary } from "@/app/i18n/get-dictionary";
import { Metadata } from "next";
import { getAllPosts } from "@/app/constants/blog-data";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang as any);
  return {
    title: `Baja California Market Insights & Nearshoring Analysis | Nearshore Navigator`,
    description: 'In-depth analysis of the Baja California industrial market: labor costs, real estate trends, tariff impacts, and nearshoring strategy for US manufacturers.',
    openGraph: {
      title: `Baja California Market Insights | Nearshore Navigator`,
      description: 'In-depth analysis of the Baja California industrial market: labor costs, real estate trends, tariff impacts, and nearshoring strategy for US manufacturers.',
      images: ['https://images.unsplash.com/photo-1590247813693-5541d1c609fd?auto=format&fit=crop&q=80&w=2000'],
    },
    alternates: {
      canonical: `https://nearshorenavigator.com/${lang}/insights`,
      languages: getAlternateLanguages('/insights')
    }
  };
}

export default function page() {
  const initialPosts = getAllPosts().map((post) => ({
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    imageUrl: post.imageUrl,
    tags: post.tags,
    date: post.date,
    readTime: Math.max(3, Math.ceil((post.content || '').replace(/<[^>]*>?/gm, '').split(/\s+/).length / 200)),
    locales: post.locales
      ? Object.fromEntries(
          Object.entries(post.locales).map(([k, v]) => [
            k,
            { title: v.title, excerpt: v.excerpt, tags: v.tags },
          ])
        )
      : undefined,
  }));

  return <InsightsClient initialPosts={initialPosts} />;
}
