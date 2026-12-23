import HomePage from "./home-page";
import LocalBusiness from "./local-business";
import { HOME_LANGUAGES, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/",
  "Website Design in Salt Lake County, UT | Surface Growth Advisor",
  "Websites and local SEO for countertop, flooring and remodeling shops in Salt Lake County, Utah. In English and Spanish. Book a free 30-minute call.",
  { languages: HOME_LANGUAGES }
);

export default function Page() {
  return (
    <>
      <LocalBusiness />
      <HomePage />
    </>
  );
}
