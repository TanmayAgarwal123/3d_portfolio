// Sends the contact form to the site owner's inbox through Resend.
// Runs on Netlify, so the Resend key never reaches the browser or the repo.
//
// Needs two environment variables in Netlify (Project configuration >
// Environment variables):
//   RESEND_API_KEY     the Resend API key (mark it as secret)
//   CONTACT_TO_EMAIL   the inbox that should receive the messages

const RESEND_API_URL = "https://api.resend.com/emails";
const GENERIC_ERROR = "The message could not be sent. Please try again later.";

// Simple in-memory rate limit (resets whenever the function restarts).
const RATE_LIMIT = 3; // submissions per window, per visitor
const RATE_WINDOW = 60 * 60 * 1000; // 1 hour
const rateLimitMap = new Map();

const isRateLimited = (ip) => {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_WINDOW });
    return false;
  }
  if (record.count >= RATE_LIMIT) return true;
  record.count += 1;
  return false;
};

const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

export default async (req, context) => {
  if (req.method !== "POST") return json({ success: false, error: "Method not allowed" }, 405);

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !toEmail) {
    console.error("Contact form is not configured: RESEND_API_KEY or CONTACT_TO_EMAIL is missing.");
    return json({ success: false, error: GENERIC_ERROR }, 500);
  }

  const ip = context?.ip || req.headers.get("x-nf-client-connection-ip") || "unknown";
  if (isRateLimited(ip)) {
    return json({ success: false, error: "Too many submissions. Please try again later." }, 429);
  }

  let payload;
  try {
    payload = await req.json();
  } catch {
    return json({ success: false, error: "Invalid request." }, 400);
  }

  const name = typeof payload?.name === "string" ? payload.name.trim() : "";
  const email = typeof payload?.email === "string" ? payload.email.trim() : "";
  const message = typeof payload?.message === "string" ? payload.message.trim() : "";

  if (!name || !email || !message) {
    return json({ success: false, error: "Name, email and message are required." }, 400);
  }
  if (name.length > 100 || email.length > 255 || message.length > 5000) {
    return json({ success: false, error: "One of the fields is too long." }, 400);
  }
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) {
    return json({ success: false, error: "Invalid email format." }, 400);
  }

  // No line breaks in the subject line.
  const subjectName = name.replace(/[\r\n]+/g, " ");

  try {
    const response = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Contact Form <onboarding@resend.dev>",
        to: [toEmail],
        subject: `New Contact Form Message from ${subjectName}`,
        html: `
          <h1>New Contact Form Submission</h1>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <h2>Message:</h2>
          <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
        `,
        reply_to: email,
      }),
    });

    if (!response.ok) {
      // Details stay in the function log; visitors only get a generic message.
      const detail = await response.text();
      console.error("Resend rejected the message:", response.status, detail.slice(0, 500));
      return json({ success: false, error: GENERIC_ERROR }, 502);
    }

    return json({ success: true });
  } catch (error) {
    console.error("Contact form failed:", error);
    return json({ success: false, error: GENERIC_ERROR }, 500);
  }
};

export const config = { path: "/api/contact" };
