"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export type ConsentCategory = "functional" | "performance" | "targeting";
type Consent = { necessary: true; functional: boolean; performance: boolean; targeting: boolean; date: string; version: number };

const KEY = "cinalt-cookie-consent";
const VERSION = 1;
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000; // ask again after 12 months
export const OPEN_EVENT = "cinalt:open-cookie-settings";

const categories: Array<{ id: "necessary" | ConsentCategory; title: string; text: string }> = [
  { id: "necessary", title: "Strictly necessary", text: "Needed for the website to function, such as remembering your privacy preferences. These cannot be switched off and do not store any personal data." },
  { id: "functional", title: "Functional", text: "Enable enhanced functionality and personalisation. They may be set by us or by third-party providers whose services we have added to our pages." },
  { id: "performance", title: "Performance", text: "Help us count visits and traffic sources so we can measure and improve the site. The information collected is aggregated and anonymous." },
  { id: "targeting", title: "Targeting", text: "May be set by advertising partners to build a profile of your interests and show you relevant adverts on other sites." },
];

function readConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Consent;
    if (parsed.version !== VERSION || Date.now() - new Date(parsed.date).getTime() > MAX_AGE_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

/** For future analytics or embeds: only load them when this returns true. */
export function hasConsent(category: ConsentCategory) {
  if (typeof window === "undefined") return false;
  return Boolean(readConsent()?.[category]);
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"banner" | "preferences">("banner");
  const [choice, setChoice] = useState({ functional: false, performance: false, targeting: false });
  const panel = useRef<HTMLDivElement>(null);

  // First visit (or expired/changed consent): open and block the page.
  useEffect(() => {
    const saved = readConsent();
    if (saved) setChoice({ functional: saved.functional, performance: saved.performance, targeting: saved.targeting });
    else setOpen(true);
    const reopen = () => {
      const current = readConsent();
      if (current) setChoice({ functional: current.functional, performance: current.performance, targeting: current.targeting });
      setView("preferences");
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  // While open: lock scrolling, make the rest of the page inert, and keep focus inside the panel.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.classList.add("consent-lock");
    window.dispatchEvent(new CustomEvent("cinalt:scroll-lock", { detail: true }));
    const others = Array.from(document.body.children).filter((el) => el.id !== "cookie-consent" && !el.hasAttribute("inert"));
    others.forEach((el) => el.setAttribute("inert", ""));
    const focusTimer = window.setTimeout(() => panel.current?.focus({ preventScroll: true }), 450);
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = panel.current.contains(document.activeElement);
      if (e.shiftKey && (document.activeElement === first || !inside)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !inside)) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", trap);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", trap);
      root.classList.remove("consent-lock");
      window.dispatchEvent(new CustomEvent("cinalt:scroll-lock", { detail: false }));
      others.forEach((el) => el.removeAttribute("inert"));
    };
  }, [open]);

  const save = useCallback((next: { functional: boolean; performance: boolean; targeting: boolean }) => {
    const consent: Consent = { necessary: true, ...next, date: new Date().toISOString(), version: VERSION };
    try { window.localStorage.setItem(KEY, JSON.stringify(consent)); } catch { /* storage blocked: choice applies to this visit only */ }
    setChoice(next);
    window.dispatchEvent(new CustomEvent("cinalt:consent-updated", { detail: consent }));
    setOpen(false);
    window.setTimeout(() => setView("banner"), 500);
  }, []);

  const acceptAll = () => save({ functional: true, performance: true, targeting: true });
  const rejectAll = () => save({ functional: false, performance: false, targeting: false });

  return (
    <div id="cookie-consent" className={`consent ${open ? "is-open" : ""}`} aria-hidden={!open} data-lenis-prevent>
      <div className="consent-overlay" />
      <div
        ref={panel}
        className={`consent-panel ${view === "preferences" ? "is-prefs" : ""}`}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="consent-title"
        aria-describedby="consent-text"
      >
        <div className="shell consent-inner">
          <div className="consent-copy">
            <p className="eyebrow">Cookies</p>
            <h2 id="consent-title">{view === "banner" ? "We value your privacy" : "Manage cookie preferences"}</h2>
            <p id="consent-text">
              {view === "banner"
                ? "We use cookies and similar technologies to keep this site working, understand how it is used and improve your experience. Choose whether to accept all cookies, reject non-essential cookies, or manage your preferences."
                : "Choose which types of cookies you allow. Strictly necessary cookies are always on because the site needs them to work. You can change these settings at any time from “Cookies Settings” at the bottom of every page."}
              {" "}Read our <Link href="/cookie-policy/" onClick={() => setOpen(false)}>Cookie Policy</Link> and <Link href="/privacy-policy/" onClick={() => setOpen(false)}>Privacy Notice</Link>.
            </p>
          </div>

          {view === "preferences" && (
            <ul className="consent-list">
              {categories.map((c) => {
                const locked = c.id === "necessary";
                const checked = locked ? true : choice[c.id as ConsentCategory];
                return (
                  <li key={c.id}>
                    <div>
                      <h3 id={`consent-${c.id}`}>{c.title}</h3>
                      <p>{c.text}</p>
                    </div>
                    {locked ? (
                      <span className="consent-always">Always active</span>
                    ) : (
                      <button
                        type="button"
                        role="switch"
                        aria-checked={checked}
                        aria-labelledby={`consent-${c.id}`}
                        className="consent-switch"
                        onClick={() => setChoice((prev) => ({ ...prev, [c.id]: !prev[c.id as ConsentCategory] }))}
                      >
                        <span />
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          <div className="consent-actions">
            {view === "banner" ? (
              <>
                <button type="button" className="button button-outline" onClick={() => setView("preferences")}>Manage preferences <span aria-hidden="true">⚙</span></button>
                <button type="button" className="button button-outline" onClick={rejectAll}>Reject non-essential <span aria-hidden="true">×</span></button>
                <button type="button" className="button button-primary" onClick={acceptAll}>Accept all <span aria-hidden="true">✓</span></button>
              </>
            ) : (
              <>
                <button type="button" className="button button-outline" onClick={rejectAll}>Reject non-essential <span aria-hidden="true">×</span></button>
                <button type="button" className="button button-outline" onClick={() => save(choice)}>Save preferences <span aria-hidden="true">→</span></button>
                <button type="button" className="button button-primary" onClick={acceptAll}>Accept all <span aria-hidden="true">✓</span></button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CookieSettingsButton({ className = "", children = "Cookies Settings" }: { className?: string; children?: React.ReactNode }) {
  return <button type="button" className={`cookie-settings-link ${className}`} onClick={openCookieSettings}>{children}</button>;
}
