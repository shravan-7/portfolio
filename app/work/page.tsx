import type { Metadata } from "next";
import { site } from "@/content/site";
import { getWork } from "@/lib/work";
import { Closing } from "@/components/Closing";
import { MarkArrival } from "@/components/MarkArrival";
import { Timeline } from "@/components/Timeline";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Everything Shravan Kumar has built, newest first: AI agent governance, enterprise maps and data, internal platforms and a side project.",
};

export default function WorkPage() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Work</h1>
        <p className="lede">
          Everything since my first production app, newest first, with my side project at the end. Most of it is under NDA, so the titles
          describe the work instead of naming it, and the pictures are diagrams instead of screenshots.
        </p>
      </header>
      <Timeline work={getWork()} />
      <Closing heading="Have something to build?" text={site.offerClose} />
      <MarkArrival />
    </div>
  );
}
