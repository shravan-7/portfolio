// What shaped how I build: books, papers, talks, posts and bugs that changed
// how I work, each with a line on why. Newest influence first, or in any
// order that reads well. `href` is optional.
//
// The one entry below is a sample from my own work; replace it, and add the
// rest, when the list is ready. Until there are a few, one entry reads as a
// page left unfinished: nothing links to /shaped, and search engines are
// asked to leave it out.

export type Shaped = {
  kind: "Book" | "Paper" | "Talk" | "Post" | "Bug";
  title: string;
  by?: string;
  href?: string;
  why: string;
};

export const shaped: Shaped[] = [
  {
    kind: "Bug",
    title: "KMS won’t sign more than 4\u00a0KB",
    by: "my own, on a live AWS run",
    href: "/notes/kms-4kb",
    why: "Every mocked test passed, and the first real run made an audit pack nobody had signed. It’s why I don’t call a change done until it has run against the real thing.",
  },
];

export const shapedIsReady = shaped.length >= 3;
