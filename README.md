# Microslop

A Chrome extension that replaces every instance of "Microsoft" with "Microslop" on every website.

## Features

- Replaces `Microsoft`, `microsoft`, and `MICROSOFT` with their Microslop equivalents
- Works on dynamically loaded content via a `MutationObserver`
- Tiny footprint — under 1 KB built

## Development

```bash
npm install
npm run dev   # watch mode
npm run build # production build
```

## Loading the Extension

1. Run `npm run build`
2. Open `chrome://extensions`
3. Enable **Developer mode**
4. Click **Load unpacked** and select the `dist/` folder

## Tech Stack

- [Vite](https://vitejs.dev/) — build tool
- TypeScript
- Chrome Manifest V3
