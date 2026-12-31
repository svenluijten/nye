# New Year's Eve countdown

A cosy full-screen countdown for the TV: a view through the window onto a Dutch canal, with the time left written in the condensation on the glass. Live at [nye.svenluijten.com](https://nye.svenluijten.com).

![A window looking out on a canal with gabled houses at night, with fireworks, a boat, a sleeping cat, champagne and candles](docs/screenshot.jpg)

- Counts down to midnight on the clock of the device showing it. In the last minute, the number fills the window.
- Shows the live weather in Amsterdam or any other place, from [Open-Meteo](https://open-meteo.com).
- Available in English and Dutch. Add `?lang=nl` to start in Dutch.
- Move the mouse for the settings, and press `?` for the shortcuts.

## Development

The page is `index.html`; its images and font are in `public/`.

```sh
npm install
npm run dev
```

## Deployment

Every push to `main` is deployed to Cloudflare Workers automatically. To deploy by hand, run `npm run deploy`.
