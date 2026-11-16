// Remounts on every navigation, so each page fades in as it arrives.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="enter">{children}</div>;
}
