# Design contract

Written with the **UI Finish-Gate Reviewer** and **Persona Walkthrough** agents from
[msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) (browsable in the
Agency Agents desktop app, v0.3.3) as the review checklist.

**User + job:** a recruiter, hiring engineer or founder deciding in under a minute whether
Muhammad can ship AI that works in production, then how to reach him.

**First-read object:** the hero: one claim, Muhammad's photo, two buttons. Nothing else
competes on the first screen.

**Primary action:** open the work, or get in touch. The resume PDF is in the nav on every page.

**Density:** spacious headlines, dense evidence. Case studies show the mechanism (migration
gates, the pipeline, the cost per article), not screenshots of marketing.

**Hierarchy:** split across pages so no screen is a wall of text.
Home (claim, numbers, three doors) · Work (two case cards, filterable accordion of the rest) ·
Case pages (tabs: one idea per tab) · About (photo, short bio, tabs) · Contact.

**Interaction model:** page curtain on navigation that names the destination, sliding nav pill,
mobile menu that wipes open and closed, tabs that slide in the direction you move, accordions
that open one at a time, filter chips that animate. Everything respects
`prefers-reduced-motion`.

**Visual system:** the site's original palette: navy ink `#0A1929` on cool white `#FAFBFD`,
blue `#0055FF` only for things you can act on or the one emphasised word, deep navy `#001E5C`
for dark panels, sky `#66B2FF` as the accent on navy. Instrument Serif for voice, Geist for
reading, Geist Mono for data. Green, amber and grey mean live, building and archived.

**Forbidden defaults:** glass blobs and gradient orbs, skill-percentage bars, logo marquees,
equal-weight card grids, scroll-jacked empty sections, "passionate developer" copy, any number
that cannot be defended in an interview.

**Finish evidence:** `npm run lint` and `npm run build` clean; every page and tab checked at
1440px and 390px; no console errors.

## Content rules

- Every claim lives in `app/data.ts`. Change it there, not in components.
- No em dashes in copy.
- Status words are fixed: `live`, `beta`, `building`, `done`, `archived`.
