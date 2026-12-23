"use client";

import Link from "next/link";
import { homeContent } from "./home-content";
import { useLang } from "./lang-context";
import ContactButtons from "@/components/ContactButtons";
import BookingWidget from "@/components/BookingWidget";
import { work } from "@/lib/work";

export default function HomePage() {
  const { lang } = useLang();

  const t = homeContent[lang];
  const shown = work.filter((w) => w.show);

  return (
    <>
      {/* HERO */}
      <section id="hero">
        <div className="hero-inner">
          <div className="hero-eyebrow">{t["hero-eyebrow"]}</div>
          <h1 dangerouslySetInnerHTML={{ __html: t["hero-h1"] }} />
          <p className="hero-sub">{t["hero-sub"]}</p>
          <div className="hero-actions">
            <Link href="/audit" className="btn-gold">
              {t["hero-btn1"]}
            </Link>
            <a href="#work" className="btn-ghost">
              {t["hero-btn2"]}
            </a>
            <ContactButtons lang={lang} onDark />
          </div>
          <div className="hero-stats">
            <div>
              <div className="stat-num">10</div>
              <div className="stat-lbl">{t.stat1}</div>
            </div>
            <div>
              <div className="stat-num">2</div>
              <div className="stat-lbl">{t.stat2}</div>
            </div>
            <div>
              <div className="stat-num">5 min</div>
              <div className="stat-lbl">{t.stat3}</div>
            </div>
            <div>
              <div className="stat-num">30 min</div>
              <div className="stat-lbl">{t.stat4}</div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR WORK */}
      <section id="work">
        <div className="section-inner">
          <div className="eyebrow reveal">{t["work-eyebrow"]}</div>
          <h2 className="reveal">{t["work-h2"]}</h2>
          <p className="section-lead reveal">{t["work-lead"]}</p>
          <div className="work-grid">
            {shown.map((w) => {
              const q = w.quote[lang];
              return (
                <article className="work-card reveal" key={w.name}>
                  <a href={w.url} target="_blank" rel="noopener noreferrer" className="work-shot" aria-label={w.name}>
                    {w.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={w.image} alt={w.name} />
                    ) : (
                      <div className="work-ph">
                        <span>{w.name}</span>
                        <small>{t["work-preview"]}</small>
                      </div>
                    )}
                  </a>
                  <div className="work-body">
                    <h3>{w.name}</h3>
                    <div className="work-tags">
                      {w.tags[lang].map((x) => (
                        <span key={x}>{x}</span>
                      ))}
                    </div>
                    <p>{w.blurb[lang]}</p>
                    {q && (
                      <blockquote>
                        “{q}”<cite>{w.quote.by}</cite>
                      </blockquote>
                    )}
                    <a className="work-more" href={w.url} target="_blank" rel="noopener noreferrer">
                      {t["work-visit"]} →
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section id="offer">
        <div className="section-inner">
          <div className="eyebrow reveal">{t["offer-eyebrow"]}</div>
          <h2 className="reveal">{t["offer-h2"]}</h2>
          <div className="offer-grid">
            <div className="offer-card reveal">
              <h3>{t["build-h"]}</h3>
              <p>{t["build-p"]}</p>
              <ul>
                {t["build-l"].split("|").map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="offer-card reveal">
              <h3>{t["grow-h"]}</h3>
              <p>{t["grow-p"]}</p>
              <ul>
                {t["grow-l"].split("|").map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="offer-note reveal">{t["offer-note"]}</p>
        </div>
      </section>

      {/* WHO I HELP */}
      <section id="who">
        <div className="section-inner">
          <div className="eyebrow reveal">{t["who-eyebrow"]}</div>
          <h2 className="reveal">{t["who-h2"]}</h2>
          <p className="section-lead reveal">{t["who-lead"]}</p>
          <div className="who-grid">
            <div className="who-card reveal">
              <div className="who-icon">🪨</div>
              <h3>{t.w1h}</h3>
              <p>{t.w1p}</p>
            </div>
            <div className="who-card reveal">
              <div className="who-icon">🏠</div>
              <h3>{t.w2h}</h3>
              <p>{t.w2p}</p>
            </div>
            <div className="who-card reveal">
              <div className="who-icon">🔨</div>
              <h3>{t.w3h}</h3>
              <p>{t.w3p}</p>
            </div>
            <div className="who-card reveal">
              <div className="who-icon">🌎</div>
              <h3>{t.w4h}</h3>
              <p>{t.w4p}</p>
            </div>
          </div>
        </div>
      </section>

      {/* BILINGUAL */}
      <section id="bilingual">
        <h2>{t["bil-h2"]}</h2>
        <p>{t["bil-p"]}</p>
        <Link href="/audit" className="btn-bilingual">
          {t["bil-btn"]}
        </Link>
      </section>

      {/* AUDIT CTA */}
      <section id="audit-cta">
        <div className="audit-cta-inner">
          <div className="eyebrow reveal">{t["acta-eyebrow"]}</div>
          <h2 className="reveal">{t["acta-h2"]}</h2>
          <p className="reveal">{t["acta-p"]}</p>
          <div className="audit-cta-btns reveal">
            <Link href="/audit" className="btn-dark">
              {t["acta-btn1"]}
            </Link>
            <Link href="/audit?lang=es" className="btn-outline">
              {t["acta-btn2"]}
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="contact-inner">
          <div className="contact-left">
            <div className="eyebrow">{t["con-eyebrow"]}</div>
            <h2>{t["con-h2"]}</h2>
            <p>{t["con-p"]}</p>
            <div className="contact-detail">
              <div className="contact-detail-icon">◈</div>
              <div className="contact-detail-text">
                <b>{t.cd1b}</b>
                <span>{t.cd1t}</span>
              </div>
            </div>
            <div className="contact-detail">
              <div className="contact-detail-icon">◈</div>
              <div className="contact-detail-text">
                <b>{t.cd2b}</b>
                <span>{t.cd2t}</span>
              </div>
            </div>
            <div className="contact-detail">
              <div className="contact-detail-icon">◈</div>
              <div className="contact-detail-text">
                <b>{t.cd3b}</b>
                <span>{t.cd3t}</span>
              </div>
            </div>
            <div className="contact-detail">
              <div className="contact-detail-icon">◈</div>
              <div className="contact-detail-text">
                <b>{t.cd4b}</b>
                <span>{t.cd4t}</span>
              </div>
            </div>
          </div>
          <BookingWidget lang={lang} />
        </div>
      </section>
    </>
  );
}
