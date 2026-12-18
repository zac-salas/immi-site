import type { MetadataRoute } from 'next'

const AI_CRAWLERS = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'Google-Extended',
  'Applebot-Extended',
  'anthropic-ai',
  'ClaudeBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Perplexity-User',
  'Amazonbot',
  'Bytespider',
  'CCBot',
  'cohere-ai',
  'Meta-ExternalAgent',
  'FacebookBot',
  'Diffbot',
  'YouBot',
  'MistralAI-User',
]

const publicRules = {
  allow: '/',
  disallow: '/cards/',
}

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', ...publicRules },
      { userAgent: AI_CRAWLERS, ...publicRules },
    ],
    sitemap: 'https://immi.community/sitemap.xml',
    host: 'https://immi.community',
  }
}
