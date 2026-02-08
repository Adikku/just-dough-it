# Just Dough It – Pizza Dough Calculator

Mobile-first pizza dough calculator with baker's percentages. Built with Next.js 14, TypeScript, Tailwind, and Zustand.

## Requirements

- **Node.js 18.17 or newer** (required for Next.js 14 and dependencies).  
  If you use [nvm](https://github.com/nvm-sh/nvm): run `nvm use` (or `nvm install 18` then `nvm use 18`) in the project directory.

## Setup and run

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app redirects to the calculator; use the bottom nav to switch to Toppings.

## Other commands

- `npm run build` – production build  
- `npm run start` – run production server after build  
- `npm run lint` – ESLint  
- `npm run test` – run Vitest unit tests (calculation engine)

## If `npm install` fails

- **Node version:** Use Node 18+ (e.g. `node -v`). If you use nvm, run `nvm use` in this directory (or `nvm use 24` / `nvm use 18`) so the same Node version is active when you run `npm install`.
- **"Permission denied" on `napi-postinstall`:** This usually means `node_modules` was left from an older Node or a failed install. Remove it and reinstall:
  ```bash
  rm -rf node_modules
  npm install
  ```
  Use the same terminal session where you switched to Node 18+ (e.g. after `nvm use 24`).
