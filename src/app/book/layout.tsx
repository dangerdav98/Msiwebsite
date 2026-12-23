import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/book",
  "Book a Free Website Call | Surface Growth Advisor",
  "Pick a time for a free 30-minute call about your website. Based in Salt Lake County, Utah. English and Spanish."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
