export const url =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:3000");
export const socials = {
  Instagram: process.env.NEXT_PUBLIC_INSTAGRAM,
  Pinterest: process.env.NEXT_PUBLIC_PINTEREST,
};
export const links = [
  "Destinations",
  "Experiences",
  "Explore",
  "Journal",
  "About",
];
