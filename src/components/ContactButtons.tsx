import "./contact-buttons.css";
import { BUSINESS_PHONE, BUSINESS_PHONE_LABEL } from "@/lib/contact";

interface ContactButtonsProps {
  lang: "en" | "es";
  /** Use on dark backgrounds. */
  onDark?: boolean;
}

export default function ContactButtons({ lang, onDark }: ContactButtonsProps) {
  if (!BUSINESS_PHONE) return null;

  const t =
    lang === "es" ? { call: "Llamar", text: "Enviar Mensaje" } : { call: "Call", text: "Text" };

  return (
    <div className={`contact-buttons ${onDark ? "on-dark" : ""}`}>
      <a href={`tel:${BUSINESS_PHONE}`} className="contact-btn primary" aria-label={`${t.call} ${BUSINESS_PHONE_LABEL}`}>
        {t.call}
      </a>
      <a href={`sms:${BUSINESS_PHONE}`} className="contact-btn" aria-label={`${t.text} ${BUSINESS_PHONE_LABEL}`}>
        {t.text}
      </a>
    </div>
  );
}
