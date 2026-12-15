# Design contract

Written with the **UI Finish-Gate Reviewer** and **Persona Walkthrough** agents from
[msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) (browsable in the
Agency Agents desktop app, v0.3.3) as the review checklist.

**User + job:** a recruiter, hiring engineer or founder deciding in under a minute whether
Muhammad can ship AI that works in production, then how to reach him.

**First-read object:** the status board in the hero. Real systems, each with a real status
(beta, live, building, done, archived) and one hard number.

**Primary action:** open the work, or email. Resume PDF is one click from every scroll position.

**Density:** spacious headlines, dense evidence. Case studies show the mechanism (migration
gates, the pipeline, the cost per article), not screenshots of marketing.

**Hierarchy:** claim, proof numbers, two deep case studies, an index of everything else,
working principles, timeline, contact.

**Interaction model:** one long, scannable page with an active-section nav. Motion only
reveals content or shows a process (migrations merging, articles moving down the pipeline),
and everything respects `prefers-reduced-motion`.

**Visual system:** warm paper and ink, Instrument Serif for voice, Geist for reading, Geist
Mono for data. One signal colour (`#c2410c`). Green, amber and grey mean live, building and
archived everywhere they appear.

**Forbidden defaults:** glass blobs and gradient orbs, skill-percentage bars, logo marquees,
equal-weight card grids, scroll-jacked empty sections, "passionate developer" copy, any number
that cannot be defended in an interview.

**Finish evidence:** `npm run lint` and `npm run build` clean; checked at 1440px and 390px; no
console errors.

## Content rules

- Every claim lives in `app/data.ts`. Change it there, not in components.
- No em dashes in copy.
- Status words are fixed: `live`, `beta`, `building`, `done`, `archived`.
