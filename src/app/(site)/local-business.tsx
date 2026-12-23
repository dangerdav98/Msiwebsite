import { BUSINESS_PHONE } from "@/lib/contact";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

/** Tells search engines who the business is and where it works. Only include facts shown on the site. */
export default function LocalBusiness() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    url: SITE_URL,
    telephone: BUSINESS_PHONE || undefined,
    description: "Website design, local SEO and website care for countertop, flooring and remodeling shops.",
    address: { "@type": "PostalAddress", addressRegion: "UT", addressCountry: "US" },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Salt Lake County, Utah" },
      { "@type": "Country", name: "United States" },
    ],
    knowsLanguage: ["en", "es"],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
