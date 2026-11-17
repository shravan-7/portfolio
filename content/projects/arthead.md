---
title: Arthead
summary: A web platform that helps record labels and independent artists manage releases, artist profiles, contracts and industry contacts.
year: 2024
role: Intern, Ardelis Technologies
# Lower numbers come first. The first three appear on the home page.
order: 2
stack: [Python, Flask, Vue.js, PostgreSQL]
# What you built in each layer. Leave a layer empty if it was not your part.
built:
  interface: Vue.js screens for music releases, artist profiles and industry contacts.
  api: A RESTful Flask API for artist and release data, with contract generation and secure file upload.
  data: PostgreSQL storage for releases, artists and contacts.
  infra: Deployment and environment setup for the platform.
# The main screenshot. This one is a placeholder: put the real file in
# public/projects/, point src at it and describe it in alt.
image:
  src: /projects/arthead.svg
  alt: Placeholder for a screenshot of Arthead.
liveUrl:
repoUrl:
---

## What it does

Record labels and independent artists spend a lot of time on administration. Arthead brings that work into one place: music releases, artist profiles and industry contacts are all managed from the same platform.

## What I worked on

I developed the platform with Flask, Vue.js and PostgreSQL during my internship at Ardelis Technologies.

- **Contract generation and secure file upload.** Artists and managers can produce legal documents and store release materials without leaving the platform.
- **A RESTful API.** It manages artist and release details and makes them easy to track.
