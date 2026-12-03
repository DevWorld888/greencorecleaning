// SMTP connection used to send form emails. Server-only: it's imported only by
// the Server Actions in app/actions, so credentials never reach the browser.
//
// Configure with environment variables (see .env.example):
//   SMTP_HOST, SMTP_PORT (default 587), SMTP_USER, SMTP_PASS,
//   CONTACT_TO   where enquiries are delivered,
//   CONTACT_FROM sender shown to customers (defaults to SMTP_USER; required
//                with Resend, where SMTP_USER is just "resend").

import nodemailer, { type SendMailOptions, type Transporter } from "nodemailer";
import { business } from "@/config/business";

let transporter: Transporter | undefined;

function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error("Email is not configured: set SMTP_HOST, SMTP_USER and SMTP_PASS.");
  }
  const port = Number(SMTP_PORT) || 587;
  // Created once and reused across requests.
  transporter ??= nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    // 465/2465 use TLS from the start; 587/2587 upgrade to TLS with STARTTLS.
    secure: port === 465 || port === 2465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    // Fail fast if the host blocks outgoing SMTP, instead of leaving the
    // visitor waiting for minutes (Nodemailer's defaults are up to 2 min).
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  return transporter;
}

/** "Green Core Cleaning" <address>, so the inbox shows the business name. */
function fromAddress() {
  const address = process.env.CONTACT_FROM || process.env.SMTP_USER;
  return { name: business.name, address: address ?? "" };
}

/** Email to the business. Throws if it can't be sent. */
export async function sendToBusiness(message: Omit<SendMailOptions, "from" | "to">) {
  const to = process.env.CONTACT_TO;
  if (!to) throw new Error("Email is not configured: set CONTACT_TO.");
  await getTransporter().sendMail({ ...message, from: fromAddress(), to });
}

/**
 * Confirmation to the customer. Never throws: a failure is only logged.
 * Replies go to CONTACT_TO, because the sending address (e.g. on a Resend
 * domain) usually has no inbox.
 */
export async function sendToCustomer(message: Omit<SendMailOptions, "from" | "replyTo">) {
  try {
    await getTransporter().sendMail({
      ...message,
      from: fromAddress(),
      replyTo: process.env.CONTACT_TO || undefined,
    });
  } catch (error) {
    console.error("[email] Customer confirmation failed:", error);
  }
}
