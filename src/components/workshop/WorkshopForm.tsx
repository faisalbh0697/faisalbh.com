"use client";

import { FormEvent, useState } from "react";
import { revenueOptions } from "@/lib/workshop";

type SubmitState = "idle" | "loading" | "success" | "error";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-[#d9cfb6] bg-white px-4 py-3.5 text-[15px] text-ws-ink outline-none transition placeholder:text-ws-mute/60 focus:border-ws-gold focus:ring-2 focus:ring-ws-gold/25";

export function WorkshopForm() {
  const [state, setState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/workshop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          business: data.get("business"),
          revenue: data.get("revenue"),
          challenge: data.get("challenge"),
        }),
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        setState("error");
        setMessage(payload.message ?? "Something went wrong. Please try again.");
        return;
      }

      setState("success");
      setMessage(
        payload.message ??
          "Thank you! We'll contact you within 24 hours with a time for your Diagnostic call.",
      );
      form.reset();
    } catch {
      setState("error");
      setMessage("Network error. Please try again in a moment.");
    }
  }

  if (state === "success") {
    return (
      <div className="rounded-2xl border border-ws-gold/40 bg-ws-gold/10 p-8 text-center">
        <p className="text-3xl" aria-hidden>
          ✓
        </p>
        <h3 className="mt-3 text-xl font-bold text-ws-ink">Thank you!</h3>
        <p className="mt-2 text-sm text-ws-mute">{message}</p>
        <button
          type="button"
          className="ws-btn mt-6"
          onClick={() => {
            setState("idle");
            setMessage("");
          }}
        >
          Submit another
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="ws-name" className="text-sm font-medium text-ws-ink">
          Your name
        </label>
        <input
          id="ws-name"
          name="name"
          required
          placeholder="Full name"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="ws-email" className="text-sm font-medium text-ws-ink">
          Email
        </label>
        <input
          id="ws-email"
          name="email"
          type="email"
          required
          placeholder="you@company.com"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="ws-phone" className="text-sm font-medium text-ws-ink">
          WhatsApp number
        </label>
        <input
          id="ws-phone"
          name="phone"
          required
          placeholder="+880"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="ws-business" className="text-sm font-medium text-ws-ink">
          Business name and website/page
        </label>
        <input
          id="ws-business"
          name="business"
          required
          placeholder="e.g. yourbrand.com"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="ws-revenue" className="text-sm font-medium text-ws-ink">
          Monthly revenue
        </label>
        <select
          id="ws-revenue"
          name="revenue"
          required
          className={fieldClass}
          defaultValue=""
        >
          <option value="" disabled>
            Select one
          </option>
          {revenueOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="ws-challenge"
          className="text-sm font-medium text-ws-ink"
        >
          What&apos;s your biggest challenge right now?
        </label>
        <textarea
          id="ws-challenge"
          name="challenge"
          rows={3}
          placeholder="One line is enough"
          className={fieldClass}
        />
      </div>

      {state === "error" && message ? (
        <p className="text-sm font-medium text-red-600" role="alert">
          {message}
        </p>
      ) : null}

      <button
        type="submit"
        className="ws-btn w-full disabled:cursor-not-allowed disabled:opacity-70"
        disabled={state === "loading"}
      >
        {state === "loading" ? "Submitting…" : "Submit application →"}
      </button>

      <p className="text-center text-xs text-ws-mute">
        Your information is kept confidential.
      </p>
    </form>
  );
}
