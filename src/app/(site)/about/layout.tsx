import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/about",
  "About David | Bilingual Website Designer in Salt Lake County",
  "David spent 10 years in the surface industry and now builds websites for countertop, flooring and remodeling shops in Salt Lake County, Utah."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
