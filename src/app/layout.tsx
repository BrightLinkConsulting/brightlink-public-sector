import type { Metadata } from 'next'
import { Space_Grotesk, Manrope } from 'next/font/google'
import { Analytics } from '@vercel/analytics/react'
import Script from 'next/script'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://brightlinkconsulting.com'),
  title: {
    default: 'BrightLink Consulting | Government Training, Expert Ecosystems & AEO Services',
    template: '%s | BrightLink Consulting',
  },
  description:
    'BrightLink Consulting operates three divisions: government training, subject matter expert ecosystems, and AEO services that help established businesses get found and recommended by AI search. SAM.gov registered. CA SBE certified.',
  keywords: [
    'online training for government agencies',
    'subject matter expert online course development',
    'government LMS vendor',
    'SAM registered training vendor',
    'BrightLink Consulting',
    'Mike Walker consultant',
    'online learning consulting',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://brightlinkconsulting.com',
    siteName: 'BrightLink Consulting',
    title: 'BrightLink Consulting | Government Training, Expert Ecosystems & AEO Services',
    description:
      'Three divisions, one company: government training, subject matter expert ecosystems, and AEO services for AI search visibility. SAM.gov registered. CA SBE certified.',
    images: [
      {
        url: '/og-image-v2.png',
        width: 1200,
        height: 630,
        alt: 'BrightLink Consulting',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BrightLink Consulting',
    description:
      'Government training, expert ecosystems, and AEO services. SAM.gov registered. CA SBE certified.',
    images: ['/og-image-v2.png'],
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
}

const entitySchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://brightlinkconsulting.com/#organization',
      name: 'BrightLink Consulting',
      url: 'https://brightlinkconsulting.com',
      logo: 'https://brightlinkconsulting.com/images/brightlink-logo-full.png',
      foundingDate: '2015',
      founder: { '@id': 'https://brightlinkconsulting.com/#mike-walker' },
      description:
        'BrightLink Consulting operates three divisions: public sector training, subject matter expert ecosystems, and AEO services for established businesses. SAM.gov registered, CAGE 1A8D6, UEI HPP7BBEYCQG5, CA SBE certified #2051043.',
      sameAs: ['https://aeo.brightlinkconsulting.com'],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://brightlinkconsulting.com/#website',
      url: 'https://brightlinkconsulting.com',
      name: 'BrightLink Consulting',
      publisher: { '@id': 'https://brightlinkconsulting.com/#organization' },
    },
    {
      '@type': 'Person',
      '@id': 'https://brightlinkconsulting.com/#mike-walker',
      name: 'Mike Walker',
      jobTitle: 'Founder & Principal',
      worksFor: { '@id': 'https://brightlinkconsulting.com/#organization' },
      sameAs: ['https://mikegwalker.com'],
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID

  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${manrope.variable}`}>
      <head>
        {clarityId && (
          <Script
            id="clarity"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "${clarityId}");
              `,
            }}
          />
        )}
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entitySchema) }}
        />
        <a href="#main-content" className="skip-nav">
          Skip to main content
        </a>
        <div id="main-content">{children}</div>
        <Analytics />
      </body>
    </html>
  )
}
