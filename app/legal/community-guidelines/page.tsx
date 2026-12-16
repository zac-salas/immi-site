import type { Metadata } from 'next'
import CommunityGuidelines from '@/components/legal/CommunityGuidelines'
import { marketingMetadata } from '@/lib/seo'

export const metadata: Metadata = marketingMetadata({
  title: 'Community Guidelines',
  description: 'Community Guidelines for immi. Questions: admin@immi.community.',
  path: '/legal/community-guidelines',
})

export default function CommunityGuidelinesPage() {
  return (
    <CommunityGuidelines />
  )
}
