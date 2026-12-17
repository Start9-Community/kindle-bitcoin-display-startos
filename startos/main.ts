import { i18n } from './i18n'
import { sdk } from './sdk'
import { storeJson } from './fileModels/store.json'
import { uiPort, mempoolBaseUrl, torSocksBridge } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting Kindle Bitcoin Display!'))

  const store = await storeJson.read().const(effects)

  const mempoolUrl = await mempoolBaseUrl(effects)

  // Public requests (quotes) go through the Tor service's SOCKS binding when
  // the toggle is on; DISPLAY_FORCE_TOR makes upstream skip them while Tor
  // is unavailable instead of ever leaving the box directly. With the
  // toggle off, upstream connects directly. Local Mempool stays direct
  // either way.
  const torOn = store?.tor ?? true
  const torAddr = torOn ? await torSocksBridge(effects).const() : null

  const sharedEnv: Record<string, string> = {
    DISPLAY_SERVER_PORT: String(uiPort),
    DISPLAY_THEME: store?.theme ?? 'plain',
    DISPLAY_RATE1: store?.rate1 ?? 'USD',
    DISPLAY_RATE2: store?.rate2 ?? 'EUR',
    ...(torOn
      ? {
          DISPLAY_FORCE_TOR: 'true',
          ...(torAddr ? { DISPLAY_SOCKS_PROXY: torAddr } : {}),
        }
      : {}),
  }

  const mounts = sdk.Mounts.of().mountVolume({
    volumeId: 'main',
    subpath: null,
    mountpoint: '/app/data',
    readonly: false,
  })

  const sub = sdk.SubContainer.of(
    effects,
    { imageId: 'kindle-bitcoin-display' },
    mounts,
    'main',
  )

  const daemons = sdk.Daemons.of(effects).addDaemon('web', {
    subcontainer: sub,
    exec: {
      command: sdk.useEntrypoint(),
      env: sharedEnv,
    },
    ready: {
      display: i18n('Image Server'),
      fn: () =>
        sdk.healthCheck.checkPortListening(effects, uiPort, {
          successMessage: i18n('The image server is ready'),
          errorMessage: i18n('The image server is not ready'),
        }),
    },
    requires: [],
  })

  const updaterCheckName = i18n('Data Updater')
  // An unset MEMPOOL_BASE_URL makes upstream use mempool.space.
  if (mempoolUrl === null) {
    return daemons.addHealthCheck('updater', {
      ready: {
        display: updaterCheckName,
        gracePeriod: 0,
        trigger: sdk.trigger.onceTrigger,
        fn: () => ({
          result: 'failure',
          message: i18n('The local Mempool HTTP address is unavailable'),
        }),
      },
      requires: [],
    })
  }

  return daemons.addDaemon('updater', {
    subcontainer: sub,
    exec: {
      command: sdk.useEntrypoint(['/app/updater-loop.sh']),
      env: {
        ...sharedEnv,
        MEMPOOL_BASE_URL: mempoolUrl,
        UPDATE_INTERVAL: String(store?.updateInterval ?? 300),
      },
    },
    ready: {
      display: updaterCheckName,
      // cron.sh keeps the previous display.png when the screenshot fails, so
      // the image's age is what the Kindle actually sees.
      fn: async () => {
        const result = await sub.exec([
          'sh',
          '-c',
          `test -f /app/data/display.png && find /app/data/display.png -mmin -${Math.ceil(
            ((store?.updateInterval ?? 300) * 2) / 60,
          )} | grep -q .`,
        ])
        if (result.exitCode !== 0) {
          return {
            result: 'loading',
            message: i18n('Waiting for a fresh display image'),
          }
        }
        return {
          result: 'success',
          message: i18n('The display image is up to date'),
        }
      },
    },
    requires: ['web'],
  })
})
