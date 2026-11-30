// Remounts on every navigation, so each page's parts rise in as it arrives
// (see Arrival in app/globals.css).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="enter">{children}</div>;
}
