import HomePage from "../home-page";
import LocalBusiness from "../local-business";
import { HOME_LANGUAGES, pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/es",
  "Diseño de Sitios Web en Salt Lake County, UT | Surface Growth Advisor",
  "Sitios web y SEO local para talleres de encimeras, pisos y remodelación en el condado de Salt Lake, Utah. En español e inglés. Reserve una llamada gratis.",
  { locale: "es_US", languages: HOME_LANGUAGES }
);

export default function Page() {
  return (
    <>
      <LocalBusiness />
      <HomePage />
    </>
  );
}
