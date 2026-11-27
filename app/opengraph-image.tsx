import { site } from "@/content/site";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const dynamic = "force-static";

export const alt = `${site.name}, ${site.role.toLowerCase()}: ${site.headline}`;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ title: site.headline, note: site.currently });
}
