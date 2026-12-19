"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { isRateLimited } from "@/lib/rate-limit";
import { contactSchema, type ContactState } from "@/lib/validation";

const GENERIC_ERROR =
  "Your message could not be sent right now. Please try again later or reach me by email or WhatsApp.";

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  // Honeypot: bot mengisi field tersembunyi. Balas sukses palsu tanpa mengirim.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { status: "success", message: "Thanks! Your message has been sent." };
  }

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const errors: NonNullable<ContactState["errors"]> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof typeof values;
      if (!errors[key]) errors[key] = issue.message;
    }
    return { status: "error", message: "Please fix the highlighted fields.", errors, values };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: "Too many messages. Please wait a few minutes and try again.",
      values,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("Contact form: RESEND_API_KEY, CONTACT_TO_EMAIL, or CONTACT_FROM_EMAIL is missing.");
    return { status: "error", message: GENERIC_ERROR, values };
  }

  try {
    const resend = new Resend(apiKey);
    const { name, email, message } = parsed.data;
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Portfolio message from ${name.replace(/[\r\n]+/g, " ")}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    if (error) {
      console.error("Contact form: Resend error", error.name);
      return { status: "error", message: GENERIC_ERROR, values };
    }
  } catch (err) {
    console.error("Contact form: send failed", err);
    return { status: "error", message: GENERIC_ERROR, values };
  }

  return { status: "success", message: "Thanks! Your message has been sent." };
}
