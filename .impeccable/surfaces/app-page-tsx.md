---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/layout.tsx"]
---

# Home page and site shell

Scope: `app/page.tsx` and the shared shell in `app/layout.tsx`; inner pages (`/projects`, `/projects/[slug]`, `/blog`, `/blog/[slug]`, `/about`, `/resume`, `/contact`) inherit this world. Visitor mode: Persuade on the home page; Read on blog posts, project pages, about and résumé.

Audience and job: hiring managers screening for a full-stack / product role. Action: contact the owner. Proof: project pages that state which layers of the stack the owner built. Constraints: profile and project content is real, taken from the owner's résumé and GitHub repositories (`content/site.ts`, `content/projects/`); nothing may be invented. The one sample post in `content/posts/` is a draft and is not published; the Blog link always shows (the owner's call), and the home page's writing section and the RSS link appear only once a post is published.

History: an earlier interactive "live request" opening was built and then removed at the owner's request ("Remove it": "Replace it with a clean, standard professional hero") in favour of a multi-page professional portfolio.

Unresolved: a custom domain (the site is at `csshravankumar.pages.dev`), real project screenshots (placeholders ship until the owner replaces them), and a first real post. The site shows a single project, Vaultly, at the owner's request.

## Direction contract

THESIS: A conventional professional engineering portfolio, played straight at high craft; its one owned idea is that every project states which of the four stack layers the owner built. It refuses the card grid: work and writing are ruled rows.

OWN-WORLD (dark theme; a flat light theme of soft warm white, deep ink and one teal, with no lime, was settled with the owner over several rounds; the site follows the system setting by default, with a Light, Dark and System switch in the footer, see DESIGN.md): Green-black ground (#0A0B0A), hairline rules in dim gray-green, electric lime (#C6FF3D) as the only colour, spent on actions, the current nav item, hover, and built-layer marks. Funnel Display headings, Funnel Sans text, Martian Mono only for code. Filled lime dot for a built layer, hollow ring for one not built.

STORY: The visitor learns who this is and what they do, scans projects and sees range from the layer marks, reads a project or post, and gets in touch.

FIRST VIEWPORT: Sticky header with name, four page links and a Contact button. The owner's name at display size, top left; role and one-sentence pitch beneath; View projects (lime) and Get in touch; location and availability line. The top of the Selected projects rows shows at the fold on desktop.

FORM: seed: none (pinned). "Remove it" / "Replace it with a clean, standard professional hero"; "it should be professional software engineer portfolio website"; "separate dedicated page ... like blogs and other pages"; "Darker, sleeker mood"; "One vivid accent" / "Electric lime".

Signature interaction: a row's rule turns lime and its title gains an arrow on hover and focus. Motion grammar (amended with the owner's approval): colour and short translations, ease-out. The layer dots light in stack order, on arrival for the first list and on scroll for lists below; the nav underline slides between sections; pages fade in; the home hero settles line by line. Reduced motion keeps fades only.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
