export type Feature = {
  slug: string
  title: string
  headline: string
  summary: string
  details: string[]
  icon: 'chart' | 'timer' | 'shield' | 'layers' | 'signal' | 'wallet' | 'sliders' | 'eye'
  highlight?: string
}

export const FEATURES: Feature[] = [
  {
    slug: 'market-orders',
    title: 'Instant market orders',
    headline: 'USDC → YES / NO in one signed transaction',
    summary:
      'Quote and route through DFlow, decode the payload against a strict program whitelist, simulate on a Solana RPC, and sign — all in under three seconds.',
    details: [
      'Every fill is idempotency-keyed to prevent duplicate signing on component remount.',
      'Submission lock survives React re-renders, so a double-tap cannot double-send.',
      'If simulation fails on the RPC, the signing prompt never opens.',
    ],
    icon: 'chart',
    highlight: 'Fails closed on any safety check',
  },
  {
    slug: 'limit-orders',
    title: 'Limit orders',
    headline: 'Fire when the market crosses your threshold',
    summary:
      'Set a price target on either side of YES or NO. A client-side monitor polls the live feed every 5 seconds and triggers your buy when the threshold is crossed.',
    details: [
      'Live price feed via DFlow WebSocket, with REST fallback and a circuit breaker.',
      'Each triggered fill runs through the same validate → decode → preflight → sign pipeline as a market order.',
      'Persisted to localStorage so a refresh doesn\'t lose pending orders.',
    ],
    icon: 'sliders',
  },
  {
    slug: 'stop-loss',
    title: 'Stop-loss',
    headline: 'Automated downside protection on open positions',
    summary:
      'Once you hold a YES or NO position on a market, the stop-loss tab unlocks. Set a floor price and PredictFlow closes out automatically if the market moves against you.',
    details: [
      'Tab only appears when a filled position exists — no stray sell buttons on untouched markets.',
      'Same signing pipeline and simulation gate as a manual trade.',
      'Persistent banner reminds you conditional orders run in the browser; close the tab and they pause.',
    ],
    icon: 'shield',
  },
  {
    slug: 'take-profit',
    title: 'Take-profit',
    headline: 'Lock in gains without watching the tape',
    summary:
      'Twin of stop-loss — set a ceiling and let the terminal exit when the market prints it. Ideal for binary outcomes that resolve sharply.',
    details: [
      'Trigger direction is inferred from position side (YES vs NO), so the math is always right.',
      'Combine with stop-loss for a symmetric bracket around any position.',
      'Every conditional order records its entry price, trigger price, and execution details.',
    ],
    icon: 'signal',
  },
  {
    slug: 'dca',
    title: 'DCA — recurring buys',
    headline: 'Dollar-cost-average into conviction plays',
    summary:
      'Split a budget across N purchases at a fixed frequency. Every tick runs through the same quote/decode/simulate/sign pipeline as a manual trade.',
    details: [
      'Execution history is persisted per strategy — price, amount, and fill timestamp.',
      'Pause, resume, or cancel mid-run without losing earlier fills.',
      'The DCA loop and conditional-order loop co-exist without stepping on each other (shared positions lock).',
    ],
    icon: 'timer',
  },
  {
    slug: 'wallet-integration',
    title: 'Non-custodial wallet',
    headline: 'Phantom, Solflare, Backpack — your keys, your signs',
    summary:
      'PredictFlow never sees your private key. Wallets are browser-injected (no wallet-adapter dependency), and every transaction is decoded and preflighted before the signing prompt appears.',
    details: [
      'Mobile deep-links for Phantom and Solflare via universal links when no extension is detected.',
      'Reconnect-on-reload using a pubkey mirror in localStorage, never the key material.',
      'Wallet pubkeys are SHA-256-hashed before they ever appear in an analytics event.',
    ],
    icon: 'wallet',
  },
  {
    slug: 'portfolio',
    title: 'Portfolio',
    headline: 'Wallet-scanned positions with mark-to-market P&L',
    summary:
      'Scans your wallet directly on Solana RPC, matches against filled positions in localStorage, and marks them to the latest DFlow price for live P&L.',
    details: [
      'Works against mainnet or a paid RPC provider — Helius, Triton, QuickNode.',
      'Settlement progress is visualized per position; resolved markets show final payouts.',
      'No indexing required — the entire portfolio is derived from on-chain state + local order history.',
    ],
    icon: 'layers',
  },
  {
    slug: 'security',
    title: 'Transaction safety',
    headline: 'Four defenses before any signing prompt',
    summary:
      'Payload size check → @solana/web3.js decode → program-whitelist assertion → RPC preflight. A compromised or malformed DFlow response never reaches your wallet.',
    details: [
      'Whitelist covers System, SPL Token, ATA, ComputeBudget, Memo, and the DFlow router program — nothing else can execute.',
      'Preflight simulates against your configured RPC and fails closed on RPC unavailability.',
      'Content-Security-Policy restricts connect-src to DFlow, Solana, and wallet icon origins only.',
    ],
    icon: 'eye',
    highlight: 'Fails closed on every boundary',
  },
]

export const FEATURE_BY_SLUG = Object.fromEntries(FEATURES.map((f) => [f.slug, f]))
