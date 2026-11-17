---
title: Kantrix
summary: A minimalist Kanban board to plan, track and complete tasks, rebuilt from a single-user browser app into a multi-user, real-time platform.
year: 2025
role: Solo developer
# Lower numbers come first. The first three appear on the home page.
order: 3
stack: [Nuxt 3, Vue.js, TypeScript, Python, FastAPI, PostgreSQL, Redis, Docker]
# What you built in each layer. Leave a layer empty if it was not your part.
built:
  interface: A Nuxt 3 and TypeScript board with drag and drop, keyboard shortcuts, Pinia state and live updates over Socket.IO.
  api: A FastAPI service with endpoints for authentication, workspaces, lanes, tasks, categories and activity, plus a WebSocket layer.
  data: PostgreSQL models for users, workspaces, lanes, tasks, categories and activity, with Alembic migrations.
  infra: Dockerfiles for the frontend and backend, and a Docker Compose setup for PostgreSQL and Redis.
# The main screenshot. This one is a placeholder: put the real file in
# public/projects/, point src at it and describe it in alt.
image:
  src: /projects/kantrix.svg
  alt: Placeholder for a screenshot of Kantrix.
liveUrl:
repoUrl: https://github.com/shravan-7/Kantrix
---

## What it does

Kantrix is a Kanban board with three columns: To Do, In Progress and Done. Tasks carry a description, a due date, a priority and a colour-coded category, and you move them between columns by dragging.

## Where it started

The first version was a single-user app written in plain HTML, CSS and JavaScript. It stored everything in the browser's local storage, so a board lived on one device and belonged to one person.

## The rebuild

I rewrote it as a full-stack application so that several people can work on the same board at once.

- **Frontend:** Nuxt 3 with Vue 3 and TypeScript, Pinia for state, and a Socket.IO client for live updates.
- **Backend:** FastAPI with SQLAlchemy models and Alembic migrations, token-based authentication, and a WebSocket connection manager that pushes changes to everyone on a board.
- **Data and services:** PostgreSQL for storage and Redis alongside it, both started with Docker Compose.

Boards now belong to workspaces, and an activity record tracks what changed.
