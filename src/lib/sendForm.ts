/**
 * Sends a form's fields by email, to the address set as `enquiryEmail` in src/data/site.ts.
 * Used by the enquiry, quick enquiry, checkout and testimonial forms.
 */
import { site } from "../data/site";

const endpoint = site.formEndpoint || `https://formsubmit.co/ajax/${site.enquiryEmail}`;

export type SendResult = { ok: true } | { ok: false; message: string };

export async function sendForm(subject: string, fields: Record<string, string>): Promise<SendResult> {
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: subject,
        _template: "table",
        _captcha: "false",
        ...(fields.email ? { _replyto: fields.email } : {}),
        ...fields,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === "false" || data.success === false) {
      return { ok: false, message: data.message || "Sorry, that didn’t go through." };
    }
    return { ok: true };
  } catch {
    return { ok: false, message: "Sorry, we couldn’t reach the server. Please check your internet connection." };
  }
}
