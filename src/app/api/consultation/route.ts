import { NextResponse } from "next/server";

type ConsultationBody = {
  name?: unknown;
  whatsapp?: unknown;
  business?: unknown;
  link?: unknown;
  revenue?: unknown;
  package?: unknown;
  problem?: unknown;
};

function asTrimmedString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: ConsultationBody;

  try {
    body = (await request.json()) as ConsultationBody;
  } catch {
    return NextResponse.json(
      { message: "Invalid request body." },
      { status: 400 },
    );
  }

  const name = asTrimmedString(body.name);
  const whatsapp = asTrimmedString(body.whatsapp);
  const business = asTrimmedString(body.business);
  const link = asTrimmedString(body.link);
  const revenue = asTrimmedString(body.revenue);
  const selectedPackage = asTrimmedString(body.package);
  const problem = asTrimmedString(body.problem);

  if (!name || !whatsapp || !business || !link || !revenue || !selectedPackage) {
    return NextResponse.json(
      { message: "Please fill in all required fields." },
      { status: 400 },
    );
  }

  if (name.length > 120 || whatsapp.length > 40 || business.length > 160) {
    return NextResponse.json(
      { message: "One of the fields is too long." },
      { status: 400 },
    );
  }

  console.info("[consultation]", {
    name,
    whatsapp,
    business,
    link,
    revenue,
    package: selectedPackage,
    problem,
  });

  return NextResponse.json({
    ok: true,
    message: "Got it. We’ll reach out on WhatsApp shortly.",
  });
}
