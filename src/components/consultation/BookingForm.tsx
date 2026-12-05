"use client";

import { FormEvent, useState } from "react";

type SubmitState = "idle" | "loading" | "success" | "error";

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-ac-red focus:ring-2 focus:ring-ac-red/30";

export function BookingForm() {
  const [state, setState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          whatsapp: data.get("whatsapp"),
          business: data.get("business"),
          link: data.get("link"),
          revenue: data.get("revenue"),
          package: data.get("package"),
          problem: data.get("problem"),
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
          "Got it. We’ll reach out on WhatsApp shortly.",
      );
      form.reset();
    } catch {
      setState("error");
      setMessage("Network error. Please try again in a moment.");
    }
  }

  if (state === "success") {
    return (
      <div className="rounded-2xl border border-ac-red/40 bg-ac-red/10 p-8 text-center">
        <p className="text-3xl" aria-hidden>
          ✓
        </p>
        <h3 className="mt-3 text-xl font-bold text-white">Request sent</h3>
        <p className="mt-2 text-sm text-white/70">{message}</p>
        <button
          type="button"
          className="ac-btn mt-6"
          onClick={() => {
            setState("idle");
            setMessage("");
          }}
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="name" className="text-sm font-medium text-white/80">
          Your name
        </label>
        <input
          id="name"
          name="name"
          required
          placeholder="Full name"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="whatsapp" className="text-sm font-medium text-white/80">
          WhatsApp number
        </label>
        <input
          id="whatsapp"
          name="whatsapp"
          required
          placeholder="01XXXXXXXXX"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="business" className="text-sm font-medium text-white/80">
          Business name
        </label>
        <input
          id="business"
          name="business"
          required
          placeholder="Your brand or page name"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="link" className="text-sm font-medium text-white/80">
          Facebook page or website link
        </label>
        <input
          id="link"
          name="link"
          type="url"
          required
          placeholder="https://"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="revenue" className="text-sm font-medium text-white/80">
          Monthly sales (approx.)
        </label>
        <select
          id="revenue"
          name="revenue"
          required
          className={fieldClass}
          defaultValue="Less than 1 Lac"
        >
          <option>Less than 1 Lac</option>
          <option>1 Lac - 3 Lac</option>
          <option>3 Lac - 5 Lac</option>
          <option>5 Lac - 10 Lac</option>
          <option>10 Lac+</option>
        </select>
      </div>

      <div>
        <label htmlFor="package" className="text-sm font-medium text-white/80">
          Which package do you want?
        </label>
        <select
          id="package"
          name="package"
          required
          className={fieldClass}
          defaultValue="Single Session (৳4,900)"
        >
          <option>Single Session (৳4,900)</option>
          <option>Growth Roadmap, 3 Sessions (৳12,900)</option>
          <option>Not sure yet</option>
        </select>
      </div>

      <div>
        <label htmlFor="problem" className="text-sm font-medium text-white/80">
          What’s the biggest problem in your business right now?
        </label>
        <textarea
          id="problem"
          name="problem"
          rows={3}
          placeholder="e.g. ad spend is rising but orders aren’t"
          className={fieldClass}
        />
      </div>

      {state === "error" && message ? (
        <p className="text-sm font-medium text-ac-red" role="alert">
          {message}
        </p>
      ) : null}

      <button
        type="submit"
        className="ac-btn w-full disabled:cursor-not-allowed disabled:opacity-70"
        disabled={state === "loading"}
      >
        {state === "loading" ? "Sending…" : "Send Booking Request"}
      </button>

      <p className="text-center text-xs text-white/45">
        Full payment is required before the session starts. Payment: bKash,
        Nagad, or bank transfer.
      </p>
    </form>
  );
}
