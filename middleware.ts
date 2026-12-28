import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { LOCALES, DEPRECATED_LOCALES, INDEXABLE_LOCALES } from '@/app/constants/seo-config';

// Phase 1 multilingual: en, es, de, ja are fully indexable.
// fr, zh, ko, it, pt, ru return 410 Gone.
// de and ja have real localized content and proper hreflang — Google will
// serve them to German/Japanese searchers without canonical conflicts.
const locales = LOCALES as readonly string[];
const indexableLocales = INDEXABLE_LOCALES as readonly string[];

// Check if Clerk is configured
const isClerkConfigured = !!(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && 
  process.env.CLERK_SECRET_KEY
);

// Cache Clerk handler at module scope so it is only imported and constructed once per instance
let cachedClerkHandler: ((req: NextRequest, event: any) => Promise<Response>) | null = null;

async function getClerkHandler() {
  if (cachedClerkHandler) return cachedClerkHandler;
  const { clerkMiddleware, createRouteMatcher } = await import('@clerk/nextjs/server');
  const isAdminPublicRoute = createRouteMatcher(['/admin/sign-in(.*)']);
  cachedClerkHandler = clerkMiddleware(async (auth, req) => {
    if (isAdminPublicRoute(req)) {
      return NextResponse.next();
    }
    await auth.protect();
    return NextResponse.next();
  }) as (req: NextRequest, event: any) => Promise<Response>;
  return cachedClerkHandler;
}

// Helper to match locales from Accept-Language header.
// Only returns supported (indexable) locales: en, es, de, ja. Unsupported browser
// languages fall through to the default /en (see redirect block below).
function getPreferredLocale(request: NextRequest): string | undefined {
  // 1. Check for cookie first (User Preference)
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
  if (cookieLocale && indexableLocales.includes(cookieLocale)) {
    return cookieLocale;
  }

  // 2. Check Accept-Language header
  const acceptLanguage = request.headers.get('accept-language');
  if (!acceptLanguage) return undefined;

  const preferredLocales = acceptLanguage.split(',').map(lang => {
    const [locale, q] = lang.split(';');
    return { locale: locale.trim(), q: q ? parseFloat(q.split('=')[1]) : 1.0 };
  }).sort((a, b) => b.q - a.q);

  for (const { locale } of preferredLocales) {
    if (indexableLocales.includes(locale)) return locale;
    const baseLocale = locale.split('-')[0];
    if (indexableLocales.includes(baseLocale)) return baseLocale;
  }

  return undefined;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = request.headers.get('host') || '';
  const isPreviewHost =
    host.endsWith('.vercel.app') ||
    (process.env.VERCEL_ENV !== undefined && process.env.VERCEL_ENV !== 'production');

  const withPreviewHeaders = (res: NextResponse) => {
    if (isPreviewHost) {
      res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    }
    return res;
  };

  // ─── Admin Routes (including localized /[lang]/admin/*) ─
  const isAdminPath =
    pathname.startsWith('/admin') ||
    pathname.startsWith('/api/admin') ||
    /^\/(en|es|de|ja)\/admin(\/|$)/.test(pathname);
  if (isAdminPath) {
    // If Clerk is configured, use Clerk auth
    if (isClerkConfigured) {
      try {
        const clerkHandler = await getClerkHandler();
        const res = await clerkHandler(request, {} as any);
        res.headers.set('X-Robots-Tag', 'noindex, nofollow');
        return res;
      } catch (e) {
        // Clerk failed — fail-closed: block admin access rather than allowing through.
        // Admin API routes have their own auth() checks, but admin UI pages do not.
        console.error('[middleware] Clerk auth error on admin route:', e);
        return NextResponse.json({ error: 'Authentication service unavailable' }, { status: 503 });
      }
    }
    
    // No Clerk keys — allow admin pages to show "Setup Required" UI but block indexing
    const adminRes = NextResponse.next();
    adminRes.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return adminRes;
  }

  // ─── Public Routes: Locale Routing ───────────────────────
  // Skip assets, API routes, and internal paths
  if (
    pathname.includes('.') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next')
  ) {
    return NextResponse.next();
  }

  // ─── Deprecated Locales - Return 410 Gone ──────────────
  // We return a 410 Gone status code for deprecated/unreleased locales to signal
  // to Googlebot that these pages are permanently removed and should be de-indexed.
  const hasDeprecatedLocale = DEPRECATED_LOCALES.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (hasDeprecatedLocale) {
    return new NextResponse(
      `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>410 Gone</title>
  <meta name="robots" content="noindex, nofollow">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; text-align: center; padding: 10% 5%; background: #ffffff; color: #1f2937; }
    h1 { font-size: 2.5rem; font-weight: 700; margin-bottom: 16px; color: #111827; }
    p { font-size: 1.125rem; line-height: 1.75; color: #4b5563; margin-bottom: 24px; }
    a { color: #0284c7; text-decoration: none; font-weight: 600; border-bottom: 2px solid transparent; transition: border-color 0.2s; }
    a:hover { border-color: #0284c7; }
  </style>
</head>
<body>
  <h1>410 Gone</h1>
  <p>This localized version of the page is no longer available.</p>
  <p>Please visit our <a href="/en">English Homepage</a> or browse our <a href="/en/insights">Insights & Articles</a>.</p>
</body>
</html>`,
      {
        status: 410,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'public, max-age=86400, s-maxage=604800, immutable',
        },
      }
    );
  }
  // Check if the pathname is missing a locale
  const pathnameIsMissingLocale = locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  );

  // Redirect if there is no locale
  if (pathnameIsMissingLocale) {
    // Detect preferred locale
    const locale = getPreferredLocale(request) || 'en';
    
    // Fix: Remove trailing slash from the redirected path to avoid multi-hop redirects
    // e.g., "/" -> "/en" instead of "/" -> "/en/" -> "/en"
    const targetPath = pathname === '/' ? '' : pathname.replace(/\/$/, '');
    const redirectUrl = new URL(
      `/${locale}${targetPath}${request.nextUrl.search}`,
      request.url
    );
    
    return withPreviewHeaders(NextResponse.redirect(redirectUrl, 301));
  }

  return withPreviewHeaders(NextResponse.next());
}

export const config = {
  matcher: [
    '/',
    '/admin/:path*',
    '/((?!api|_next/static|_next/image|favicon\\.ico|en(?:/|$)|es(?:/|$)|de(?:/|$)|ja(?:/|$)|zh(?:/|$)|ko(?:/|$)|.*\\..*).*)',
  ],
};
