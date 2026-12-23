import type { Metadata } from 'next'
import HomeClient from './HomeClient'

export const metadata: Metadata = {
  title: { absolute: 'BrightLink Consulting | Government Training, Expert Ecosystems & AEO Services' },
  description:
    'BrightLink Consulting: government training programs, subject matter expert ecosystems, and AEO services that help established businesses get recommended by AI search. SAM.gov registered. CA SBE certified.',
  openGraph: {
    images: [{ url: '/og-image-v2.png', width: 1200, height: 630, alt: 'BrightLink Consulting' }],
    title: 'BrightLink Consulting | Government Training, Expert Ecosystems & AEO Services',
    description:
      'Government training, subject matter expert ecosystems, and AEO services for established businesses. Design. Build. Hand Off.',
    url: 'https://brightlinkconsulting.com',
  },
  alternates: {
    canonical: 'https://brightlinkconsulting.com',
  },
}

export default function HomePage() {
  return <HomeClient />
}
