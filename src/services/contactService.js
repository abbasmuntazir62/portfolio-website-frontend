const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_API_BASE_URL = "https://portfolio-website-backend-lovat.vercel.app";

const MAX_LENGTHS = {
  name: 120,
  email: 254,
  purpose: 120,
  budget: 80,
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

export function getApiBaseUrl() {
  const configured = import.meta.env.VITE_API_BASE_URL;
  const base =
    typeof configured === "string" && configured.trim()
      ? configured.trim()
      : DEFAULT_API_BASE_URL;
  return base.replace(/\/+$/, "");
}

/**
 * Validates and formats raw contact form fields for POST /api/contact.
 * Returns `{ errors, payload }`.
 */
export function validateContactForm(formData) {
  const errors = {};
  const name = sanitizeSingleLine(formData.fullName, MAX_LENGTHS.name);
  const email = sanitizeSingleLine(formData.email, MAX_LENGTHS.email).toLowerCase();
  const purpose = sanitizeSingleLine(formData.purpose, MAX_LENGTHS.purpose);
  const budget =
    sanitizeSingleLine(formData.budget, MAX_LENGTHS.budget) || "Not Decided";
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
      fullName: name,
      name,
      email,
      purpose,
      budget,
      subject,
      message,
    },
  };
}

/**
 * Submits a validated contact inquiry to the deployed Express backend (POST /api/contact).
 */
export async function submitContactMessage(
  payload,
  { website = "", formLoadedAt } = {}
) {
  const apiBaseUrl = getApiBaseUrl();

  let response;
  try {
    response = await fetch(`${apiBaseUrl}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fullName: payload.fullName || payload.name,
        name: payload.name,
        email: payload.email,
        purpose: payload.purpose,
        budget: payload.budget,
        subject: payload.subject,
        message: payload.message,
        website,
        formLoadedAt,
      }),
    });
  } catch {
    throw new Error(
      "Unable to reach the contact server. Please check your internet connection or try again shortly."
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok || !data.success) {
    const err = new Error(
      data.message || "Unable to send your message right now. Please try again."
    );
    if (data.errors && typeof data.errors === "object") {
      err.fieldErrors = data.errors;
    }
    throw err;
  }

  return data;
}
