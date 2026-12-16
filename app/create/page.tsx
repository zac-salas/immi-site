import type { Metadata } from 'next'
import PostcardBuilder from '@/components/PostcardBuilder'
import { marketingMetadata } from '@/lib/seo'

export const metadata: Metadata = marketingMetadata({
  title: 'Create',
  description:
    'Create a postcard-style update for close friends and family on immi. No feed. No scroll. Just friends.',
  path: '/create',
})

export default function CreatePage() {
  return <PostcardBuilder />
}
