"use client";

import {
  FormEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

type OptInModalProps = {
  open: boolean;
  onClose: () => void;
};

type SubmitState = "idle" | "loading" | "success" | "error";

export function OptInModal({ open, onClose }: OptInModalProps) {
  const titleId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const reset = useCallback(() => {
    setState("idle");
    setMessage("");
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    try {
      const response = await fetch("/api/opt-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        setState("error");
        setMessage(data.message ?? "Something went wrong. Please try again.");
        return;
      }

      setState("success");
      setMessage(
        data.message ??
          "Check your inbox — your Ecommerce Growth Roadmap is on the way.",
      );
      setEmail("");
    } catch {
      setState("error");
      setMessage("Network error. Please try again in a moment.");
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="presentation"
    >
      <button
        type="button"
        aria-label="Close opt-in form"
        className="absolute inset-0 bg-slate-900/55 backdrop-blur-[2px]"
        onClick={() => {
          reset();
          onClose();
        }}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 w-full max-w-md animate-rise-in rounded-2xl bg-white p-6 shadow-card sm:p-8"
      >
        <button
          type="button"
          onClick={() => {
            reset();
            onClose();
          }}
          className="absolute right-3 top-3 rounded-lg px-2 py-1 text-sm font-semibold text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          Close
        </button>

        {state === "success" ? (
          <div className="pt-2 text-center">
            <p className="text-3xl" aria-hidden>
              ✅
            </p>
            <h3
              id={titleId}
              className="mt-3 text-2xl font-extrabold text-brand-ink"
            >
              You&apos;re in!
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-mute">
              {message}
            </p>
            <button type="button" className="cta-btn mt-6" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <h3
              id={titleId}
              className="pr-8 text-2xl font-extrabold leading-tight text-brand-ink"
            >
              You&apos;re One Click Away
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-mute">
              Enter your best email and the free Ecommerce Growth Roadmap is
              yours — traffic, conversion, retention, and scale mapped out.
            </p>

            <form className="mt-5 space-y-3" onSubmit={handleSubmit} noValidate>
              <label className="sr-only" htmlFor="opt-in-email">
                Email address
              </label>
              <input
                ref={inputRef}
                id="opt-in-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your best email"
                className="w-full rounded-xl border border-slate-300 px-4 py-3.5 text-base text-brand-ink outline-none transition placeholder:text-slate-400 focus:border-brand-green focus:ring-2 focus:ring-brand-green/25"
              />

              {state === "error" && message ? (
                <p className="text-sm font-medium text-brand-red" role="alert">
                  {message}
                </p>
              ) : null}

              <button
                type="submit"
                className="cta-btn disabled:cursor-not-allowed disabled:opacity-70"
                disabled={state === "loading"}
              >
                {state === "loading" ? "Sending…" : "Get My Free Roadmap"}
              </button>
            </form>

            <p className="mt-3 text-center text-xs text-brand-mute">
              🔒 We will never spam you. Your details are safe with us.
            </p>
            <p className="mt-3 text-center text-[11px] leading-relaxed text-slate-400">
              Real talk: don&apos;t use a junk email. The roadmap link lands in
              your inbox. A fake email means you get nothing.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
