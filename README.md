# Monsur Ahmed | Geography and Environment

Monsur Ahmed’s academic portfolio brings together his teaching experience, GIS fieldwork and research on digital education in rural Bangladesh. Visitors can browse his qualifications, preview certificates and download a privacy-edited copy of his Europass CV.

## Features

- **Responsive navigation** highlights the current section and collapses into a menu on smaller screens.
- **Academic profile** covers research, work experience, volunteering, education and technical skills.
- **Certificate gallery** pairs four thumbnail images with their original PDFs.
- **Document viewer** loads on demand. Use the arrows to move between pages, enter a page number and press Enter to jump, or use the zoom and download controls. Press Escape to close.
- **Visual design** includes an original SVG landscape, locally hosted fonts and support for reduced motion.
- **Email contact** opens the visitor’s default email app.

## Technologies

| Technology                  | Role                                                 |
| --------------------------- | ---------------------------------------------------- |
| React 19 and TypeScript 5   | Components, state and type checking                  |
| Tailwind CSS 4 and CSS      | Responsive layouts and styling                       |
| Vite 7 and pnpm 11          | Development server, builds and dependency management |
| PDF.js through `pdfjs-dist` | PDF rendering in the browser                         |
| Lucide React and Fontsource | Icons and the Manrope and Newsreader fonts           |

## Installation

### 1. Prepare your environment

Use Node.js 24 and pnpm 11 to match the development environment. Check your installed versions.

```sh
node --version
pnpm --version
```

If Node.js is installed and pnpm is missing, install pnpm with npm.

```sh
npm install --global pnpm@11
```

### 2. Install dependencies

Extract `Monsur-Ahmed-Portfolio.zip` or clone the repository. Open a terminal in the folder containing `package.json` and `pnpm-lock.yaml`, then run the following command.

```sh
pnpm install --frozen-lockfile
```

The site runs without a backend, API keys or an environment file.

### 3. Start the development server

```sh
pnpm dev
```

Open the local URL printed by Vite, usually [http://localhost:5173](http://localhost:5173).

Save a source file to see your changes. Press `Ctrl + C` to stop the server.

## Build and Preview

### Create a production build

```sh
pnpm build
```

### Preview the production build

```sh
pnpm preview
```

The build checks TypeScript and generates the production site in `dist/`. Open the preview URL printed in the terminal to inspect that build. Run the build again after changing source files.

For deployment, serve the contents of `dist/` at the root of a static website. Use HTTP or HTTPS so the browser can load JavaScript modules and the PDF worker.

## Update the Portfolio

| File or Folder                 | What to Edit                                                        |
| ------------------------------ | ------------------------------------------------------------------- |
| `src/data.ts`                  | Menu labels, academic records, contact email and document references |
| `src/components/App.tsx`       | Navigation, introduction, biography and page sections               |
| `src/components/Landscape.tsx` | SVG illustration                                                    |
| `src/components/Viewer.tsx`    | PDF rendering and dialog controls                                   |
| `src/style.css`                | Colors, typography, breakpoints and motion                          |
| `public/`                      | Portrait, CV, certificate PDFs and thumbnails                       |

### Adding a New Certificate

To add a fifth certificate:

1. Place `4.pdf` inside the `public/` directory.
2. Place the corresponding `4.jpg` thumbnail inside the same directory.
3. Append the certificate title to the certificate list in `src/data.ts`.
4. Verify that the thumbnail and PDF preview work correctly.

> **Note:** The certificate list starts at index zero. If you reorder titles, rename the matching file pairs so each preview opens the correct document.

## Contributing

Contributions are welcome. Follow these steps to contribute to the project.

### 1. Fork the repository

Fork the repository and clone your fork. If you have write access, work on a branch in your existing clone.

### 2. Create a new branch

```sh
git switch -c docs/update-profile
```

### 3. Make your changes

- Keep reusable components in `src/components/`.
- Keep shared portfolio data in `src/data.ts`.
- Follow existing coding conventions.
- Maintain responsive layouts and accessibility.
- Follow DRY, KISS and Separation of Concerns principles.

### 4. Test your changes

```sh
pnpm build
pnpm preview
```

### 5. Commit your changes

Stage only the relevant files.

```sh
git add src/data.ts
git commit -m "docs: update portfolio information"
```

### 6. Push your branch

```sh
git push -u origin docs/update-profile
```

### 7. Open a pull request

Summarize your changes and the checks you performed. Include mobile and desktop screenshots for visual changes.

## Review Checklist

Before submitting a pull request, ensure that you have completed the following checks.

- [ ] Check navigation and horizontal overflow on phone, tablet and desktop layouts.
- [ ] Verify responsiveness across XS, SM, MD, LG, XL and monitor screens.
- [ ] Use the keyboard to open a document, navigate pages and close the viewer with Escape.
- [ ] Verify that each certificate title, thumbnail, preview and download match.
- [ ] Confirm that new documents are approved for publication and contain no private identifiers.
- [ ] Ensure the production build completes successfully.
- [ ] Keep `node_modules/`, `dist/` and `.env` out of commits.

## Git Ignore

The `.gitignore` file contains the following entries.

```gitignore
node_modules
dist
.env
```