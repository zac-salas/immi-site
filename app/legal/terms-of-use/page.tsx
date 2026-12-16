import type { Metadata } from 'next'
import TermsOfUse from '@/components/legal/TermsOfUse'
import { marketingMetadata } from '@/lib/seo'

export const metadata: Metadata = marketingMetadata({
  title: 'Terms of Use',
  description: 'Terms of Use for immi, effective 11/01/25. Questions: admin@immi.community.',
  path: '/legal/terms-of-use',
})

export default function TermsOfUsePage() {
  return (
    <TermsOfUse />
  )
}
