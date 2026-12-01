# Prototypes

Two design directions for the home page that weren't chosen, kept for
reference. They are outside `src/`, so they are never built or deployed. TypeScript and ESLint skip this folder too, so changes
elsewhere in the site won't be held up by it.

- `manual/`: the home page as the manual of a well-made 1960s appliance. A line
  drawing with numbered callouts whose keys open the stories, and one green key
  that writes to me.
- `board/`: the home page as a system-design whiteboard, Excalidraw-style. Each
  box opens the story where that part was built, with sticky notes for the
  margin notes.

`LabSwitch.tsx` and `lab.css` are the bar that switched between them.

They are React pages from when the site was built with Next.js. To look at
one again, check out that version of the site in a separate folder, copy
this folder into its app for a moment and run its dev server:

```sh
git worktree add ../portfolio-next a96ede5
cd ../portfolio-next && npm install
cp -r prototypes app/lab
npm run dev        # then open /lab/manual or /lab/board
```

Remove the folder afterwards with `git worktree remove ../portfolio-next`.
