# Wordle React Clone

A responsive Wordle-style word puzzle built with React and Vite.

## Requirements
- Node.js 18+ and npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Features
- Exactly six rows and five tiles per row
- Physical keyboard and clickable virtual keyboard
- A–Z input, five-character limit, Backspace and Enter
- Duplicate-aware green/yellow/gray evaluation
- Keyboard color synchronization
- Win/loss modal and restart with a new solution

## Notes
The built-in word list is intentionally small for a self-contained class project. Guesses are checked for length but are not checked against a full dictionary. For a larger deployment, connect a curated answer/guess dictionary and add automated tests.

## GitHub publishing
Create a **public** repository on your GitHub account, then run:
```bash
git init
git add .
git commit -m "Build React Wordle clone"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```
Replace the URL with your actual repository URL. Do not publish private credentials or tokens.
