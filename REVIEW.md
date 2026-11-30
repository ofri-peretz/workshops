# Review rubric

Read the items in `.sdlc/checklist.yaml` whose trigger matches the diff, run each one's `check`,
then answer these for every change:

1. **The room stays closed.** Every path that admits a phone checks the join code and the room's
   live window. A new route without both is a blocker.
2. **No secret in the tree.** Values come from environment variables; `node scripts/scrub.mjs`
   exits 0.
3. **The model still holds.** A change to admission order updates `relay/specs/relay.qnt` and
   `npm run spec` passes.
4. **Phones first.** UI under `relay/public/` works at 390px and on a slow network; the big screen
   stays readable from the back of the room.
5. **Tests meant it.** A bug fix carries a test that fails without the fix; no assertion was
   weakened to pass.

Report each finding as `file:line`, what breaks, and for whom (phone, presenter, big screen).
