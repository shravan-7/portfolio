---
title: Sample project C
summary: One sentence on what this product is and who uses it.
year: 2023
role: Your role
# Lower numbers come first. The first three appear on the home page.
order: 3
stack: [Tool one, Tool two, Tool three]
# What you built in each layer. Leave a layer empty if it was not your part;
# the page shows it as not yours rather than hiding it.
built:
  interface: What you built in the interface.
  api: What you built in the API.
  data: What you built in the data layer.
  infra: What you built in infrastructure.
# The main screenshot. Put the file in public/projects/ and describe what it
# shows in alt. Delete these four lines to leave the slot out.
image:
  src: /projects/sample-screenshot.svg
  alt: Placeholder screenshot. Replace with a real one and describe what it shows.
  caption: A caption saying what the screenshot shows.
liveUrl:
repoUrl:
---

## The problem

Two or three sentences on the problem: who had it, why it mattered, and what made it hard.

## How it works

A paragraph on the shape of the system: the main parts, how a request moves through them, and the one decision that mattered most. A diagram helps here. Put the file in `public/projects/` and write the caption in quotes after the path.

![Placeholder diagram. Replace with a real one and describe what it shows.](/projects/sample-diagram.svg "A caption saying what the diagram shows.")

Show a short excerpt of code you are proud of, and say in a sentence why it is written the way it is.

```ts
// Replace this with a real excerpt from the project.
export async function handler(request: Request) {
  const input = await request.json();
  return Response.json({ received: input });
}
```

## The outcome

Two or three sentences on what happened after it shipped. Use a number only if you have a real one.

## What I would do differently

One or two honest sentences on what you learned and what you would change with what you know now.
