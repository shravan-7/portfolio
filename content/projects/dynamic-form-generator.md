---
title: Dynamic Form Generator
summary: A web application for creating, managing and submitting college forms from reusable templates, with real-time validation.
year: 2023
role: Co-developer, in a team of two
# Lower numbers come first. The first three appear on the home page.
order: 6
stack: [CodeIgniter, PHP, MongoDB, JavaScript, Bootstrap]
# What you built in each layer. Leave a layer empty if it was not your part.
built:
  interface: Form builder and form pages in JavaScript and Bootstrap, with real-time validation and a dashboard of submissions.
  api: A CodeIgniter application for accounts, form templates, form generation and submissions.
  data: MongoDB collections for users, form templates and submitted forms.
  infra:
# To add a main screenshot, put the file in public/projects/ and add:
# image:
#   src: /projects/file-name.png
#   alt: What the screenshot shows.
#   caption: An optional caption.
liveUrl:
repoUrl: https://github.com/shravan-7/MongoDB-Form-generator
---

## What it does

The application handles the forms a college needs. Staff define a form once as a template, then generate working forms from it and collect the submissions.

## Features

- **Accounts:** people register, log in and manage their profile.
- **Form templates:** create, update and delete templates, choosing the field types, labels and validation rules.
- **Dynamic forms:** a form is generated from the chosen template and shows the fields that template defines.
- **Submissions:** forms are validated as they are filled in, which cuts down on submission errors, and the submitted data is stored.
- **Dashboard:** each person can see the forms they have submitted and edit them.

## How it is built

The application runs on PHP CodeIgniter with MongoDB as the database. The pages use HTML, CSS, JavaScript and Bootstrap. I built it together with a teammate, and my focus was an interface that makes building a form and filling one in feel straightforward.
