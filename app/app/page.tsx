import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import PageApp from '@/components/PostCard/PageApp'
import { marketingMetadata } from '@/lib/seo'

export const metadata: Metadata = marketingMetadata({
  title: 'App',
  description:
    'Download immi free for iOS and Android. Stay in the Loop, Not on the Screen. No public feed, no algorithm, and no scrolling.',
  path: '/app',
})

export default function AppPage() {
  return (
    <>
      <JsonLd />
      <PageApp />
    </>
  )
}
