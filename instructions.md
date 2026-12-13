# Kindle Bitcoin Display

## Documentation

- [Kindle Status Display README](https://github.com/dennisreimann/kindle-display) — the upstream guide: jailbreaking the Kindle, installing the update script on it, and the themes.

## What you get on StartOS

The display gets Bitcoin data from the **Mempool** service on this server, not a public
explorer. The plain theme fetches its quote separately over HTTPS, through Tor by default.

The **Kindle Image URL** interface is served over plain `http://`. That is deliberate: the
Kindle's `wget` cannot use HTTPS, so an encrypted address would leave it with nothing to show.
Keep it on your LAN. There is nothing to log in to and no app to open — the interface exists for
the Kindle.

## Getting set up

1. Make sure **Mempool** is installed, running, and serving block data.
2. Start Kindle Bitcoin Display. The first successful refresh creates the image, normally about
   fifteen seconds after startup. To preview it, open the **Kindle Image URL** address in a browser
   with `/display.png` added.
3. For quotes over Tor, install and start the **Tor** service. If Tor routing is on but Tor
   is unavailable, the display still updates from Mempool without a quote. To fetch quotes
   directly instead, turn off **Route external requests through Tor** in **Configure**.
4. On the Kindle, follow the upstream README to install `update.sh`, and set its `BASE` to the
   **Kindle Image URL** address shown on this service's page.

If block data cannot be fetched or an image render fails, your Kindle keeps showing the last
valid image, which may be out of date. On a fresh installation, `/display.png` is unavailable
until the first successful refresh.

## Using Kindle Bitcoin Display

### Themes

- **Plain** — block height, two exchange rates and a quote.
- **Onchain** — block height, the latest block, fee estimates and the next mempool blocks.
- **Lightning** — Lightning network statistics. These appear only if Mempool's own Lightning
  explorer is enabled (**Enable Lightning** on the Mempool service); otherwise the theme shows
  the block height and rates alone.
- **Mining** — the latest block, unconfirmed transactions, the next difficulty adjustment and
  the top mining pools of the week.
- **Random** — a different one of the four on every refresh.

### Actions

- **Configure** — choose the theme, the two exchange-rate currencies, the refresh interval,
  and whether quotes use Tor. Saving starts a new refresh.
