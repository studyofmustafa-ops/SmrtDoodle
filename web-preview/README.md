# Paint Studio — Web Preview

This folder is a separate browser-based preview companion for the Windows Paint Studio project. It does not replace or modify the native WinUI 3 application.

## Run locally
Open `index.html` in a modern browser, or serve this folder with any static web server.

## Deploy with Cloudflare Pages
Create a new Pages project and connect this repository:
- Production branch: `paint-studio-web`
- Root directory: `web-preview`
- Build command: leave empty
- Build output directory: `.`

After the first deployment, each push to `paint-studio-web` will trigger a new preview deployment. The preview is a static browser app and does not require API keys or a backend.

## Current preview features
- Responsive layout for desktop and mobile
- Arabic / English interface toggle
- Brush, eraser, line, rectangle, ellipse and text tools
- Brush size and color palette
- Undo, clear and PNG export

This is an interactive UI prototype. It does not yet reproduce the complete native SmrtDoodle feature set (layers, PSD workflow, advanced selections, image filters, etc.).