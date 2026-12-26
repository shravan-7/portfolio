import { site } from "@/content/site";
import { ogImage } from "@/lib/og";

// The home page's link preview, and every page's that has none of its own.
export const GET = () => ogImage({ title: site.headline, note: site.currently, comesApart: true });
