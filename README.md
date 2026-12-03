# LifeLink – Smart Blood Network

A React + TypeScript + Vite + Tailwind CSS demo application for connecting blood donors, recipients, and administrators.

## Run locally

1. Install [Node.js](https://nodejs.org/) (LTS version).
2. Extract this ZIP file.
3. Open the extracted `lifelink-github` folder in VS Code.
4. Open the terminal in that folder and run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

The production files are created in the `dist` folder.

## Upload to GitHub

1. Create a new empty repository on GitHub.
2. Extract this ZIP and open the project folder.
3. In the terminal, run:

   ```bash
   git init
   git add .
   git commit -m "Add LifeLink blood donation app"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

   Replace the URL with your own repository URL.

## Important demo notes

- This version uses in-memory sample data. Changes reset when the page is refreshed.
- Registration OTP is simulated for demonstration; it does not send a real SMS.
- The SQL schema shown in the app is a reference only. A real backend/database, authentication, SMS provider, and medical verification workflow still need to be connected before real-world use.
- Blood compatibility shown in the app is only an initial locator reference. Clinical compatibility testing and decisions must be made by qualified medical professionals.
