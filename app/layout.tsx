import 'css/tailwind.css'
import 'css/footer.css'
import 'pliny/search/algolia.css'
import 'remark-github-blockquote-alert/alert.css'

import { Archivo, Questrial } from 'next/font/google'
import { Analytics, AnalyticsConfig } from 'pliny/analytics'
import { SearchProvider, SearchConfig } from 'pliny/search'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics as VercelAnalytics } from '@vercel/analytics/next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import siteMetadata from '@/data/siteMetadata'
import { ThemeProviders } from './theme-providers'
import { Metadata } from 'next'
import Script from 'next/script'
import { ClerkProvider } from '@clerk/nextjs'
import { PostHogProvider } from '@/components/PostHogProvider'
import { GoogleAnalyticsProvider } from '@/components/GoogleAnalytics'

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-3BNNFQ6N5R'

const archivo = Archivo({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-archivo',
})

const questrial = Questrial({
  subsets: ['latin'],
  display: 'swap',
  weight: '400',
  variable: '--font-questrial',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  icons: {
    icon: [
      { url: '/static/favicons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/static/favicons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/static/favicons/apple-touch-icon.png',
    shortcut: '/static/favicons/favicon.ico',
  },
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: './',
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: 'en_US',
    type: 'website',
  },
  alternates: {
    canonical: './',
    types: {
      'application/rss+xml': `${siteMetadata.siteUrl}/feed.xml`,
      'text/markdown': `${siteMetadata.siteUrl}/llms.txt`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  twitter: {
    title: siteMetadata.title,
    card: 'summary_large_image',
    images: [siteMetadata.socialBanner],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const basePath = process.env.BASE_PATH || ''

  return (
    <html
      lang={siteMetadata.language}
      className={`${archivo.variable} ${questrial.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      {/* Console filter - runs immediately to intercept unwanted messages */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              if (typeof window === 'undefined') return;
              
              // Store original console methods
              const originalConsole = {
                warn: console.warn.bind(console),
                error: console.error.bind(console),
                info: console.info.bind(console)
              };
              
              // Patterns to filter out unwanted messages
              const filterPatterns = [
                /\\[DEPRECATED\\].*zustand/i,
                /Default export is deprecated.*zustand/i,
                /preloaded using link preload but not used/i,
                /Copilot in Edge/i,
                /Explain Console errors/i,
                /Don't show again/i
              ];
              
              // Filter function to check if message should be suppressed
              function shouldSuppress(...args) {
                const message = args.map(arg => 
                  typeof arg === 'string' ? arg : (typeof arg === 'object' ? JSON.stringify(arg) : String(arg))
                ).join(' ');
                
                return filterPatterns.some(pattern => pattern.test(message));
              }
              
              // Override console methods to filter unwanted messages
              console.warn = function(...args) {
                if (!shouldSuppress(...args)) {
                  originalConsole.warn.apply(console, args);
                }
              };
              
              console.error = function(...args) {
                if (!shouldSuppress(...args)) {
                  originalConsole.error.apply(console, args);
                }
              };
              
              console.info = function(...args) {
                if (!shouldSuppress(...args)) {
                  originalConsole.info.apply(console, args);
                }
              };
            })();
          `,
        }}
      />
      {/* Google tag (gtag.js) */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
      <Script id="branded-console" strategy="afterInteractive">
        {`
          (function() {
            // Source: homepage counter on yourshopguide.com, 25 December 2026 (about $1.55M and 6,259 orders). Fixed value; not fetched live.
            const CHAT_ASSISTED_SALES = '$1.5M+ in chat-assisted sales across 6,200+ orders';

            if (typeof window === 'undefined') return;
            if (window.__shopGuideConsoleShown) return;
            window.__shopGuideConsoleShown = true;

            // Brand teal. Body copy uses no color so it follows the console theme.
            const brandTeal = '#2E9AB3';
            const styles = {
              header: 'font-size: 20px; font-weight: 700; color: ' + brandTeal + '; padding: 4px 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;',
              text: 'font-size: 13px; line-height: 1.6; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;',
              figure: 'font-size: 13px; font-weight: 600; line-height: 1.6; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;'
            };

            console.log('%cShopGuide', styles.header);
            console.log('%cIf you opened the console out of curiosity, here is the short version.', styles.text);
            console.log('');
            console.log("%cShopGuide is a chat guide embedded in a Shopify storefront as a theme app extension. It answers shopper questions from the store's live catalog, in the shopper's language, and helps them find the product that fits.", styles.text);
            console.log('');
            console.log("%cAbout 1 in 4 conversations surfaces a question the store's own content couldn't answer. ShopGuide ranks those questions for the merchant.", styles.text);
            console.log('');
            console.log('%c' + CHAT_ASSISTED_SALES, styles.figure);
            console.log('%cThat figure comes from the counter on yourshopguide.com.', styles.text);
            console.log('');
            console.log('%chttps://apps.shopify.com/shopguide', styles.text);
            console.log('%chttps://yourshopguide.com', styles.text);
          })();
        `}
      </Script>
      <link rel="shortcut icon" href={`${basePath}/static/favicons/favicon.ico`} />
      <link rel="icon" type="image/png" href={`${basePath}/static/favicons/favicon-32x32.png`} />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={`${basePath}/static/favicons/favicon-32x32.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href={`${basePath}/static/favicons/favicon-16x16.png`}
      />
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href={`${basePath}/static/favicons/apple-touch-icon.png`}
      />
      <link rel="manifest" href={`${basePath}/static/favicons/site.webmanifest`} />
      <link
        rel="mask-icon"
        href={`${basePath}/static/favicons/safari-pinned-tab.svg`}
        color="#5bbad5"
      />
      <meta name="msapplication-TileColor" content="#000000" />
      <meta name="theme-color" media="(prefers-color-scheme: light)" content="#fff" />
      <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#000" />
      <link rel="alternate" type="application/rss+xml" href={`${basePath}/feed.xml`} />
      <link rel="describedby" href={`${basePath}/llms.txt`} />
      <body
        className="bg-[var(--sg-bg)] pl-[calc(100vw-100%)] text-[var(--sg-fg)] antialiased"
        suppressHydrationWarning
      >
        <ClerkProvider afterSignOutUrl="/">
          <PostHogProvider>
            <GoogleAnalyticsProvider>
              <ThemeProviders>
                <Analytics analyticsConfig={siteMetadata.analytics as AnalyticsConfig} />
                <SpeedInsights />
                <VercelAnalytics />
                <div className="sg-page">
                  <div className="sg-frame">
                    <SearchProvider searchConfig={siteMetadata.search as SearchConfig}>
                      <Header />
                      <main className="mb-auto">{children}</main>
                    </SearchProvider>
                  </div>
                  <Footer />
                </div>
              </ThemeProviders>
            </GoogleAnalyticsProvider>
          </PostHogProvider>
        </ClerkProvider>
      </body>
    </html>
  )
}
