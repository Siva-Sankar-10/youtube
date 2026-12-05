# YouTube Agent — Free Creator Studio

A local-first YouTube planning and code-based Shorts video maker.

## Features
- 11 guided YouTube prompt workflows and a browser-stored channel voice profile.
- Shorts Studio with editable scene-based scripts.
- Video styles: motion graphics, photo stories, documentary cards, gaming-inspired graphics and clean typography.
- Upload multiple images for scene backgrounds and an audio recording for voiceover/music.
- Render vertical 720×1280 (9:16) WebM videos locally in a modern browser.
- No paid AI API, subscription, cloud rendering or server required for local video rendering.

## Honest limitations
Scripts use built-in templates, not an AI model, fact research or automatic translation. Review claims and translate scripts yourself. Images and audio are user-supplied; the app does not fetch copyrighted footage or generate realistic AI footage. Browser text-to-speech is preview-only; upload audio to include narration. Browser MediaRecorder exports WebM, not MP4. The app does not automatically publish to YouTube.

## Run locally
No Node or Python packages are needed. In PowerShell run: cd D:\\YouTubeAgent then python -m http.server 8000. Open http://localhost:8000 in Chrome or Edge. Open Shorts Studio, enter a topic, generate/edit the script, choose a style, optionally add images/audio, then render. Keep the tab open; long videos and large images use more memory.

## Deploy
The planning website can be deployed as a static site on Vercel. Rendering runs in the visitor's browser; no server-side rendering is configured.

## Pull updates
cd D:\\YouTubeAgent then git pull origin main

## Privacy
Voice profile and uploaded media are processed locally by the browser and are not sent to a server by this app.
