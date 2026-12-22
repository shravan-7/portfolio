---
title: Shelf-layout renderer
year: "2025"
# Position in the timeline: lower numbers come first.
order: 6
when: Feb to Apr 2025
place: Interas Labs
role: Most of the frontend, in a team of four
short: A canvas you can zoom, pan and measure, drawn to scale.
summary: A viewer that draws a store’s fixtures, shelves and products to scale on a 2D canvas, the way they were recorded.
points:
  - "Set up the app and wrote most of its rendering and interaction code, about four fifths of the frontend."
  - "Wrote the viewport: zoom that stays on the point under the cursor, nothing drawn that’s off screen, and sharp lines on high-density screens."
  - "Kept small products easy to click at any zoom, with box selection, double-click to zoom in, keyboard control, and measuring in inches, centimetres or pixels."
  - "Stopped busy shelves flickering by caching product images, and replaced an early canvas library and state store with plain Canvas 2D, removing about 3,000 lines."
stack: [Angular 19, TypeScript, HTML Canvas, RxJS, Docker, nginx]
# What came of it, in one line under the row on the home page.
outcome: "Shelves drawn to scale, with small products still easy to click at any zoom."
---
