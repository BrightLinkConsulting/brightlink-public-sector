import type { Metadata } from 'next'
import AeoClient from './AeoClient'

export const metadata: Metadata = {
  title: 'AEO Services — AI Search Visibility | BrightLink Consulting',
  description:
    'Answer Engine Optimization (AEO) and SEO for established businesses. We help improve your chances of being discovered, understood and recommended by ChatGPT, Claude, Gemini and other AI platforms.',
  openGraph: {
    images: [{ url: '/og-image-v2.png', width: 1200, height: 630, alt: 'BrightLink Consulting' }],
    title: 'AEO Services — AI Search Visibility | BrightLink Consulting',
    description:
      'When buyers ask AI who to hire, are you on the list? Request your AI Visibility Snapshot from BrightLink Consulting.',
    url: 'https://brightlinkconsulting.com/aeo-services',
  },
  alternates: {
    canonical: 'https://brightlinkconsulting.com/aeo-services',
  },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Answer Engine Optimization (AEO) Services',
  serviceType: 'Answer Engine Optimization',
  provider: {
    '@type': 'Organization',
    name: 'BrightLink Consulting',
    url: 'https://brightlinkconsulting.com',
  },
  description:
    'AI visibility research, competitive prompt testing, website and content optimization, citation alignment, authority signal development and monthly visibility reporting for established businesses.',
  url: 'https://brightlinkconsulting.com/aeo-services',
}

export default function AeoServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <AeoClient />
    </>
  )
}
