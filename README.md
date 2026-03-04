# Snap Ad Mock Generator

A client-side tool for PMMs to create on-brand Snap ad mocks quickly. Built with React, Vite, Tailwind, and TypeScript — no backend required.

**Live:** Deployed on GitHub Pages via the `gh-pages` branch.

## Getting Started

```bash
npm install
npm run dev        # http://localhost:5173
```

### Fonts

The app uses **Avenir Next**. On macOS it loads from the system automatically. For other platforms, see [`public/fonts/README.md`](public/fonts/README.md) for setup instructions.

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | TypeScript check + production build |
| `npm run preview` | Serve the production build locally |
| `npm run deploy` | Build and force-push to `gh-pages` branch |
| `npm run screenshots` | Capture Playwright screenshots (requires dev server running) |

## Supported Ad Formats

| Format | Description |
|--------|-------------|
| **Snap Ad** | Full-screen creative with CTA, tappable card, poll/QA stickers |
| **Domino** | Product tile layout (1, 3, or 4 tiles) with background image |
| **App Install** | App store card with SKU overlay or tappable card attachment |
| **Sponsored Snap** | Chat feed frame + story view with optional end card |
| **Sponsored AR** | AR lens creative (story surface only) |

Each format can be previewed on **Story** or **Spotlight** surfaces, with an optional iPhone device frame and end card.

## Architecture

```
src/
├── App.tsx                  # Root: holds MockConfig state, renders InputPanel + PreviewPanel
├── types.ts                 # MockConfig interface, FormatType, AttachmentType, defaults
├── components/
│   ├── InputPanel.tsx       # Left panel: all brand/format/creative inputs
│   ├── PreviewPanel.tsx     # Right panel: live preview, surface/mode toggles, export buttons
│   ├── MockPreview.tsx      # Routes MockConfig → format-specific mock component
│   ├── AllFormatsGrid.tsx   # Grid view showing all formats at once
│   ├── IPhoneFrame.tsx      # Optional device frame wrapper
│   └── mock/                # One component per ad format + shared chrome/overlays
│       ├── SnapAdMock.tsx
│       ├── DominoMock.tsx
│       ├── AppInstallMock.tsx
│       ├── SponsoredSnapMock.tsx
│       ├── SponsoredARMock.tsx
│       ├── StoryChrome.tsx, SpotlightChrome.tsx, ChatFeedFrame.tsx
│       ├── ProductCard.tsx, AppStoreCard.tsx, EndCard.tsx
│       └── PollSticker.tsx, QASticker.tsx, CaptionCTA.tsx, StickerCTA.tsx
├── constants/gridFormats.ts # Preset configs for the "All Formats" grid
├── examples/                # Quick-fill brand presets (Nike, Louis Vuitton)
├── hooks/useExport.ts       # Download PNG + copy-to-clipboard logic
└── utils/
    ├── exportPng.ts         # html-to-image wrapper
    ├── imageUrl.ts          # Resolves asset paths (handles Vite base path)
    └── extractImageBg.ts    # Extracts dominant color from an image
```

### Data Flow

All state lives in a single `MockConfig` object at the `App` level:

1. **InputPanel** renders form controls bound to `MockConfig` fields and calls `onChange(partial)` on user input.
2. **App** merges the partial update into state.
3. **PreviewPanel** receives the updated config and passes it to **MockPreview**, which selects the correct format component (`SnapAdMock`, `DominoMock`, etc.).
4. Format components compose shared chrome (`StoryChrome`, `SpotlightChrome`) and overlay pieces (`PollSticker`, `EndCard`, etc.) based on config fields.
5. Export uses `html-to-image` to snapshot the `mockRef` div, then triggers download via `file-saver` or copies to clipboard.

### Adding a New Format

1. Add the format ID to the `FormatType` union in `types.ts`.
2. Create a new mock component in `src/components/mock/`.
3. Add a routing case in `MockPreview.tsx`.
4. Add the format button in `InputPanel.tsx` (`FORMAT_OPTIONS`).
5. Add grid presets in `constants/gridFormats.ts`.

## Screenshots (Playwright)

The project includes a Playwright script that captures screenshots of every format/surface combo. Useful for visual regression checks or sharing previews.

```bash
npm run dev          # start the dev server first
npm run screenshots  # captures to ./screenshots/
```

## Roadmap

See [`PLAN.md`](PLAN.md) for V2 ideas:
- **Generate headline** — GPT-powered tagline suggestions (requires a small backend)
- **Pull images from website** — scrape hero/product images from a brand URL
