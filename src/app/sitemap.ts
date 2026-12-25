import { url } from "@/config/site";
import { destinations } from "@/data/destinations";
import { articles } from "@/data/articles";
export default function sitemap() {
  return [
    "",
    "/destinations",
    "/experiences",
    "/explore",
    "/journal",
    "/plan-trip",
    "/about",
    "/contact",
    ...destinations.map((d) => "/destinations/" + d.slug),
    ...articles.map((a) => "/journal/" + a.slug),
  ].map((path) => ({ url: url + path }));
}
