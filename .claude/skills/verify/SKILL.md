---
name: verify
description: Boot this repo's app or CLI, drive the change the way a user would, and check what it shows. Use before every commit that changes behaviour, and as the smoke test after a fix.
---

# Verify a change by running it

Tests say the parts work; this skill says the feature works. Run it before committing a change that
a user could notice, and paste what you saw (the command and its output, or the screenshot) into
the commit's `Verified-by:` receipt or the PR's "How this was checked".

## Boot

`npm run relay` starts Relay on http://localhost:8080 (`PORT` overrides it). It is ready when it
logs its URL, within a second. The console is `cd console && npm run dev` on
http://127.0.0.1:4180 and needs `console/.env.local`.

## Drive and inspect

Open http://localhost:8080/ in the browser tool at 390px as a phone, and /screen at desktop width
as the big screen. Join with a room code, post, and read the page text on both. For the API, curl
the routes in `relay/openapi.yaml` and read the status and body. `npm test` must still exit 0.

## Feature map

The features a user sees, each with where to reach it and what "working" looks like. A change
re-runs the rows it touches; a release runs them all.

| Feature      | Reach it by  | Working means |
| ------------ | ------------ | ------------- |
| Phone join   | `/` at 390px | a valid code admits; a wrong or expired one is refused |
| Big screen   | `/screen`    | posts from phones appear without a reload |
| Console      | `:4180`      | the presenter opens and closes a room |

## When it fails

Fix the code, not this skill. If the skill itself is wrong (a step that no longer boots), fix the
skill in its own commit and say so. After three failed rounds, stop and show the person the output.
