/**
 * Public business number used by the Call and Text buttons.
 * Set NEXT_PUBLIC_BUSINESS_PHONE in .env.production (US number, any format).
 * While it is empty or invalid the buttons are hidden, so a broken link never ships.
 */
function toE164(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return null;
}

export const BUSINESS_PHONE = toE164(process.env.NEXT_PUBLIC_BUSINESS_PHONE || "");

/** e.g. (555) 555-0100 */
export const BUSINESS_PHONE_LABEL = BUSINESS_PHONE
  ? `(${BUSINESS_PHONE.slice(2, 5)}) ${BUSINESS_PHONE.slice(5, 8)}-${BUSINESS_PHONE.slice(8)}`
  : null;
