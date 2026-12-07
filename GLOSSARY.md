Ecosystem-wide terms: [Interlace GLOSSARY](https://github.com/ofri-peretz/interlace/blob/main/GLOSSARY.md). This file defines only terms local to workshops.

# Workshops

Live workshops on monitoring and performance, run in one room with Relay.

## Language

**Relay**:
The app every demo measures: the audience's phones, the big screen and the status page.
_Avoid_: The app, the backend

**Room**:
One live session of a workshop. It is closed by default and admits a phone only while the console has it open.
_Avoid_: Session, lobby

**Console**:
The presenter's app (Next.js, `console/`), run on their own laptop, that opens and closes the room.
_Avoid_: Admin, dashboard

**Go live**:
The console action that opens the room.
_Avoid_: Start, publish

**Join code**:
The code a phone needs to enter an open room.
_Avoid_: PIN, password

**Big screen**:
The shared display the room watches while phones play.
_Avoid_: Projector view, slides

**Workshop**:
One talk in the series, such as Signals. A library of workshops follows the room.
_Avoid_: Deck, course

**Scene**:
One step of a workshop in `relay/scenes.mjs`; it may point at a case.
_Avoid_: Slide, page

**Case**:
A real incident or study in `relay/cases.mjs`, told in three beats (what happened, why, the lesson) with an https source. A made-up story is kind `example` and is labelled so on screen.
_Avoid_: Story, anecdote

**Edition**:
A numbered release of the workshop content, such as edition 4.1 (traces).
_Avoid_: Version, season

**Scrub**:
`scripts/scrub.mjs`, which refuses a committed secret.
_Avoid_: Secret scan, lint
