import type { Metadata } from "next";

// Still reachable by direct link, but kept out of search results.
export const metadata: Metadata = { robots: { index: false } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
