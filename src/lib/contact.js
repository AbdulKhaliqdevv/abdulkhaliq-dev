// Contact form logic: validation, captcha and the request to the Google Apps Script.
// The script saves each message to a Google Sheet tab (picked from `domain`) and emails it to the site owner.
// A new website address must be added to TABS inside the script before messages from it are accepted.
export const ENDPOINT = "https://script.google.com/macros/s/AKfycbwPYyhj1PMZSwQLhuHok9lv9C3EGkrJIqFhyZwpxrE_VUyv_bCsut7GZEWEQ5__HoJn/exec";

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[A-Za-z]{2,}$/;

export function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (!/^\d{7,15}$/.test(v.phone)) e.phone = "Enter a valid phone number, 7 to 15 digits.";
  if (v.message.trim().length < 10) e.message = "Write at least 10 characters.";
  return e;
}

// Text captcha: stops simple spam bots. It runs in the browser only, so it is not a server-side check.
const CAPTCHA_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // no 0/O, 1/I/L
export function makeCaptcha(length = 5, random = Math.random) {
  return Array.from({ length }, () => CAPTCHA_CHARS[Math.floor(random() * CAPTCHA_CHARS.length)]).join("");
}
export function matchesCaptcha(code, input) {
  return Boolean(code) && String(input ?? "").trim().toUpperCase() === code;
}

// Returns { ok: true } or { ok: false, message }
export async function submitContact(v, fetchImpl = globalThis.fetch, domain = globalThis.location?.hostname) {
  if (Object.keys(validate(v)).length) return { ok: false, message: "Please fix the highlighted fields." };
  if (v.website) return { ok: true }; // a bot filled the hidden field: pretend it worked and send nothing
  try {
    const res = await fetchImpl(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" }, // keeps the request "simple": no CORS preflight
      body: JSON.stringify({ domain, name: v.name.trim(), email: v.email.trim(), phone: v.phone, subject: "Portfolio message", message: v.message.trim() }),
    });
    const data = await res.json().catch(() => null);
    return data?.success ? { ok: true } : { ok: false, message: "Could not send your message. Please try again or email me." };
  } catch {
    return { ok: false, message: "Network problem. Please try again or email me." };
  }
}
