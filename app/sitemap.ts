import { MetadataRoute } from 'next'
import { LOCATIONS } from '@/app/constants/seo-data'
import { BASE_URL } from '@/app/constants/seo-config'
import { getAllPosts } from '@/app/constants/blog-data'

/**
 * SITEMAP GENERATOR — Crawl-Budget & High-Intent Focus
 *
 * Strictly submits English (en) and Spanish (es) URLs, which generate
 * 93.5% of all organic clicks in GSC. Excludes de/ja bloat and the
 * programmatic city × industry matrix (320 zero-click URLs) so crawl
 * budget and PageRank concentrate on core money pages, calculators,
 * editorial insights, and primary city/service hubs.
 */

export const dynamic = 'force-static';

const SITEMAP_LOCALES = ['en', 'es'] as const;

const CORE_MONEY_ROUTES = new Set([
    '/tools/cost-calculator',
    '/tools/mexico-40-hour-workweek-calculator',
    '/tools/civa-audit-risk-calculator',
    '/assessment',
    '/services/shelter-services',
    '/services/customs-brokerage',
]);

const FLAGSHIP_BLOG_SLUGS = new Set([
    'top-10-shelter-companies-in-mexico-2026-matrix',
]);

export default function sitemap(): MetadataRoute.Sitemap {
    const routes: MetadataRoute.Sitemap = [];
    const lastModified = new Date('2026-12-28T00:00:00Z');

    const getAlternates = (path: string) => ({
        languages: Object.fromEntries([
            ...SITEMAP_LOCALES.map(l => [l, `${BASE_URL}/${l}${path}`]),
            ['x-default', `${BASE_URL}/en${path}`]
        ])
    });

    /**
     * 1. STATIC CORE PAGES
     */
    const staticPaths = [
        '',
        '/locations',
        '/locations/tijuana/master-guide',
        '/market-pulse',
        '/services',
        '/about',
        '/about/denisse-martinez',
        '/contact',
        '/assessment',
        '/insights',
        '/privacy',
        '/terms',
        '/tools/industrial-park-map',
        '/tools/cost-calculator',
        '/tools/usmca-rvc-calculator',
        '/tools/civa-audit-risk-calculator',
        '/tools/cfe-power-feasibility-calculator',
        '/tools/mexico-40-hour-workweek-calculator',
        '/resources',
        '/resources/tijuana-industrial-park-map',
        '/resources/questionnaire',
        '/resources/brochure',
        '/services/shelter-services',
        '/services/customs-brokerage',
        '/services/industrial-real-estate-baja',
        '/services/contract-manufacturing-tijuana',
        '/services/distribution-centers-tijuana',
        '/services/call-center-tijuana',
        '/services/nearshore-marketing',
        '/services/asian-capital-expansion',
        '/services/distribution-centers-tijuana/section-321-guide',
    ];

    /**
     * 1b. EDITORIAL BLOG POSTS (en + es only)
     */
    const posts = getAllPosts();
    const blogEntries = posts.map(post => {
        const parsedDate = post.date ? new Date(post.date) : null;
        const postLastModified = parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate : lastModified;
        return {
            slug: post.slug,
            path: `/insights/${post.slug}`,
            lastModified: postLastModified,
        };
    });

    /**
     * 2. PRIMARY CITY & SERVICE HUB PAGES
     * Note: Programmatic city × industry matrix routes are intentionally
     * excluded from the sitemap to preserve crawl budget for high-intent pages.
     */
    const cityPaths: { path: string, priority: number, freq: 'daily' | 'weekly' | 'monthly' }[] = [];
    LOCATIONS.forEach(city => {
        // Only submit cities that have substantial unique content to prevent thin content indexing errors
        const hasSubstantialContent = city.howItWorksSection || (city.serviceHowItWorks && Object.keys(city.serviceHowItWorks).length > 0);
        
        if (hasSubstantialContent) {
            cityPaths.push({ 
                path: `/locations/${city.slug}`, 
                priority: 0.9, 
                freq: 'weekly' 
            });
        }

        const cityServices = city.serviceHowItWorks ? Object.keys(city.serviceHowItWorks) : [];
        cityServices.forEach(serviceSlug => {
            const serviceConfig = city.serviceHowItWorks?.[serviceSlug];
            // Exclude if it lacks substantial content or has a canonicalOverride redirect
            if (!serviceConfig || serviceConfig.canonicalOverride) {
                return;
            }
            const isPremium = ['tijuana', 'mexicali', 'hermosillo', 'monterrey'].includes(city.slug);
            cityPaths.push({
                path: `/locations/${city.slug}/${serviceSlug}`,
                priority: isPremium ? 0.95 : 0.8,
                freq: isPremium ? 'weekly' : 'monthly'
            });
        });
    });

    /**
     * 3. GENERATOR — strictly en + es as primary <loc> entries
     * Hreflang alternates cover en + es + x-default only.
     */
    SITEMAP_LOCALES.forEach(lang => {
        // Build Static & Core Money Routes
        staticPaths.forEach(path => {
            let priority = 0.7;
            if (path === '') {
                priority = 1.0;
            } else if (CORE_MONEY_ROUTES.has(path)) {
                priority = lang === 'en' ? 0.95 : 0.9;
            } else if (path.startsWith('/services/')) {
                priority = 0.9;
            } else if (path === '/insights') {
                priority = 0.85;
            }

            routes.push({
                url: `${BASE_URL}/${lang}${path}`,
                lastModified,
                changeFrequency: path === '' ? 'daily' : 'weekly',
                priority,
                alternates: getAlternates(path)
            });
        });
        
        // Build Primary City & Service Hubs
        cityPaths.forEach(item => {
            routes.push({
                url: `${BASE_URL}/${lang}${item.path}`,
                lastModified,
                changeFrequency: item.freq,
                priority: item.priority,
                alternates: getAlternates(item.path)
            });
        });

        // Build Editorial Blog Posts (insights)
        blogEntries.forEach(({ slug, path, lastModified: postLastModified }) => {
            const priority = FLAGSHIP_BLOG_SLUGS.has(slug) ? 0.9 : 0.85;
            routes.push({
                url: `${BASE_URL}/${lang}${path}`,
                lastModified: postLastModified,
                changeFrequency: 'weekly',
                priority,
                alternates: getAlternates(path)
            });
        });
    });

    return routes;
}
