# Master Lens

Master Lens is a lightweight, responsive browser-based image and video editor built with vanilla HTML, CSS and JavaScript. No build step, framework, third-party runtime library, remote font or account is required.

## Run locally
Open `index.html` in a modern browser, or serve this directory with any static HTTP server.

## Deploy with GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then Save.
4. The public site will be available at `https://mrpoddaaccstoreiii-oss.github.io/Master-Lens/` after Pages finishes publishing.

## Features
- Responsive desktop and mobile layout with a light interface.
- Import image, video and audio files locally.
- Preview and select imported media.
- Image/video brightness, contrast, saturation and blur controls.
- Text overlay and aspect-ratio preview.
- Video playback, mute and seeking.
- PNG image export and real-time WebM export in supported browsers.

## Performance & privacy
- No framework, package manager, remote font, analytics or third-party runtime script.
- Imported files stay in the browser; they are not uploaded to a server.
- Preview uses lazy media loading to reduce unnecessary initial network and decode work.
- Object URLs are released when files are removed or the page closes.

## Current limits
This is an MVP, not yet a full multi-track non-linear editor. MP4 export, persistent projects, audio mixing, transitions, cloud storage, user accounts and background removal are not implemented. Video export depends on browser MediaRecorder support and runs in real time.
