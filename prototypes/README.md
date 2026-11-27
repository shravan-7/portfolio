# Prototypes

Two design directions for the home page that weren't chosen, kept for
reference. They are outside `app/`, so Next.js gives them no route and they are
never built or deployed. TypeScript and ESLint skip this folder too, so changes
elsewhere in the site won't be held up by it.

- `manual/`: the home page as the manual of a well-made 1960s appliance. A line
  drawing with numbered callouts whose keys open the stories, and one green key
  that writes to me.
- `board/`: the home page as a system-design whiteboard, Excalidraw-style. Each
  box opens the story where that part was built, with sticky notes for the
  margin notes.

`LabSwitch.tsx` and `lab.css` are the bar that switched between them.

To look at one again, copy this folder into the app for a moment and run the
dev server, then delete the copy:

```sh
cp -r prototypes app/lab
npm run dev        # then open /lab/manual or /lab/board
rm -r app/lab
```

They were written against the site's code as of November 2026, so a copy may
need small fixes if the components they import have changed since.
