# Design contract

Written with the **UI Finish-Gate Reviewer** and **Persona Walkthrough** agents from
[msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) (browsable in the
Agency Agents desktop app, v0.3.3) as the review checklist.

**User + job:** a recruiter, hiring engineer or founder deciding in under a minute whether
Muhammad can ship AI that works in production, then how to reach him.

**Reference:** thefxj.com, for its pacing, scale and motion: a cinematic hero, big uppercase
type with one italic serif word, marquees, scroll-lit text, accordions and a self-drawing timeline.
Recoloured to Muhammad's own palette, not copied.

**First-read object:** the hero: the claim split around Muhammad's photo, a rotating
"I build ___" line with matching chips, and one button to the work.

**Primary action:** view the work, or start a project. The resume PDF is in the menu.

**Hierarchy (home):** hero · tools marquee · scroll-lit statement and count-up numbers ·
selected work with designed previews · services accordion with line drawings · seven-step
process timeline · receipts marquee (real numbers, no invented testimonials) · about with
timeline · call to action · footer with interactive letters. Work, case studies, About and
Contact are separate pages with tabs and accordions so no screen is a wall of text.

**Interaction model:** one-time loading screen per session, inertial scrolling (Lenis), page
curtain that names the destination, sliding nav pill, mobile menu that wipes open and closed.
All of it switches off with `prefers-reduced-motion`.

**Visual system:** dark navy from the original palette: base `#0A1929`, deep `#06101F`, action
blue `#0055FF`, sky `#66B2FF` for the italic accent words. Inter Tight for display and body,
Instrument Serif italic for one word per heading, Geist Mono for labels. Light comes only
from slow blue glows and a faint film grain. Green, amber and grey mean live, building and
archived.

**Forbidden defaults:** skill-percentage bars, invented testimonials or client logos, equal-weight
card grids, "passionate developer" copy, any number that cannot be defended in an interview.

**Finish evidence:** `npm run lint` and `npm run build` clean; every page and tab checked at
1440px and 390px; no console errors.

## Content rules

- Every claim lives in `app/data.ts`. Change it there, not in components.
- No em dashes in copy.
- Status words are fixed: `live`, `beta`, `building`, `done`, `archived`.
