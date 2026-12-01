// Shared pieces for the form emails: HTML escaping and simple layouts with
// inline styles (email clients ignore stylesheets).

import { business } from "@/config/business";

/** Escape user input before it goes inside HTML. Use on EVERY user value. */
export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Escaped text with line breaks kept (for messages). */
function escapeMultiline(value: string) {
  return escapeHtml(value).replace(/\r?\n/g, "<br>");
}

/** Shown to the visitor when their enquiry couldn't be delivered. */
export function sendFailedMessage() {
  const call = business.phone ? ` or call us on ${business.phone}` : "";
  return `Sorry, we couldn't send your details just now. Please try again in a few minutes${call}.`;
}

export type Row =[label: string, value: string | undefined];

const navy = "#0B2D48";
const charcoal = "#263238";

/** Plain-text version: "Label: value" lines. */
export function rowsToText(rows: Row[]) {
  return rows
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
}

/** Email to the business: heading plus a two-column table of the details. */
export function businessEmailHtml(heading: string, rows: Row[]) {
  const body = rows
    .filter(([, value]) => value)
    .map(
      ([label, value]) => `
        <tr>
          <th align="left" valign="top" style="padding:10px 16px 10px 0;border-bottom:1px solid #E3E8EC;color:${navy};font-weight:600;white-space:nowrap;">${escapeHtml(label)}</th>
          <td valign="top" style="padding:10px 0;border-bottom:1px solid #E3E8EC;color:${charcoal};">${escapeMultiline(value!)}</td>
        </tr>`,
    )
    .join("");

  return `<!doctype html>
<html><body style="margin:0;padding:24px;background:#F4F7F9;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;">
  <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border-radius:12px;padding:28px;">
    <h1 style="margin:0 0 20px;font-size:20px;color:${navy};">${escapeHtml(heading)}</h1>
    <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;">${body}</table>
    <p style="margin:24px 0 0;font-size:13px;color:#5F6B72;">Reply to this email to answer the customer directly.</p>
  </div>
</body></html>`;
}

/** Customer confirmation: short paragraphs plus a signature. */
export function customerEmail(firstName: string, paragraphs: string[]) {
  const greeting = `Hi ${firstName},`;
  const signature = `Kind regards,\nAlejandra & Yhonn\n${business.name}${business.phone ? `\n${business.phone}` : ""}`;

  const text = [greeting, ...paragraphs, signature].join("\n\n");

  const html = `<!doctype html>
<html><body style="margin:0;padding:24px;background:#F4F7F9;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:${charcoal};">
  <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border-radius:12px;padding:28px;">
    <p style="margin:0 0 16px;">${escapeHtml(greeting)}</p>
    ${paragraphs.map((paragraph) => `<p style="margin:0 0 16px;">${escapeHtml(paragraph)}</p>`).join("")}
    <p style="margin:24px 0 0;">${escapeMultiline(signature).replace(business.name, `<strong style="color:${navy};">${escapeHtml(business.name)}</strong>`)}</p>
  </div>
</body></html>`;

  return { text, html };
}
