import type { Metadata } from 'next'
import TestimonialsClient from './TestimonialsClient'
import { testimonials } from '@/data/testimonials'

export const metadata: Metadata = {
  title: 'Client Reviews | BrightLink Consulting',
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
  itemListElement: testimonials.map((t, i) => ({
    '@type': 'Review',
    position: i + 1,
    author: { '@type': 'Person', name: t.name, jobTitle: t.role },
    reviewBody: t.quote,
    reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
    itemReviewed: { '@type': 'Organization', name: 'BrightLink Consulting' },
  })),
}

const aggregateRatingSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'BrightLink Consulting',
  url: 'https://brightlinkconsulting.com',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: String(testimonials.length),
    bestRating: '5',
    worstRating: '1',
  },
}

export default function TestimonialsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateRatingSchema) }}
      />
      <TestimonialsClient />
    </>
  )
}
