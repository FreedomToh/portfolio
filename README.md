# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Local chat

1. Run the `landing-chat` backend on port `8000` with `CHAT_SECURE_COOKIE=false` for local HTTP. See `landing-chat/README.md` for its setup.
2. Run `bun install` and `bun --bun run dev`. Open the site using `localhost` or `127.0.0.1`; Vite forwards `/api` to `http://127.0.0.1:8000`, so the browser keeps its chat session cookie on the site's origin. If you use npm instead, run `npm ci --legacy-peer-deps` (the existing `vite-aliases` dependency declares an older Vite peer) and `npm run dev`.

If the backend requires CAPTCHA, the chat explains that verification is unavailable and keeps the draft.

After a backend contract change, run `bun --bun run generate:chat-api` (or `npm run generate:chat-api`) with the backend running and commit the updated generated types. Regular builds do not need a running backend.

## Production chat

Set `VITE_CHAT_API_ENDPOINT` at build time to the API origin, without `/api`:

```sh
VITE_CHAT_API_ENDPOINT=https://api.rodin-anton.in bun --bun run build
```

Set the same variable in the deployment environment for `deploy:prod`, or put it in `.env.prod` (the Vite mode used by that script). This is a public setting embedded in the build, not a secret. If it is missing or invalid, the production build disables chat. A preview of a configured build uses that same API; Vite dev always uses the local `/api` proxy.

The API or its reverse proxy must support credentialed CORS: allow the exact HTTPS site origins (not `*`), set `Access-Control-Allow-Credentials: true`, and respond to `OPTIONS` preflights on both chat routes allowing `POST` and `Content-Type`. Include CORS headers on error responses and expose `Retry-After` so the chat can honor rate limits. Keep the API session cookie `Secure`, `HttpOnly`, and host-only.

## Vite plugins

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
