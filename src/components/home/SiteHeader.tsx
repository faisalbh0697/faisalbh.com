"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { OptInButton } from "@/components/OptInProvider";

type NavLink = { label: string; href: string };
type NavItem =
  | { type: "link"; label: string; href: string }
  | { type: "dropdown"; label: string; items: readonly NavLink[] };

const NAV_ITEMS: readonly NavItem[] = [
  {
    type: "dropdown",
    label: "Workshops",
    items: [{ label: "Growth Workshop", href: "/workshop" }],
  },
  {
    type: "dropdown",
    label: "Education",
    items: [
      { label: "1:1 Consultation", href: "/consultation" },
      { label: "Growth High Level", href: "/growth-high-level" },
      { label: "Free Growth Roadmap", href: "#contact" },
    ],
  },
  { type: "link", label: "About", href: "#about" },
  { type: "link", label: "Work", href: "#work" },
  { type: "link", label: "FAQ", href: "#faq" },
] as const;

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={`h-2.5 w-2.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
    >
      <path d="M2.5 4.5 6 8l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DesktopDropdown({
  label,
  items,
}: {
  label: string;
  items: readonly NavLink[];
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuId = useId();

  const clearClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const scheduleClose = () => {
    clearClose();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  useEffect(() => () => clearClose(), []);

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        clearClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        className={`site-header-link inline-flex items-center gap-1.5 ${open ? "is-active" : ""}`}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <Chevron open={open} />
      </button>

      {open ? (
        <div
          id={menuId}
          role="menu"
          className="site-header-dropdown"
          onMouseEnter={clearClose}
          onMouseLeave={scheduleClose}
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              role="menuitem"
              className="site-header-dropdown-item"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="site-header-bar">
        <Link href="/" className="site-header-logo" aria-label="Faisal BH home">
          <img
            src="/faisal-bh-logo.svg"
            alt=""
            width={171}
            height={75}
            className="site-header-logo-img"
            decoding="async"
          />
        </Link>

        <nav className="site-header-nav" aria-label="Primary">
          {NAV_ITEMS.map((item) =>
            item.type === "dropdown" ? (
              <DesktopDropdown
                key={item.label}
                label={item.label}
                items={item.items}
              />
            ) : (
              <Link key={item.href} href={item.href} className="site-header-link">
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="site-header-actions">
          <OptInButton className="site-header-cta">Ready To Scale</OptInButton>
          <button
            type="button"
            className="site-header-burger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-full bg-white transition duration-300 ${
                  menuOpen ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-white transition duration-300 ${
                  menuOpen ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="site-header-mobile">
          <nav className="site-header-mobile-nav" aria-label="Mobile">
            {NAV_ITEMS.map((item) =>
              item.type === "dropdown" ? (
                <div key={item.label} className="site-header-mobile-group">
                  <button
                    type="button"
                    className="site-header-mobile-trigger"
                    aria-expanded={openGroup === item.label}
                    onClick={() =>
                      setOpenGroup((current) =>
                        current === item.label ? null : item.label,
                      )
                    }
                  >
                    {item.label}
                    <Chevron open={openGroup === item.label} />
                  </button>
                  {openGroup === item.label ? (
                    <div className="site-header-mobile-sub">
                      {item.items.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMenuOpen(false)}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="site-header-mobile-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ),
            )}
            <div onClick={() => setMenuOpen(false)}>
              <OptInButton className="site-header-cta site-header-cta-mobile">
                Ready To Scale
              </OptInButton>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
