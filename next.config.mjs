/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        minimumCacheTTL: 2678400,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'images.unsplash.com',
            },
        ],
    },
    async redirects() {
        return [
            {
                source: '/:path*',
                has: [{ type: 'host', value: 'www.nearshorenavigator.com' }],
                destination: 'https://nearshorenavigator.com/:path*',
                permanent: true,
            },
            {
                source: '/zh',
                destination: '/en',
                permanent: false,
            },
            {
                source: '/zh/:path*',
                destination: '/en',
                permanent: false,
            },
            {
                source: '/ko',
                destination: '/en',
                permanent: false,
            },
            {
                source: '/ko/:path*',
                destination: '/en',
                permanent: false,
            },
            {
                source: '/discovery',
                destination: 'https://calendly.com/denisse-nearshorenavigator/30min',
                permanent: false,
            },
            {
                source: '/:lang/discovery',
                destination: 'https://calendly.com/denisse-nearshorenavigator/30min',
                permanent: false,
            },
            {
                source: '/:lang/locations/:city/soft-landing-services',
                destination: '/:lang/locations/:city/shelter-services',
                permanent: true,
            },
            {
                source: '/locations/:city/soft-landing-services',
                destination: '/en/locations/:city/shelter-services',
                permanent: true,
            },
            // Legacy / Misspelled URLs from GSC
            {
                source: '/contact-accuracy-questionnaire',
                destination: '/en/resources/questionnaire',
                permanent: true,
            },
            {
                source: '/location/entry-node/third-pary-logistics-services',
                destination: '/en/services/distribution-centers-tijuana',
                permanent: true,
            },
            {
                source: '/location/questionnaire/product-service-needs',
                destination: '/en/resources/questionnaire',
                permanent: true,
            },
            {
                source: '/location/marketing-assets',
                destination: '/en/resources',
                permanent: true,
            },
            {
                source: '/company/name',
                destination: '/en',
                permanent: true,
            },
            // Direct mapping for singular location to plural locations if needed
            {
                source: '/location/:slug',
                destination: '/en/locations/:slug',
                permanent: true,
            }
        ]
    },
    async headers() {
        return [
            {
                source: '/images/:path*',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=31536000, immutable',
                    },
                ],
            },
            {
                source: '/fonts/:path*',
                headers: [
                    {
                        key: 'Cache-Control',
                        value: 'public, max-age=31536000, immutable',
                    },
                ],
            },
        ];
    },
    // Prevent Next.js from aggressively bundling the massive CSV directories into serverless functions
    // NOTE: outputFileTracingExcludes was moved from experimental to top-level in Next.js 15
    outputFileTracingExcludes: {
        '*': [
            'scripts/**/*',
            'segmented_leads/**/*',
            '**/*.csv',
            '.git/**/*',
        ],
    },
};

export default nextConfig;
