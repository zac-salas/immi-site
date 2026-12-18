import type { Metadata } from 'next'

export const SITE_URL = 'https://immi.community'

export const DEFINITION =
  'immi is a free, privacy-first social app for iOS and Android that lets you send postcard-style updates to close friends and family, with no public feed, no algorithm, and no scrolling.'

export const OG_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'immi — Connection over Consumption',
} as const

type MarketingMetadataArgs = {
  title: string
  description: string
  path: string
  /** Use the title as-is, without the "%s · immi" template. */
  absoluteTitle?: boolean
}

export function marketingMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: MarketingMetadataArgs): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · immi`

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: 'immi',
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  }
}
