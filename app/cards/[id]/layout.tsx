import type { Metadata } from 'next'

const title = 'Someone sent you a postcard on immi'
const description = 'Someone sent you a postcard on immi.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  openGraph: {
    title,
    description,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'immi' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og.png'],
  },
}

export default function CardSegmentLayout({ children }: { children: React.ReactNode }) {
  return children
}
