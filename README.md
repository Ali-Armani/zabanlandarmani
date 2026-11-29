# Zaban Land Armani

Persian-first English-learning website with a forest theme, interactive A1 lessons (plus starter A2 and B1 lessons), placement assessment, vocabulary notebook, progress, and light/dark themes.

## Deploy to Vercel from GitHub

1. The repository root must contain `package.json`, `vite.config.ts`, and `vercel.json` (not inside an extra folder).
2. Import the repository into Vercel and keep the root directory at the repository root. The included `vercel.json` sets the framework to **Other**, installs with `bun install --frozen-lockfile`, builds with `bun run build`, and uses `.vercel/output`.
3. Use **Node.js 22.x**. No environment variables or API keys are required for the existing features.
4. The production branch is `main`. Every push to `main` creates a new production deployment.
5. After a deployment is **Ready**, check `/`, `/levels`, `/placement`, and `/lesson/english-alphabet`.

Do not override this setup with an ordinary static Vite deployment: it includes server-rendered pages. The Vercel preset emits the static assets and server functions together.

### Publishing changes

- Publish a change by committing and pushing to `main`.
- Vercel's **Redeploy** button rebuilds the code of an *older* deployment, not the latest commit. Do not use it to publish new changes. To force a fresh build of the latest code, push a new commit (an empty one works: `git commit --allow-empty -m "chore: trigger production redeploy"`).
- If the live site looks outdated, open **Deployments** in Vercel, confirm the newest deployment is **Ready** and built from the expected commit, and compare its **Source** with the repository.

## Run locally

Install Node.js 22 and Bun, then:

```sh
bun install --frozen-lockfile
bun run dev
```

## Tests

```sh
bun run test
```

Vercel does not run the tests during deployment, so run them locally before pushing.

## Editing lessons

- Lesson content lives in `src/features/learning/content.ts`. A1 lessons are defined in the `specifications` array, and the lessons that are actually shown are listed, in order, in `a1LessonOrder`.
- Lesson ids are used in URLs (`/lesson/<id>`). When you remove or rename a lesson, search the whole project for its id (for example the dashboard, placement result page, tests, and "next lesson" texts inside other lessons) so no link points to a lesson that no longer exists.
- Update `src/test/learning.test.ts` when the lesson list changes.
- Saved progress is cleaned on load: completed lessons and favorites that no longer exist are dropped automatically.

## Security

- `src/server.ts` adds security headers to every server-rendered response: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and an enforced `Content-Security-Policy` (including `frame-ancestors 'none'`). The browser blocks any script, style, font, image, or connection from a domain that is not listed in the policy.
- If you add ads, analytics, or a backend, extend the CSP in `src/server.ts` first so the new domains are allowed. To test a new policy safely, put it under `Content-Security-Policy-Report-Only` and check the browser console for `[Report Only]` messages before enforcing it.
- Enable two-factor authentication on GitHub and Vercel, because every push to `main` is deployed to production.
- Never build lesson ids or links from text a user typed.
- Saved progress lives in `localStorage` under `zaban-land:progress:v1` (`src/features/learning/progress-storage.ts`). Everything read from it is validated before use. Never store passwords, tokens, or other secrets there: any script running on the page can read `localStorage`.

## Included and excluded

All website source, images, public assets, configuration, dependency lockfile, and tests are included. Installed dependencies, temporary files, and generated build output are not part of the repository. Dependencies and deployment output are recreated during installation and build.

## Current limitations

Progress, goals, favorites, name, and theme are saved only in the visitor's own browser (`localStorage`), so they do not move between devices or browsers, and they are lost if the visitor clears site data. Hosted login, server-side progress storage, AI conversations, timed spaced repetition, adaptive weak-area analysis, multi-day streaks, and community features are not implemented. Speech synthesis/recognition depend on browser support, permissions, and available English voices; microphone recognition is not guaranteed on all devices. The Persian font is loaded from Google Fonts, with a sans-serif fallback.

## Technical stack

React 19, TypeScript, TanStack Start, Tailwind CSS v4, Vite, and Nitro's Vercel deployment preset. The project retains the Lovable configuration package as a build dependency; no Lovable account or private key is needed to run the existing application.
