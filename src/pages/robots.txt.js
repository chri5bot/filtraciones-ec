import { absolute } from "../../lib/shared.mjs";
export function GET() {
  return new Response(`User-agent: *
Allow: /
Disallow: /api/
Sitemap: ${absolute("/sitemap.xml")}
`);
}
