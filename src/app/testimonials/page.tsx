import type { Metadata } from 'next'
import TestimonialsClient from './TestimonialsClient'
import { testimonials } from '@/data/testimonials'

export const metadata: Metadata = {
  title: 'Client Reviews',
  description:
    'Read what clients say about working with Mike Walker and BrightLink Consulting — from business coaches and CEOs to founders building scalable digital platforms.',
  openGraph: {
    images: [{ url: '/og-image-v2.png', width: 1200, height: 630, alt: 'BrightLink Consulting' }],
    title: 'Client Reviews | BrightLink Consulting',
    description:
      'What clients say about Mike Walker and BrightLink Consulting. Real testimonials from coaches, founders, and executives who have transformed their businesses.',
    url: 'https://brightlinkconsulting.com/testimonials',
  },
  alternates: {
    canonical: 'https://brightlinkconsulting.com/testimonials',
  },
}

const reviewSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'BrightLink Consulting Client Reviews',
  itemListElement: testimonials.map((t) => ({
    '@type': 'Review',
    author: { '@type': 'Person', name: t.name, jobTitle: t.role },
    reviewBody: t.quote,
    itemReviewed: { '@id': 'https://brightlinkconsulting.com/#organization' },
  })),
}

export default function TestimonialsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />
      <TestimonialsClient />
    </>
  )
}
