import { T } from '@start9labs/start-sdk'
import { sdk } from './sdk'

export const uiPort = 3030

export const mempoolBridge = (effects: T.Effects) =>
  sdk.host.getBridgeAddress(effects, {
    packageId: 'mempool',
    hostId: 'main',
    internalPort: 8080,
  })

// The host Tor SOCKS proxy for external requests (mempool.space fallback,
// bitcoin-quotes.com). Falls back to the server IP + 9050 when the tor
// package is absent: the server's own Tor daemon serves SOCKS there.
export const torSocksBridge = (effects: T.Effects) =>
  sdk.host.getBridgeAddress(effects, {
    hostId: 'socks',
    packageId: 'tor',
    internalPort: 9050,
    fallbackPort: 9050,
  })
