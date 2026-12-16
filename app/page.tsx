import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import PageHome from '@/components/PostCard/PageHome'
import { DEFINITION, marketingMetadata } from '@/lib/seo'

export const metadata: Metadata = marketingMetadata({
  title: 'immi — Connection over Consumption',
  description: DEFINITION,
  path: '/',
  absoluteTitle: true,
})

export default function Home() {
  return (
    <>
      <JsonLd />
      <PageHome />
    </>
  )
}
