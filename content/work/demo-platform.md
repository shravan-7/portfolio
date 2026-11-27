---
title: One server for every demo agent
year: "2026"
# Position in the timeline: lower numbers come first.
order: 3
when: Sep to Nov 2026
place: Interas Labs
role: Platform
short: One server that builds, ships and serves every demo agent.
summary: A shared platform where each demo agent is a folder with one manifest. Merging to main builds it, ships it and serves it on its own HTTPS address.
points:
  - "Pull requests build and test but never deploy. Deploys are health-checked and roll back with one command."
  - "No long-lived cloud credentials anywhere: GitHub reaches AWS through OIDC, and the server uses its own role."
  - "A synthetic data generator that gives the same data every time from the same seed, so a demo can be reset in one command."
stack: [Docker, nginx, GitHub Actions, AWS ECR, SSM, IAM, Python]
---
