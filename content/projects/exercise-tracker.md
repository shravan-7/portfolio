---
title: Exercise Tracker
summary: A full-stack app for creating workout routines, tracking completed workouts and seeing progress over time.
year: 2024
role: Solo developer
# Lower numbers come first. The first three appear on the home page.
order: 4
stack: [React, TailwindCSS, Python, Django, Django REST Framework, PostgreSQL, Celery]
# What you built in each layer. Leave a layer empty if it was not your part.
built:
  interface: A responsive React and TailwindCSS interface with a personal dashboard, an exercise library and progress charts, for mobile and desktop.
  api: A Django REST Framework API with user authentication, workout routines and workout tracking.
  data: PostgreSQL storage for users, routines, exercises and completed workouts.
  infra: Frontend and backend deployed on Render.
# The main screenshot. This one is a placeholder: put the real file in
# public/projects/, point src at it and describe it in alt.
image:
  src: /projects/exercise-tracker.svg
  alt: Placeholder for a screenshot of Exercise Tracker.
liveUrl: https://exercise-tracker-frontend-ke24.onrender.com
repoUrl: https://github.com/shravan-7/exercise_tracker
---

## What it does

Exercise Tracker helps people keep a consistent fitness routine. You build your own workout routines, log each workout as you complete it, and watch your progress in charts.

## Features

- **Accounts:** registration, login and profile management, so each person has their own routines and history.
- **Workout routines:** create and manage routines that match how you train.
- **Exercise library:** a set of exercises organized by category, loaded into the database with a management command.
- **Progress charts:** completed workouts shown visually over time.
- **Reminders:** set reminders for upcoming workouts.
- **Responsive layout:** works on phones and desktops.

## How it is built

The repository has two parts. `frontend/` is a React application styled with TailwindCSS that talks to the server through Axios. `backend/` is a Django project that exposes a REST API with Django REST Framework and stores its data in PostgreSQL. Celery handles background work.
