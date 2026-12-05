import { NextResponse } from "next/server";

type WorkshopBody = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  business?: unknown;
  revenue?: unknown;
  challenge?: unknown;
};

function asTrimmedString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: WorkshopBody;

  try {
    body = (await request.json()) as WorkshopBody;
  } catch {
    return NextResponse.json(
      { message: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = asTrimmedString(body.name);
  const email = asTrimmedString(body.email).toLowerCase();
  const phone = asTrimmedString(body.phone);
  const business = asTrimmedString(body.business);
  const revenue = asTrimmedString(body.revenue);
  const challenge = asTrimmedString(body.challenge);

  if (!name || !email || !phone || !business || !revenue) {
    return NextResponse.json(
      { message: "Please fill in all required fields." },
      { status: 400 },
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return NextResponse.json(
      { message: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  console.info("[workshop]", {
    name,
    email,
    phone,
    business,
    revenue,
    challenge,
  });

  return NextResponse.json({
    ok: true,
    message:
      "Thank you! We'll contact you within 24 hours with a time for your Diagnostic call.",
  });
}
