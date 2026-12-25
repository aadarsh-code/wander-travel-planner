import { url } from "@/config/site";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: url + "/sitemap.xml",
  };
}
