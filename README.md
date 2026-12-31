# Master Lens

A lightweight, responsive browser-based image and video editor built with vanilla HTML, CSS and JavaScript. No build step, framework, third-party runtime library or remote font is required.

## Run locally
Open `index.html` in a modern browser, or serve this directory with any static HTTP server.

## Deploy with GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Select **GitHub Actions** as the build and deployment source.
3. The workflow in `.github/workflows/pages.yml` deploys automatically on pushes to `main`.
4. Site URL: `https://mrpoddaaccstoreiii-oss.github.io/Master-Lens/`

## Features
- Responsive light UI for desktop and mobile.
- Local import of image, video and audio files.
- Media library and selected-asset preview.
- Multiple visual clips in a sequence timeline.
- Reorder, split and delete timeline clips.
- Per-video start/end trim points.
- Cut and fade-to-black transitions.
- One audio file as a separate soundtrack track during export.
- Brightness, contrast, saturation and blur controls.
- Text overlay and aspect-ratio preview.
- Video playback, mute and seeking.
- PNG image export.
- Sequence video export using browser MediaRecorder: MP4 where the browser supports it, otherwise WebM.

## Performance and privacy
- Vanilla browser APIs; no framework or package install.
- No remote font, analytics or third-party runtime script.
- Imported media is processed locally and is not uploaded.
- Media preview uses lazy loading and object URLs are released when removed or when the page closes.

## Current limitations
This is an in-browser MVP rather than a full professional non-linear editor. The timeline is sequential (not freely overlapping layers), only one soundtrack can be exported, export runs in real time, and MP4 availability depends on browser codec support. Projects are not persisted to cloud storage. Advanced audio mixing, keyframes, GPU effects and collaboration are not implemented.
