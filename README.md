# App

## Prerequisites

- Node.js >= 20 ([download](https://nodejs.org/))
- npm (bundled with Node.js)

## Quick start

```bash
# 1. Clone the repo
git clone <repo-url>
cd app

# 2. Install dependencies
npm install

# 3. Run in development mode
npm run dev
```

The app will start and print `App started`.

## Available scripts

| Script                 | Description                              |
| ---------------------- | ---------------------------------------- |
| `npm run dev`          | Run the app with ts-node (no build step) |
| `npm run build`        | Compile TypeScript to `dist/`            |
| `npm start`            | Run the compiled output                  |
| `npm run lint`         | Check for linting errors                 |
| `npm run lint:fix`     | Auto-fix linting errors                  |
| `npm run format`       | Format all files with Prettier           |
| `npm run format:check` | Check formatting without writing         |
| `npm run typecheck`    | TypeScript type-check without emitting   |

## Project structure

```
.
├── src/           # Application source code
│   └── index.ts   # Entry point
├── dist/          # Compiled output (git-ignored)
├── .eslintrc.json # ESLint config
├── .prettierrc    # Prettier config
├── tsconfig.json  # TypeScript config
└── package.json
```

## Tech stack

- **Runtime:** Node.js 20+
- **Language:** TypeScript 5
- **Linter:** ESLint + @typescript-eslint
- **Formatter:** Prettier
