import { site } from "@/content/site";

export const GET = () => new Response(`User-Agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
