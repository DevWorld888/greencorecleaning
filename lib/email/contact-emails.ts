// Emails sent when the contact form is submitted: the message to the business,
// and a short confirmation to the customer.

import type { ContactMessage } from "@/lib/contact-validation";
import { businessEmailHtml, customerEmail, rowsToText, type Row } from "./layout";
import { sendToBusiness, sendToCustomer } from "./transport";

export async function sendContactEmails(contact: ContactMessage) {
  const rows: Row[] = [
    ["Name", contact.name],
    ["Email", contact.email],
    ["Phone", contact.phone],
    ["Message", contact.message],
  ];

  const heading = "New message from the website";

  // To the business: if this fails, the caller tells the customer.
  await sendToBusiness({
    replyTo: { name: contact.name, address: contact.email },
    subject: `Website message from ${contact.name}`,
    text: `${heading}\n\n${rowsToText(rows)}`,
    html: businessEmailHtml(heading, rows),
  });

  // To the customer: a failure here is only logged.
  const firstName = contact.name.split(" ")[0];
  const { text, html } = customerEmail(firstName, [
    "Thanks for getting in touch. We've received your message and will get back to you within 24 hours.",
    "If anything changes in the meantime, just reply to this email.",
  ]);
  await sendToCustomer({
    to: { name: contact.name, address: contact.email },
    subject: "We've received your message – Green Core Cleaning",
    text,
    html,
  });
}
