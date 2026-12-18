import type { Metadata } from 'next'
import PrivacyPolicy from '@/components/legal/PrivacyPolicy'
import { marketingMetadata } from '@/lib/seo'

export const metadata: Metadata = marketingMetadata({
  title: 'Privacy Policy',
  description: 'Privacy Policy for immi, effective 11/01/25. Questions: admin@immi.community.',
  path: '/legal/privacy-policy',
})

export default function PrivacyPolicyPage() {
  return (
    <PrivacyPolicy />
  )
}
