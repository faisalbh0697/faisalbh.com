import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type OptInBody = {
  email?: unknown;
};

export async function POST(request: Request) {
  let body: OptInBody;

  try {
    body = (await request.json()) as OptInBody;
  } catch {
    return NextResponse.json(
      { message: "Invalid request body." },
      { status: 400 },
    );
  }

  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

  if (!email || !EMAIL_REGEX.test(email) || email.length > 254) {
    return NextResponse.json(
      { message: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  // Hook your ESP / CRM here (ConvertKit, Beehiiv, Resend, etc.).
  // For now we accept valid emails so the opt-in UX works end-to-end.
  console.info("[opt-in]", email);

  return NextResponse.json({
    ok: true,
    message:
      "Check your inbox — your Ecommerce Growth Roadmap is on the way.",
  });
}
