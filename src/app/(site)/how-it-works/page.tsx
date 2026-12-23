"use client";

import { homeContent } from "../home-content";
import { useLang } from "../lang-context";

export default function HowItWorksPage() {
  const { lang } = useLang();
  const t = homeContent[lang];

  return (
    <section id="process">
      <div className="process-inner">
        <div className="eyebrow reveal">{t["proc-eyebrow"]}</div>
        <h1 className="page-title reveal">{t["proc-h2"]}</h1>
        <div className="process-steps">
          {[1, 2, 3, 4].map((n) => (
            <div className="process-step reveal" key={n}>
              <div className="step-num">{n}</div>
              <div className="step-content">
                <h3>{t[`pr${n}h`]}</h3>
                <p>{t[`pr${n}p`]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
