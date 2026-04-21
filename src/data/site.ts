export const SITE = {
  url: 'https://predictflow.org',
  appUrl: 'https://app.predictflow.org',
  docsUrl: 'https://app.predictflow.org',
  name: 'PredictFlow',
  tagline: 'Conditional trading terminal for Solana prediction markets',
  description:
    'PredictFlow is the first conditional trading terminal for Solana prediction markets. Place limit orders, stop-loss, take-profit, and DCA strategies on Kalshi-style event markets — all routed through DFlow and signed by your own wallet.',
  locale: 'en_US',
  twitter: '@predictflow',
  supportEmail: 'support@predictflow.org',
  repoUrl: 'https://github.com/mihailShumilov/predictflow.org',
  appRepoUrl: 'https://github.com/mihailShumilov/eitherway-predictflow',
  keywords: [
    'prediction markets',
    'Solana prediction markets',
    'Kalshi trading terminal',
    'conditional orders prediction markets',
    'DFlow trading terminal',
    'limit order prediction market',
    'stop loss prediction market',
    'take profit prediction market',
    'DCA prediction market',
    'Solana DeFi trading',
    'non-custodial prediction markets',
    'prediction market API',
  ],
} as const

export type SiteNavItem = { href: string; label: string; description?: string }

export const NAV_LINKS: SiteNavItem[] = [
  { href: '/features', label: 'Features', description: 'Every order type, in depth' },
  { href: '/how-it-works', label: 'How it works', description: 'From quote to on-chain settlement' },
  { href: '/security', label: 'Security', description: 'Transaction-signing safety model' },
  { href: '/faq', label: 'FAQ', description: 'Common questions, short answers' },
]

export const FOOTER_LINKS = {
  product: [
    { href: '/features', label: 'Features' },
    { href: '/how-it-works', label: 'How it works' },
    { href: '/security', label: 'Security' },
    { href: '/faq', label: 'FAQ' },
  ],
  legal: [
    { href: '/terms', label: 'Terms of Service' },
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/risk', label: 'Risk Disclosure' },
  ],
  resources: [
    { href: SITE.appUrl, label: 'Launch app', external: true },
    { href: 'https://docs.dflow.net', label: 'DFlow docs', external: true },
    { href: 'https://solana.com', label: 'Solana', external: true },
  ],
} as const
