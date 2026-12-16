import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import PageAbout from '@/components/PostCard/PageAbout'
import { marketingMetadata } from '@/lib/seo'

export const metadata: Metadata = marketingMetadata({
  title: 'About',
  description:
    'About immi, a free, privacy-first social app for close friends and family. Connection over Consumption. No feed. No scroll. Just friends.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <JsonLd />
      <PageAbout />
    </>
  )
}
