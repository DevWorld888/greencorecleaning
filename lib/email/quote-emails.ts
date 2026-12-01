// Emails sent when a quote request is submitted: the full request to the
// business, and a short confirmation to the customer.

import { extraFields, OTHER_SUBURB, serviceExtraFields } from "@/config/quote-form";
import { serviceAreas } from "@/config/service-areas";
import { services } from "@/config/services";
import type { QuoteRequest } from "@/lib/quote-validation";
import { businessEmailHtml, customerEmail, rowsToText, type Row } from "./layout";
import { sendToBusiness, sendToCustomer } from "./transport";

/** "2026-12-05" → "5 December 2026". */
const formatDate = (date?: string) =>
  date
    ? new Date(date).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    : undefined;

export async function sendQuoteEmails(quote: QuoteRequest) {
  const serviceName = services.find((item) => item.slug === quote.service)?.name ?? quote.service;
  const suburbName =
    quote.suburb === OTHER_SUBURB
      ? (quote.otherSuburb ?? "Other")
      : (serviceAreas.find((area) => area.slug === quote.suburb)?.name ?? quote.suburb);

  // The service's own questions (bedrooms, vacate date…), in form order.
  const extraRows: Row[] = (serviceExtraFields[quote.service] ?? []).map((id) => {
    const value = quote[id];
    return [extraFields[id].label, extraFields[id].kind === "date" ? formatDate(value) : value];
  });

  const rows: Row[] = [
    ["Name", quote.name],
    ["Email", quote.email],
    ["Phone", quote.phone],
    ["Service", serviceName],
    ["Suburb", suburbName],
    ["Property type", quote.propertyType],
    ...extraRows,
    ["Preferred date", formatDate(quote.preferredDate)],
    ["Additional details", quote.details],
  ];

  const heading = `New quote request: ${serviceName}`;

  // To the business: if this fails, the caller tells the customer.
  await sendToBusiness({
    replyTo: { name: quote.name, address: quote.email },
    subject: `Quote request: ${serviceName} – ${suburbName} – ${quote.name}`,
    text: `${heading}\n\n${rowsToText(rows)}`,
    html: businessEmailHtml(heading, rows),
  });

  // To the customer: a failure here is only logged.
  const firstName = quote.name.split(" ")[0];
  const { text, html } = customerEmail(firstName, [
    `Thanks for requesting a quote for ${serviceName} in ${suburbName}. We've received your details and will get back to you within 24 hours.`,
    "Every property is different, so we'll review what you've told us and may call or email if we need a little more information before preparing your quote.",
    "If anything changes in the meantime, just reply to this email.",
  ]);
  await sendToCustomer({
    to: { name: quote.name, address: quote.email },
    subject: "We've received your quote request – Green Core Cleaning",
    text,
    html,
  });
}
