import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/how-it-works",
  "How Your Website Gets Built | Surface Growth Advisor, Utah",
  "From a free 30-minute call to launch: how I build websites for fabricators and surface shops in Salt Lake County, Utah."
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
