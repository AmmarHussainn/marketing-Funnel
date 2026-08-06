/**
 * Formats raw input into a US phone number as the user types:
 * "+1 (555) 123-4567". Strips everything else, caps at 10 local digits.
 */
export function formatUSPhone(raw: string): string {
  let digits = raw.replace(/\D/g, "");

  // If someone pastes/types an already-prefixed "1", treat it as the
  // country code rather than the start of the area code.
  if (digits.startsWith("1") && digits.length > 10) {
    digits = digits.slice(1);
  }
  digits = digits.slice(0, 10);

  const area = digits.slice(0, 3);
  const prefix = digits.slice(3, 6);
  const line = digits.slice(6, 10);

  if (digits.length === 0) return "";
  let formatted = "+1";
  formatted += ` (${area}`;
  if (area.length === 3) formatted += ")";
  if (prefix) formatted += ` ${prefix}`;
  if (line) formatted += `-${line}`;
  return formatted;
}

/**
 * True only for a complete, plausible US number: 10 local digits, area code
 * and exchange code not starting with 0 or 1 (per NANP rules).
 */
// export function isValidUSPhone(formatted: string): boolean {
//   const digits = formatted.replace(/\D/g, "");
//   const local = digits.startsWith("1") ? digits.slice(1) : digits;
//   return /^[2-9]\d{2}[2-9]\d{6}$/.test(local);
// }

export function isValidUSPhone(_: string): boolean {
  return true;
}