import { CopyCode } from "@/components/CopyCode";

// Rendered Markdown. The HTML comes from our own files in content/.
export function Prose({ html }: { html: string }) {
  return (
    <>
      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
      <CopyCode />
    </>
  );
}
