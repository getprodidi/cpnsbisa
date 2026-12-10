const COMMON_DOMAIN_TYPOS: Record<string, string> = {
  "gmai.com": "gmail.com",
  "gmial.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gmal.com": "gmail.com",
  "gnail.com": "gmail.com",
  "gimail.com": "gmail.com",
  "gmaill.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.con": "gmail.com",
  "gmail.cm": "gmail.com",
  "gmail.om": "gmail.com",
  "gmail.cmo": "gmail.com",
  "yaho.com": "yahoo.com",
  "yhoo.com": "yahoo.com",
  "yahooo.com": "yahoo.com",
  "yahoo.co": "yahoo.com",
  "yahoo.con": "yahoo.com",
  "yaho.co.id": "yahoo.co.id",
  "hotmial.com": "hotmail.com",
  "hotmal.com": "hotmail.com",
  "hotmail.con": "hotmail.com",
  "outlok.com": "outlook.com",
  "outllok.com": "outlook.com",
  "iclod.com": "icloud.com",
  "icoud.com": "icloud.com",
};

/**
 * Returns a suggested corrected email address when a common domain typo is detected,
 * or null if the domain looks normal.
 */
export function suggestEmailTypo(rawEmail: string): string | null {
  const trimmed = rawEmail.trim();
  const atIdx = trimmed.indexOf("@");
  if (atIdx <= 0 || atIdx !== trimmed.lastIndexOf("@")) return null;
  const local = trimmed.slice(0, atIdx);
  const domain = trimmed.slice(atIdx + 1).toLowerCase();
  const fixedDomain = COMMON_DOMAIN_TYPOS[domain];
  if (!fixedDomain) return null;
  return `${local}@${fixedDomain}`;
}
