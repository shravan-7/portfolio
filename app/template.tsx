import { ViewTransition } from "react";

// Remounts on every navigation, so each page's parts rise in as it arrives
// (see Arrival in app/globals.css). The boundary makes a page change a view
// transition: the page being left fades out as the new one fades in.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div className="enter">{children}</div>
    </ViewTransition>
  );
}
