import { MetadataRoute } from 'next'

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/api/', '/_next/', '/admin/', '/_vercel/'],
            },
            {
                userAgent: [
                    'GPTBot',
                    'ChatGPT-User',
                    'PerplexityBot',
                    'ClaudeBot',
                    'Google-Extended',
                    'Applebot-Extended',
                    'cohere-ai',
                ],
                allow: '/',
                disallow: ['/api/', '/_next/', '/admin/', '/_vercel/'],
            },
            {
                userAgent: [
                    'Bytespider',
                    'PetalBot',
                    'AhrefsBot',
                    'SemrushBot',
                    'CCBot',
                    'DataForSeoBot',
                    'MJ12bot',
                    'Meta-ExternalAgent',
                    'Amazonbot',
                    'Diffbot',
                    'FacebookBot',
                ],
                disallow: '/',
            },
        ],
        sitemap: 'https://nearshorenavigator.com/sitemap.xml',
    }
}
