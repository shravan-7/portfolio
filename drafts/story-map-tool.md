# Twenty levels deep

**Enterprise map and data tool · Interas Labs · Apr 2025 to Aug 2026**
**My part:** main frontend contributor (about 490 of my commits), plus some
of the Java APIs and the deploy pipeline
**Stack:** Angular 19, TypeScript, RxJS, PrimeNG, AG Grid, Mapbox GL, D3, Java,
JAX-RS, Hibernate, PostgreSQL, Docker, GitHub Actions

> **Margin note:** names and data left out. The bugs are all real.

## The problem

Analysts build nested regions out of thousands of small areas. Areas roll up
into districts, districts into larger regions, and so on. They check the result
on a map and in very large tables, take it through review, and send it off for
processing.

That makes it a tool people sit in all day, with deep trees, wide tables and
many steps. A small bug in a tool like that costs someone an afternoon.

## What I built

- **The region workflow.** Most of the main screens: the map, the trees that
  roll areas up into regions, and the review steps.
- **File import that checks everything first.** Drag in a CSV or Excel file and
  it checks the format, finds areas that appear in two places, and catches
  conflicts in the hierarchy before anything is saved.
- **Long jobs that don't freeze the screen.** Heavy calculations run as
  background jobs. The screen shows that it's working and polls for the
  result, with sensible limits.
- **Six levels to twenty.** The app assumed six levels everywhere: hard-coded
  arrays, comparisons chained field by field, and copy-pasted code for each
  level. I moved it to one shared limit of twenty, in phases, so data with six
  or fewer levels behaved exactly as before at every step.
- **Admin screens and the APIs behind them.** I split one huge screen into tabs
  that remember their filters and sorting, and wrote the Java endpoints for
  them: CRUD, schema changes, a bulk import that updates or inserts, and a
  history of changes.
- **Deploys.** Docker and a GitHub Actions pipeline to EC2.

[Diagram: small areas → districts → regions → … → level 20, beside a map
outline with the same regions shaded.]

## What broke

- **A modal trapped by an animation.** After a refactor, dialog backdrops
  covered only part of the screen and were cut off at the table's edge. The
  cause was an entrance animation that left `transform: translateY(0)` on the
  element. It looks like it does nothing, but any transform makes the element
  the containing block for `position: fixed` children, so the backdrop measured
  itself against that box instead of the window. Setting the transform back to
  nothing fixed both symptoms at once, along with the same hidden trap in
  fourteen other places that used the animation.
- **An import that said yes and saved nothing.** The bulk import API returned
  `200 OK` when a required field was blank, but the row was never saved. The
  database rejected it after the response had already gone out. Now missing
  fields are checked up front and come back as `400` with the reason, and seven
  regression tests keep it that way.
- **A config that failed politely.** If the app couldn't load its settings, it
  quietly fell back to a backend address written into the code. With one build
  shipped to several environments, that could point a whole environment at the
  wrong server. Now it stops, shows an error, and lets you retry.

> **Margin note:** the most dangerous bugs are the ones that look like
> success.
