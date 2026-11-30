# Agents — workshops

| path              | what                                                        |
| :---------------- | :---------------------------------------------------------- |
| `relay/`          | Relay: phones, big screen, status page (Vercel `workshop`)  |
| `relay/specs/`    | Quint model of the room's admission order                  |
| `console/`        | the presenter's console (Next.js), port 4180               |
| `e2e/`            | Playwright tests of the console                             |
| `.sdlc/intents/`  | what each change is for and how it was designed             |

Commands: `npm test` (scrub + Relay self-checks), `npm run unit` (vitest), `npm run lint`,
`npm run verify` (test, unit, spec, contract, mutate), `npm run relay` (localhost:8080),
`npm run test:ui` (Playwright).
