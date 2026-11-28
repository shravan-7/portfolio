---
title: Enterprise map and data tool
headline: Twenty levels deep
year: 2025–26
# Position in the timeline: lower numbers come first.
order: 5
when: Apr 2025 to Aug 2026
place: Interas Labs
role: Top frontend contributor, plus some of the APIs and the deploys
short: Nested regions up to twenty levels deep, on a map and in very large tables.
summary: Analysts build nested regions out of thousands of small areas, check them on a map and in big tables, and send them off for processing.
points:
  - "Built the app's foundation and most of the region workflow: file import with validation, the trees, review, release checks and background jobs."
  - "Added regions built from ZIP codes and from store lists, and a chart of the whole hierarchy that exports to PowerPoint."
  - "Took the frontend from six levels of hierarchy to twenty without changing how any existing data behaved."
  - "Split a 3,000-line admin screen into seven tabs and a shared table, and wrote the Java APIs behind it."
  - "Replaced five builds, one per environment, with one that reads its settings when it starts."
stack: [Angular 19, TypeScript, RxJS, PrimeNG, AG Grid, Bootstrap, D3, Mapbox GL, Java, JAX-RS, Hibernate, PostgreSQL, Docker, GitHub Actions]
margin: the most dangerous bugs are the ones that look like success.
sketch: tree
# What came of it, in one line under the row on the home page.
outcome: "Six levels of regions to twenty, without changing any existing data."
inShort:
  what: A tool analysts use all day to build nested regions out of thousands of small areas, on a map and in very large tables.
  did: Top frontend contributor, with about 540 commits; the region workflow, file import, review and release checks, plus Java APIs for the admin screens.
  result: The hierarchy went from six levels to twenty without changing how any existing data behaved.
---

## The problem

Analysts build nested regions out of thousands of small areas. Areas roll up into districts, districts into larger regions, and so on. They check the result on a map and in very large tables, take it through review, and send it off for processing.

That makes it a tool people sit in all day, with deep trees, wide tables and many steps. A small bug in a tool like that costs someone an afternoon.

I made more frontend commits than anyone else, about a third of them, and wrote some of the Java APIs and the deploy pipelines: about 540 commits in all, from the first month to the handover.

## What I built

- **The foundation.** I joined in the project's first week and set up much of what everything else stands on: shared state, settings, guards against losing unsaved changes, and the first versions of the region screens. Later came roles, user management, and an error page with retry.
- **The region workflow.** Most of the main screens: the trees that roll areas up into regions, the review steps, and release checks with an escalation path for admins. A teammate built most of the map; I kept it working as the hierarchy grew.
- **Three ways to start a region.** From counties, from ZIP codes, or from a retailer's store list, which fills gaps between levels from the nearest level that has data. Stores added after a region was made can be reconciled into it.
- **A chart of the whole hierarchy.** A D3 tree you can zoom and pan, which exports to PowerPoint, one slide per tree.
- **File import that checks everything first.** Drag in a CSV or Excel file and it checks the format, finds areas that appear in two places, and catches conflicts in the hierarchy before anything is saved.
- **Long jobs that don't freeze the screen.** Heavy calculations run as background jobs. The screen shows that it's working and polls for the result, with sensible limits.
- **Six levels to twenty.** The app assumed six levels everywhere: hard-coded arrays, comparisons chained field by field, and copy-pasted code for each level. I moved the frontend to one shared limit of twenty, in phases, so data with six or fewer levels behaved exactly as before at every step. A teammate made the same change in the backend.
- **Admin screens and the APIs behind them.** A teammate started the admin screen; I took it over. I split a 3,000-line component into a small shell, seven tabs and one shared table that remembers its filters and sorting, and wrote the Java endpoints behind it: CRUD, schema changes, a bulk import of up to 1,000 rows that updates or inserts and points each error back at its row, and a history of changes.
- **Lighter and faster.** Several screens each fetched the same 3,100 county records; now one cache serves them all, with retry. I swapped a scroll-animation library for a small directive of my own and tightened the bundle budget.
- **Deploys.** Docker and GitHub Actions pipelines to EC2 for the frontend and the backend, and one build for every environment, which reads its settings when it starts. For the handover, I wrote the design document and the deployment runbook.

![Small areas roll up into districts, districts into regions, and so on, up to twenty levels. The same regions are shaded on a map beside the tree.](diagram:hierarchy "The same hierarchy twice: as a tree for editing, and on the map for checking.")

## What broke

> margin: the most dangerous bugs are the ones that look like success.

- **A modal trapped by an animation.** After a refactor, dialog backdrops covered only part of the screen and were cut off at the table's edge. The cause was an entrance animation that left `transform: translateY(0)` on the element. It looks like it does nothing, but any transform makes the element the containing block for `position: fixed` children, so the backdrop measured itself against that box instead of the window. Setting the transform back to nothing fixed both symptoms at once, along with the same hidden trap in fourteen other places that used the animation. [The full note](/notes/transform-fixed).
- **An import that said yes and saved nothing.** The bulk import API returned `200 OK` when a required field was blank, but the row was never saved. The database rejected it after the response had already gone out. Now missing fields are checked up front and come back as `400` with the reason, and seven regression tests keep it that way.
- **A config that failed politely.** If the app couldn't load its settings, it quietly fell back to a backend address written into the code. With one build shipped to several environments, that could point a whole environment at the wrong server. Now it stops, shows an error, and lets you retry.
