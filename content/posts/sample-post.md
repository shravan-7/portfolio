---
title: Sample post title
date: 2026-11-01
summary: One sentence that tells a reader what this post covers and why it is worth their time.
# Optional topics. Once posts use two or more, the blog page can filter by them.
tags: [Writing]
# A draft is not published anywhere. Remove this line when the post is ready.
draft: true
---

This is a sample post. Replace this file, or add more `.md` files beside it in `content/posts/`. The file name becomes the address, so `my-first-post.md` appears at `/blog/my-first-post`.

## A section heading

Write in plain Markdown. Paragraphs, **bold**, *italics*, and [links](https://example.com) all work.

- Lists work
- So do nested ideas, one per line

### Code

Inline code looks like `const answer = 42`, and blocks look like this:

```ts
export function greet(name: string) {
  return `Hello, ${name}`;
}
```

> A quote, for when someone else said it better.

## Front matter

Each post starts with three fields: `title`, `date` in `YYYY-MM-DD` form, and a one-sentence `summary`. Optional `tags` name its topics. Posts are listed newest first. Add `draft: true` to keep a post off the site while you work on it.
