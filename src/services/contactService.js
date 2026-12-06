import { isSupabaseConfigured, supabase } from "../lib/supabase";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAX_LENGTHS = {
  name: 120,
  email: 254,
  subject: 200,
  message: 5000,
};

function sanitizeSingleLine(value, maxLength) {
  return String(value ?? "")
    .replace(/[\r\n]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function sanitizeMessageBody(value, maxLength) {
  return String(value ?? "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates and formats raw contact form fields into the `contact_messages` schema.
 * Returns `{ errors, payload }`.
 */
export function validateContactForm(formData) {
  const errors = {};
  const name = sanitizeSingleLine(formData.fullName, MAX_LENGTHS.name);
  const email = sanitizeSingleLine(formData.email, MAX_LENGTHS.email).toLowerCase();
  const purpose = sanitizeSingleLine(formData.purpose, 120);
  const budget = sanitizeSingleLine(formData.budget, 80);
  const message = sanitizeMessageBody(formData.message, MAX_LENGTHS.message);

  if (name.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!purpose) {
    errors.purpose = "Please select a purpose of contact.";
  }

  if (message.length < 10) {
    errors.message = "Please enter a message of at least 10 characters.";
  }

  const subject =
    budget && budget !== "Not Decided"
      ? `${purpose} (Budget: ${budget})`.slice(0, MAX_LENGTHS.subject)
      : purpose.slice(0, MAX_LENGTHS.subject);

  return {
    errors,
    payload: {
      name,
      email,
      subject,
      message,
    },
  };
}

/**
 * Inserts a validated contact inquiry into the Supabase `contact_messages` table.
 * Intentionally omits `.select()` so anonymous inserts work with INSERT-only RLS.
 */
export async function submitContactMessage(payload) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      "Contact form backend is not configured yet. Please set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env.local."
    );
  }

  let result;
  try {
    result = await supabase.from("contact_messages").insert([
      {
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        message: payload.message,
      },
    ]);
  } catch (networkErr) {
    throw new Error(
      networkErr?.message ||
        "Network error while sending your message. Please check your connection and try again."
    );
  }

  if (result.error) {
    const { code, message } = result.error;
    if (code === "42501") {
      throw new Error(
        "Database permission denied. Please ensure Row Level Security allows anonymous inserts on contact_messages."
      );
    }
    if (code === "42P01" || code === "PGRST205") {
      throw new Error(
        "The contact_messages table was not found in Supabase. Please verify the table exists in the public schema."
      );
    }
    throw new Error(
      message || "Unable to send your message right now. Please try again."
    );
  }
}
