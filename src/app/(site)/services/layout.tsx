import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/services",
  "Website Design & Local SEO Services | Salt Lake County, UT",
  "Custom websites, local SEO, Google Business setup and website care for countertop, flooring and remodeling shops in Salt Lake County, Utah."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
