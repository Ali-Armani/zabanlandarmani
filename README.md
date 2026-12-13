# Zaban Land Armani

Persian-first English-learning website with a forest theme, interactive A1 lessons (plus starter A2 and B1 lessons), placement assessment, vocabulary notebook, progress, and light/dark themes.

## Deploy to Vercel from GitHub

1. The repository root must contain `package.json`, `vite.config.ts`, and `vercel.json` (not inside an extra folder).
2. Import the repository into Vercel and keep the root directory at the repository root. The included `vercel.json` sets the framework to **Other**, installs with `bun install --frozen-lockfile`, builds with `bun run build`, and uses `.vercel/output`.
3. Use **Node.js 22.x**.
4. Set these **environment variables** in Vercel (Settings, Environment Variables) for **Production and Preview**. Never give them a `VITE_` prefix: that would send them to the browser.
   - `SUPABASE_URL`: the project URL
   - `SUPABASE_ANON_KEY`: the `anon` key (reads only what Row Level Security makes public)
   - `SUPABASE_SERVICE_ROLE_KEY`: the `service_role` key (reads the private answer keys). Keep it secret: never put it in the code, in Git, in a chat, or in browser code.
5. The production branch is `main`. Every push to `main` creates a new production deployment.
6. After a deployment is **Ready**, check `/`, `/levels`, `/placement`, and `/lesson/english-alphabet`.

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

## Content lives in Supabase

Lesson texts, practice steps, exams, **answer keys and explanations** are rows in Supabase. They are not in the code, and the browser never talks to Supabase: the website's server reads the data and marks answers (`src/lib/content.functions.ts`), so the answer keys never reach the browser before an answer has been given.

- Database: `supabase/schema.sql` (tables, Row Level Security, grants) and `supabase/migrations/`. Public tables hold what a learner may see; the `*_keys` tables and `exam_teacher_material` are private (no access for `anon` and `authenticated`, only the `service_role` key of the server).
- Add or edit a lesson in the Supabase Table Editor or SQL Editor. Lesson ids appear in addresses (`/lesson/<id>`): lowercase words and numbers joined by single hyphens. A lesson is visible only while `published` is true. Changes appear within about a minute (the server keeps public content for 60 seconds, and keeps serving the last good copy if Supabase is temporarily unavailable).
- Server functions: `getCatalog` (lesson list and vocabulary), `getLesson`, `checkActivity` (marks one practice answer), `getExam`, `gradeExam`. Server functions live in `src/lib/content.functions.ts` and the Supabase connection in `src/lib/supabase.server.ts` (`*.server.ts` files cannot be imported by browser code). Do not put these files in a folder named `server`: the build refuses to let browser code import from such folders.
- Do not put a lesson text, a question or an answer in the code or in a test. Tests use small fixtures of their own.
- Check that nothing leaked: after `bun run build`, the CI step "Check that lesson content and answer keys are not in the browser files" fails if known lesson phrases are found in `.vercel/output/static`. You can run the same check by hand with `grep -rIl "Thirty-five" .vercel/output/static`, which must print nothing.
- The answer to a practice step or exam question is not secret from someone who calls the server functions directly and tries many answers. There is no rate limiting yet; add it before using exams for anything official.

## Exams

- The exam page is `/exam/<lessonId>` (`src/routes/exam.$lessonId.tsx`, `src/components/zaban/exam.tsx`). The lesson page links to it when the lesson has a row in `exams`.
- Scoring code is in `src/features/learning/exam-scoring.ts`. The browser sends the learner's answers to `gradeExam`; the server adds the answer keys, marks the exam and returns the scores and, for review, the right answers. Written and listening questions are marked automatically, speaking questions are a self-check against the rubric, and listening audio is played with the browser's speech synthesis (at most twice per audio).
- Scores are always shown out of 20, rounded to the nearest half point. The exam score uses the written and listening questions only; the speaking self-check is shown separately.
- Finishing an exam completes its lesson (points are added once) only when at least half of the answerable items were answered, right or wrong (`MIN_ANSWERED_RATIO`).
- Exam results are not saved; a refresh starts the exam again.
- `src/routeTree.gen.ts` is generated by TanStack Router during `bun run dev` and `bun run build`. Commit it whenever a route is added or removed.
- Saved progress is cleaned on load: completed lessons and favorites that no longer exist in Supabase are dropped, unless the lesson list is empty (then nothing is dropped).

## Security

- `src/server.ts` adds security headers to every server-rendered response: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and an enforced `Content-Security-Policy` (including `frame-ancestors 'none'`). The browser blocks any script, style, font, image, or connection from a domain that is not listed in the policy.
- If you add ads, analytics, or a backend, extend the CSP in `src/server.ts` first so the new domains are allowed. To test a new policy safely, put it under `Content-Security-Policy-Report-Only` and check the browser console for `[Report Only]` messages before enforcing it.
- Enable two-factor authentication on GitHub and Vercel, because every push to `main` is deployed to production.
- Never build lesson ids or links from text a user typed.
- Saved progress lives in `localStorage` under `zaban-land:progress:v1` (`src/features/learning/progress-storage.ts`). Everything read from it is validated before use. Never store passwords, tokens, or other secrets there: any script running on the page can read `localStorage`.

## Included and excluded

All website source, images, public assets, configuration, dependency lockfile, and tests are included. Installed dependencies, temporary files, and generated build output are not part of the repository. Dependencies and deployment output are recreated during installation and build.

## Current limitations

The site needs Supabase to show any lesson. Progress, goals, favorites, name, and theme are saved only in the visitor's own browser (`localStorage`), so they do not move between devices or browsers, and they are lost if the visitor clears site data. Hosted login, server-side progress storage, AI conversations, timed spaced repetition, adaptive weak-area analysis, multi-day streaks, and community features are not implemented. Speech synthesis/recognition depend on browser support, permissions, and available English voices; microphone recognition is not guaranteed on all devices. The Persian font (Vazirmatn) is installed as the `@fontsource-variable/vazirmatn` package and served from the site itself, with Tahoma and a sans-serif fallback; no external font service is used.

## Technical stack

React 19, TypeScript, TanStack Start, Tailwind CSS v4, Vite, and Nitro's Vercel deployment preset. The project retains the Lovable configuration package as a build dependency; no Lovable account or private key is needed to run the existing application.
