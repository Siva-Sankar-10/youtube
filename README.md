# YouTube Agent — Free Prompt Studio

A no-API-key YouTube workflow assistant. It builds structured prompts for ChatGPT or Claude Free; the AI writing happens in the chat service you choose.

## Features
- 11 YouTube workflows: ideas, hooks, scripts, titles, thumbnails, SEO descriptions, tags, Shorts, repurposing, weekly planning and analytics review.
- Save a channel voice profile in your browser.
- Generate, copy and download prompts.
- Export/import your voice profile as JSON.
- Works locally and can be deployed as a static site on Vercel.

## Important limitation
This starter does **not** call an AI model or publish to YouTube automatically. ChatGPT/Claude Free do not provide unlimited free API access. Copy a generated prompt into your ChatGPT or Claude chat, then paste the result into your workflow. AI API integration, YouTube OAuth, analytics and publishing can be added later with explicit account authorization and any required paid quotas.

## Run locally
No Python package or Node dependency is needed.

1. Clone this repository.
2. Open `index.html` in a browser, or run a local static server:
   ```powershell
   cd D:\YouTubeAgent
   python -m http.server 8000
   ```
3. Visit http://localhost:8000

## Deploy
Import this GitHub repository into Vercel as a static site. No build command is needed; set the output directory to the repository root if prompted.

## Pull updates on Windows
```powershell
cd D:\YouTubeAgent
git pull origin main
```

## Privacy
Your voice profile is stored in the browser's local storage on the device where you use the app. It is not sent to a server by this static starter. Do not enter passwords, API keys or other secrets into the voice profile.
