# Monsur Ahmed | Geography and Environment

A responsive academic portfolio based on Monsur’s Europass CV. The site includes teaching and field research, education, digital skills, contact information and four certificate previews. The PDF viewer supports downloads, zoom, previous and next page controls and direct page entry with Enter. Escape dismisses the dialog.

## Technologies

React 19, TypeScript, Tailwind CSS 4, Vite 7, Lucide, PDF.js and locally bundled Manrope and Newsreader fonts. The landscape is an original SVG. No API keys or backend are required.

## Installation

Use Node.js 24 and pnpm 11. Extract the archive and open a terminal in the folder containing package.json.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite.

## Production

```sh
pnpm build
pnpm preview
```

The build checks TypeScript and generates dist. Serve its contents at the root of an HTTP or HTTPS static host. Opening index.html directly from disk will prevent module and worker loading.

## Editing

- src/data.ts stores navigation, credentials, contact and academic records.
- src/components contains App, Header (in App.tsx), Landscape and the lazy-loaded Viewer.
- src/style.css defines responsive layouts. src/main.tsx loads fonts and mounts React.
- public contains the portrait, sanitized CV and matching numbered PDF and JPEG certificate pairs. Preserve the numbering in src/data.ts when adding files.

## Contributing

Create a topic branch, make focused changes and run pnpm build. Test keyboard navigation, the mobile menu, all previews and downloads at phone, tablet and desktop widths. Submit a pull request with a summary and screenshots for visual changes. Check consent and remove private identifiers before committing documents.
