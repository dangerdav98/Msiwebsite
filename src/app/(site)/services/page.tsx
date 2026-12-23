"use client";

import { homeContent } from "../home-content";
import { useLang } from "../lang-context";

export default function ServicesPage() {
  const { lang } = useLang();
  const t = homeContent[lang];

  return (
    <section id="services">
      <div className="section-inner">
        <div className="eyebrow reveal">{t["svc-eyebrow"]}</div>
        <h1 className="page-title reveal">{t["svc-h2"]}</h1>
        <p className="section-lead reveal">{t["svc-lead"]}</p>
        <div className="services-grid">
          {["s1", "s2", "s3", "s4"].map((s, i) => (
            <div className="service-card reveal" key={s}>
              <div className="service-num">0{i + 1}</div>
              <h3>{t[`${s}h`]}</h3>
              <p>{t[`${s}p`]}</p>
              <div className="service-tags">
                {t[`${s}t`].split("|").map((x) => (
                  <span className="tag" key={x}>
                    {x}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
