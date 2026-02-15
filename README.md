<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/17DRJlwFW9L0ttBxl_R8atFBWsH6roxNO

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
   Open in your browser: **http://localhost:3000** (of het poortnummer dat Vite toont als 3000 bezet is).

## Firebase-emulator (localhost:4001)

De emulator-UI op http://localhost:4001 toont Auth, Firestore en Functions. Je hebt **Java** nodig:

1. Installeer Java (bijv. van https://adoptium.net of `brew install openjdk`).
2. Start de emulators: `npm run emulators`.
3. Zet in `.env.local`: `VITE_USE_FIREBASE_EMULATOR=true` en herstart `npm run dev` als de app tegen de emulators moet praten.
