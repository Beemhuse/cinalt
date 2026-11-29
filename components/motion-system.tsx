"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* Selectors for each reveal style. Keeping them here means pages only need plain markup. */
const SPLIT = "[data-split], .section-heading h2";
const IMAGES = "[data-img-reveal], .split-image, .service-image, .facility-gallery figure, .image-story-grid > img, .safety-grid > img, .product-section-heading > img, .ax-cap-media, .ax-why-media, .ax-slider-media";
const POP = "[data-reveal], .value-card, .usp-grid article, .product-card, .product-list-grid article, .marine-product, .service-list-grid article, .contact-detail-item, .mission-grid article, .capacity-card, .ax-logos a, .contact-form-panel";
const SLIDE = ".product-index a, .footer-grid > div, .ax-bases";
const TILT = ".product-card, .usp-grid article, .ax-stat, .capacity-card, .ax-hero-card";

/* ---------------------------------------------------------------- reveals */
export function useReveal(scope: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = scope.current ?? document.body;
    if (reducedMotion()) {
      // Less motion requested: content still fades in as it arrives, without movement.
      const ctx = gsap.context(() => {
        const groups = new Map<Element, HTMLElement[]>();
        gsap.utils.toArray<HTMLElement>(`${POP}, .ax-stat, .ax-row, ${SPLIT}, ${IMAGES}, .eyebrow, .ax-big`, root).forEach((el) => {
          if (el.closest(".page-hero, .ax-hero")) return;
          const parent = el.parentElement ?? root;
          groups.set(parent, [...(groups.get(parent) ?? []), el]);
        });
        groups.forEach((els, parent) => {
          gsap.fromTo(els, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9, ease: "power1.out", stagger: 0.12, scrollTrigger: { trigger: parent, start: "top 88%", once: true } });
        });
      }, root);
      return () => ctx.revert();
    }
    const splits: SplitText[] = [];
    const mm = gsap.matchMedia();

    mm.add({ desktop: "(min-width: 900px)", mobile: "(max-width: 899px)" }, (ctx) => {
      const { desktop } = ctx.conditions as { desktop: boolean };
      const lift = desktop ? 70 : 36;

      // Headings: words rise from behind a line mask, with a small rotation for snap.
      gsap.utils.toArray<HTMLElement>(SPLIT, document.body).forEach((el) => {
        if (el.closest(".page-hero, .ax-hero")) return;
        const split = SplitText.create(el, { type: "lines,words", mask: "lines", linesClass: "split-line" });
        splits.push(split);
        gsap.from(split.words, {
          yPercent: 120, rotate: desktop ? 6 : 3, transformOrigin: "0% 100%",
          duration: 1.1, ease: "expo.out", stagger: 0.035,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Eyebrows: red square pops, label slides in.
      gsap.utils.toArray<HTMLElement>(".eyebrow", root).forEach((el) => {
        if (el.closest(".page-hero, .ax-hero")) return;
        gsap.from(el, { x: -24, autoAlpha: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      });

      // Images: wipe up, settle from zoom, then parallax while in view.
      gsap.utils.toArray<HTMLElement>(IMAGES, root).forEach((el) => {
        const swap = el.matches(".ax-cap-media, .ax-why-media, .ax-slider-media");
        const parallax = desktop && el.matches("[data-img-reveal], .split-image, .service-image, .facility-gallery figure");
        const imgs = el.tagName === "IMG" || swap ? [] : gsap.utils.toArray<HTMLElement>("img", el);
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 86%", once: true } });
        tl.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut", clearProps: "clipPath" });
        if (imgs.length) tl.fromTo(imgs, { scale: 1.45 }, { scale: parallax ? 1.14 : 1, duration: 1.8, ease: "expo.out" }, 0.1);
        if (parallax && imgs.length) {
          gsap.fromTo(imgs, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        }
      });

      // Cards and rows: pop in with overshoot, staggered per group.
      const groups = new Map<Element, HTMLElement[]>();
      gsap.utils.toArray<HTMLElement>(POP, root).forEach((el) => {
        const parent = el.parentElement ?? root;
        groups.set(parent, [...(groups.get(parent) ?? []), el]);
      });
      groups.forEach((els, parent) => {
        gsap.fromTo(els,
          { autoAlpha: 0, y: lift, scale: desktop ? 0.9 : 0.96, rotateX: desktop ? -12 : 0, transformPerspective: 900, transformOrigin: "50% 100%" },
          { autoAlpha: 1, y: 0, scale: 1, rotateX: 0, duration: 1.05, ease: "back.out(1.7)", stagger: { each: 0.09, from: "start" }, clearProps: "transform",
            scrollTrigger: { trigger: parent, start: "top 86%", once: true } });
      });

      // Stat cards fly up from staggered depths for a bigger moment.
      const stats = gsap.utils.toArray<HTMLElement>(".ax-stat", root);
      if (stats.length) {
        gsap.fromTo(stats,
          { autoAlpha: 0, y: (i) => lift + i * 30, scale: 0.85 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, ease: "elastic.out(1, 0.75)", stagger: 0.1, clearProps: "transform",
            scrollTrigger: { trigger: stats[0].parentElement, start: "top 85%", once: true } });
      }

      // Side slides.
      gsap.utils.toArray<HTMLElement>(SLIDE, root).forEach((el, i) => {
        gsap.from(el, { x: -40, autoAlpha: 0, duration: 0.9, delay: (i % 4) * 0.06, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>(".ax-row", root).forEach((el, i) => {
        gsap.from(el, { x: desktop ? 80 : 30, autoAlpha: 0, duration: 1, delay: i * 0.08, ease: "expo.out", scrollTrigger: { trigger: el.parentElement, start: "top 85%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>(".split-head > .button, .ax-about-copy .button, .about-cta, .ax-partner-body .button-row", root).forEach((el) => {
        gsap.from(el, { y: 30, scale: 0.9, autoAlpha: 0, duration: 0.9, ease: "back.out(2)", scrollTrigger: { trigger: el, start: "top 94%", once: true } });
      });

      // Big numbers bounce in.
      gsap.utils.toArray<HTMLElement>(".ax-big, .capacity-number", root).forEach((el) => {
        gsap.from(el, { yPercent: 40, scale: 0.8, autoAlpha: 0, duration: 1.3, ease: "elastic.out(1, 0.6)", transformOrigin: "0% 100%", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });

      // Dark sections: the background eases in from slightly inset edges.
      if (desktop) {
        gsap.utils.toArray<HTMLElement>(".dark-section, .mission-section, .image-story-section, .home-cta, .facility-local-content", root).forEach((el) => {
          gsap.fromTo(el, { clipPath: "inset(6% 4% 0% 4%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 40%", scrub: true } });
        });

        // Hero content drifts and fades as you scroll away.
        const hero = root.querySelector<HTMLElement>(".ax-hero, .page-hero");
        if (hero) {
          const content = hero.querySelector(".ax-hero-inner, .page-hero-inner");
          const media = hero.querySelectorAll(".ax-hero-slide, .page-hero-image");
          const st = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
          if (content) gsap.to(content, { yPercent: 18, autoAlpha: 0.2, ease: "none", scrollTrigger: st });
          if (media.length) gsap.to(media, { yPercent: 14, ease: "none", scrollTrigger: st });
        }
      }

      // Marquee speed follows scroll velocity and skews a little.
      const marquee = root.querySelector<HTMLElement>(".ax-marquee");
      if (marquee) {
        const tracks = marquee.querySelectorAll(".ax-marquee-track");
        const loop = gsap.to(tracks, { xPercent: -100, duration: 30, ease: "none", repeat: -1 });
        const skew = gsap.quickTo(tracks, "skewX", { duration: 0.4, ease: "power3" });
        ScrollTrigger.create({
          trigger: marquee, start: "top bottom", end: "bottom top",
          onUpdate: (self) => {
            const v = self.getVelocity();
            gsap.to(loop, { timeScale: 1 + Math.min(Math.abs(v) / 400, 5) * Math.sign(v || 1), duration: 0.2, overwrite: true });
            gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.25, ease: "power2.out" });
            skew(gsap.utils.clamp(-8, 8, v / -300));
          },
        });
        marquee.addEventListener("pointerenter", () => gsap.to(loop, { timeScale: 0.2, duration: 0.6 }));
        marquee.addEventListener("pointerleave", () => gsap.to(loop, { timeScale: 1, duration: 0.6 }));
      }

      return () => {
        splits.forEach((s) => s.revert());
        splits.length = 0;
      };
    }, root);

    // Pointer interactions (desktop pointers only).
    const cleanups: Array<() => void> = [];
    if (finePointer()) {
      gsap.utils.toArray<HTMLElement>(TILT, root).forEach((card) => {
        const rx = gsap.quickTo(card, "rotationX", { duration: 0.6, ease: "power3" });
        const ry = gsap.quickTo(card, "rotationY", { duration: 0.6, ease: "power3" });
        gsap.set(card, { transformPerspective: 900 });
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 12);
          rx((0.5 - (e.clientY - r.top) / r.height) * 10);
        };
        const leave = () => { rx(0); ry(0); };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        cleanups.push(() => { card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", leave); });
      });

    }
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      window.clearTimeout(refresh);
      cleanups.forEach((fn) => fn());
      mm.revert();
    };
  }, [scope]);
}

/* ------------------------------------------- magnetic buttons (delegated) */
const MAGNETIC = ".button, .ax-round, .footer-corner, .ax-slider-nav button";
function useMagnetic() {
  useEffect(() => {
    if (reducedMotion() || !finePointer()) return;
    const movers = new WeakMap<HTMLElement, { x: gsap.QuickToFunc; y: gsap.QuickToFunc }>();
    let active: HTMLElement | null = null;
    const get = (el: HTMLElement) => {
      let m = movers.get(el);
      if (!m) {
        m = { x: gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.5)" }), y: gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.5)" }) };
        movers.set(el, m);
      }
      return m;
    };
    const move = (e: PointerEvent) => {
      const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>(MAGNETIC) ?? null;
      if (active && active !== btn) { const m = get(active); m.x(0); m.y(0); }
      active = btn;
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const m = get(btn);
      m.x(gsap.utils.clamp(-14, 14, (e.clientX - r.left - r.width / 2) * 0.3));
      m.y(gsap.utils.clamp(-12, 12, (e.clientY - r.top - r.height / 2) * 0.4));
    };
    const down = (e: PointerEvent) => {
      const btn = (e.target as HTMLElement | null)?.closest<HTMLElement>(MAGNETIC);
      if (btn) gsap.fromTo(btn, { scale: 0.93 }, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.4)" });
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerdown", down);
    return () => { document.removeEventListener("pointermove", move); document.removeEventListener("pointerdown", down); };
  }, []);
}

/* ---------------------------------------------------------- page shell */
function PageReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  return <div ref={ref}>{children}</div>;
}

export function MotionShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useMagnetic();

  // Lenis smooth scroll driven by GSAP's ticker so ScrollTrigger stays in sync.
  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const onAnchor = (event: Event) => {
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      const id = anchor?.getAttribute("href")?.slice(1);
      const element = id ? document.getElementById(id) : null;
      if (element) { event.preventDefault(); lenis.scrollTo(element, { offset: -96, duration: 1.2 }); }
    };
    document.addEventListener("click", onAnchor);
    const onLock = (e: Event) => { if ((e as CustomEvent<boolean>).detail) lenis.stop(); else lenis.start(); };
    window.addEventListener("cinalt:scroll-lock", onLock);
    return () => { gsap.ticker.remove(raf); document.removeEventListener("click", onAnchor); window.removeEventListener("cinalt:scroll-lock", onLock); lenis.destroy(); };
  }, []);

  // Route change: indigo curtain with a red edge wipes up off the new page.
  useIsoLayoutEffect(() => {
    if (first.current) { first.current = false; return; }
    if (!curtain.current || !page.current) return;
    if (reducedMotion()) {
      const fade = gsap.from(page.current, { autoAlpha: 0, duration: 0.5, ease: "power1.out" });
      return () => { fade.kill(); };
    }
    const tl = gsap.timeline();
    tl.set(curtain.current, { yPercent: 0, autoAlpha: 1 })
      .from(page.current, { y: 80, autoAlpha: 0, duration: 0.9, ease: "expo.out" }, 0.25)
      .to(curtain.current, { yPercent: -100, duration: 0.85, ease: "expo.inOut" }, 0.05)
      .set(curtain.current, { autoAlpha: 0 });
    return () => { tl.kill(); };
  }, [pathname]);

  return (
    <div className="motion-scope">
      <div ref={curtain} className="route-curtain" aria-hidden="true" />
      <div ref={page} className="route-page" key={pathname}>
        <PageReveal>{children}</PageReveal>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- preloader */
export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion() || sessionStorage.getItem("cinalt-preloaded")) return;
    setVisible(true);
    const images = Array.from(document.images);
    const total = Math.max(images.length, 1);
    let loaded = images.filter((image) => image.complete).length;
    const update = () => setProgress(Math.min(100, Math.round((loaded / total) * 100)));
    update();
    const handlers = images.filter((image) => !image.complete).map((image) => {
      const finish = () => { loaded += 1; update(); };
      image.addEventListener("load", finish, { once: true });
      image.addEventListener("error", finish, { once: true });
      return { image, finish };
    });
    const start = performance.now();
    const interval = window.setInterval(() => {
      if ((loaded >= total && performance.now() - start > 520) || performance.now() - start > 1050) {
        setProgress(100);
        sessionStorage.setItem("cinalt-preloaded", "true");
        window.clearInterval(interval);
        window.setTimeout(() => setVisible(false), 180);
      }
    }, 80);
    return () => {
      window.clearInterval(interval);
      handlers.forEach(({ image, finish }) => {
        image.removeEventListener("load", finish);
        image.removeEventListener("error", finish);
      });
    };
  }, []);

  if (!visible) return null;
  return (
    <div className="preloader" role="status" aria-label="Loading CINALT Resources">
      <div className="preloader-mark">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/cinalt-logo-white.svg" alt="CINALT Resources" width={220} height={92} />
        <span className="preloader-liquid" style={{ transform: `scaleY(${1 - progress / 100})` }} />
      </div>
      <div className="preloader-meta"><span>FLUIDS THAT PERFORM</span><span>{String(progress).padStart(2, "0")}%</span></div>
    </div>
  );
}

/* --------------------------------------------------------- scroll progress */
export function ScrollProgress() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const tween = gsap.fromTo(ref.current, { scaleX: 0 }, {
      scaleX: 1, ease: "none",
      scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.4 },
    });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, []);
  return <div className="scroll-progress" aria-hidden="true"><span ref={ref} /></div>;
}

/* ----------------------------------------------------------------- cursor */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reducedMotion() || !finePointer()) return;
    const node = ref.current;
    if (!node) return;
    const x = gsap.quickTo(node, "x", { duration: 0.35, ease: "power3" });
    const y = gsap.quickTo(node, "y", { duration: 0.35, ease: "power3" });
    const move = (event: PointerEvent) => {
      x(event.clientX); y(event.clientY);
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      node.dataset.label = target?.dataset.cursor ?? "";
      node.classList.toggle("cursor-active", Boolean(target));
      node.classList.toggle("cursor-hidden", Boolean((event.target as HTMLElement).closest("input, textarea, select")));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return <div ref={ref} className="cursor-orb" aria-hidden="true" />;
}

/* --------------------------------------------------------------- buttons */
export function MagneticButton({ href, children, className = "", label }: {
  href: string; children: ReactNode; className?: string; label?: string;
}) {
  return <Link href={href} className={className} data-cursor={label ?? "Explore"}>{children}</Link>;
}

/* --------------------------------------------------------------- counter */
export function Counter({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    setDisplay(0);
    const state = { n: 0 };
    const tween = gsap.to(state, {
      n: value, duration: 2.2, ease: "expo.out",
      onUpdate: () => setDisplay(Math.round(state.n)),
      scrollTrigger: { trigger: node, start: "top 90%", once: true },
    });
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, [value]);
  return <span ref={ref} aria-label={`${value.toLocaleString()}${suffix} ${label}`}>{display.toLocaleString()}{suffix}</span>;
}

/* ------------------------------------------------------------ mobile bar */
export function MobileActionBar() {
  return (
    <nav className="mobile-action-bar" aria-label="Quick contact">
      <a href="tel:+2342014606130" data-cursor="Call">Call Lagos <span aria-hidden="true">☎</span></a>
      <Link href="/contact-us?topic=quote" data-cursor="Quote">Request a quote <span aria-hidden="true">→</span></Link>
    </nav>
  );
}
