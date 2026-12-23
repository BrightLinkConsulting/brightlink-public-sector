import type { Metadata } from 'next'
import AeoClient from './AeoClient'

export const metadata: Metadata = {
  title: 'AEO Services — AI Search Visibility',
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
  provider: { '@id': 'https://brightlinkconsulting.com/#organization' },
  description:
    'AI visibility research, competitive prompt testing, website and content optimization, citation alignment, authority signal development and monthly visibility reporting for established businesses.',
  url: 'https://brightlinkconsulting.com/aeo-services',
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is AEO?', acceptedAnswer: { '@type': 'Answer', text: 'AEO is Answer Engine Optimization. It helps your business be discovered, understood, and recommended when buyers ask AI platforms like ChatGPT, Claude, and Gemini who to hire.' } },
    { '@type': 'Question', name: 'Who is AEO for?', acceptedAnswer: { '@type': 'Answer', text: 'Established businesses, professional service firms, high-value local businesses, and subject matter experts whose buyers research and compare options before they call.' } },
    { '@type': 'Question', name: 'What does the AI visibility snapshot show?', acceptedAnswer: { '@type': 'Answer', text: 'How AI responds to representative questions your prospective customers might ask, and which companies it recommends instead of you.' } },
  ],
}

export default function AeoServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <AeoClient />
    </>
  )
}
