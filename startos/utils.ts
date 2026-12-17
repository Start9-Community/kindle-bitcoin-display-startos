import { T } from '@start9labs/start-sdk'
import { sdk } from './sdk'

export const uiPort = 3030

export async function mempoolBaseUrl(effects: T.Effects) {
  const address = await sdk.host
    .getBridgeAddress(effects, {
      packageId: 'mempool',
      hostId: 'main',
      internalPort: 8080,
      ssl: false,
    })
    .const()
  if (address === null) return null

  // Upstream does not classify startos.internal as local.
  const url = new URL(`http://${address}`)
  url.hostname = await sdk.getOsIp(effects)
  return url.origin
}

// The Tor service's SOCKS binding, used for public requests (quotes).
// Resolved without a fallback: port 9050 is not reserved for Tor on StartOS,
// so a missing binding means no proxy — DISPLAY_FORCE_TOR then keeps
// public requests off the box while local Mempool updates continue.
export const torSocksBridge = (effects: T.Effects) =>
  sdk.host.getBridgeAddress(effects, {
    hostId: 'socks',
    packageId: 'tor',
    internalPort: 9050,
  })
