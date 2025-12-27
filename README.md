Playwright project scaffold

Quick start

1. From the `p:\VScode\AIAgentsMCP` folder, initialize/install:

```bash
npm install
# or to install only dev deps declared here:
npm install --save-dev @playwright/test
npx playwright install
```

2. Run tests:

```bash
npm test
# or
npx playwright test
```

Files created

- `package.json` — devDependency and npm scripts
- `playwright.config.js` — basic config
- `tests/example.spec.js` — example test

Notes

- If you prefer TypeScript, convert `playwright.config.js` to `.ts` and add TypeScript tooling.

JavaScript tooling

1. Install dev dependencies declared in `package.json`:

```bash
npm install
```

2. Lint the project:

```bash
npm run lint
```

3. Format the project:

```bash
npm run format
```

- JavaScript linting/formatting: `eslint` + `prettier` configs were added.
