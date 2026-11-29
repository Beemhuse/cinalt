"use client";

import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function useReveal(scope?: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const root = scope?.current ?? document.body;
    const splits: SplitText[] = [];
    const context = gsap.context(() => {
      // Headings rise line by line from behind a mask.
      gsap.utils.toArray<HTMLElement>("[data-split], .section-heading h2", document.body).forEach((element) => {
        if (element.closest(".page-hero, .ax-hero")) return;
        const split = SplitText.create(element, { type: "lines", mask: "lines", linesClass: "split-line" });
        splits.push(split);
        gsap.from(split.lines, {
          yPercent: 105,
          duration: 1.05,
          ease: "power4.out",
          stagger: 0.09,
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });

      // Images wipe up from the bottom while settling from a slight zoom.
      gsap.utils.toArray<HTMLElement>("[data-img-reveal], .split-image, .service-image, .facility-gallery figure, .image-story-grid > img, .safety-grid > img, .product-section-heading > img", root).forEach((element) => {
        const image = element.tagName === "IMG" ? null : element.querySelector("img");
        const timeline = gsap.timeline({ scrollTrigger: { trigger: element, start: "top 85%", once: true } });
        timeline.fromTo(element, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "power4.inOut" });
        if (image) timeline.fromTo(image, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "power3.out" }, 0);
      });

      // Cards and rows fade up, staggered per group.
      const groups = new Map<Element, HTMLElement[]>();
      gsap.utils.toArray<HTMLElement>("[data-reveal], .value-card, .usp-grid article, .product-card, .product-list-grid article, .marine-product, .service-list-grid article, .contact-detail-item, .mission-grid article, .capacity-card", root).forEach((element) => {
        const parent = element.parentElement ?? root;
        groups.set(parent, [...(groups.get(parent) ?? []), element]);
      });
      groups.forEach((elements, parent) => {
        gsap.fromTo(
          elements,
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: parent, start: "top 85%", once: true } },
        );
      });
    }, root);
    return () => {
      context.revert();
      splits.forEach((split) => split.revert());
    };
  }, [scope]);
}

function PageReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref);
  return <div ref={ref}>{children}</div>;
}

export function MotionShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, duration: 1.1 });
    let frame = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    lenis.on("scroll", ScrollTrigger.update);
    const onAnchor = (event: MouseEvent | Event) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href")?.slice(1);
      const element = id ? document.getElementById(id) : null;
      if (element) {
        event.preventDefault();
        lenis.scrollTo(element, { offset: -96, duration: 1 });
      }
    };
    document.addEventListener("click", onAnchor);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onAnchor);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const update = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(update, 260);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <div className="motion-scope">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          className="route-page"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.38, ease: [0.65, 0, 0.15, 1] }}
        >
          <PageReveal>{children}</PageReveal>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || sessionStorage.getItem("cinalt-preloaded")) return;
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

export function ScrollProgress() {
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>(".scroll-progress span");
    if (!bar) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div className="scroll-progress" aria-hidden="true"><span /></div>;
}

export function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        node.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      });
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      node.dataset.label = target?.dataset.cursor ?? "";
      node.classList.toggle("cursor-active", Boolean(target));
      node.classList.toggle("cursor-hidden", Boolean((event.target as HTMLElement).closest("input, textarea, select")));
    };
    window.addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("pointermove", move); };
  }, []);
  return <div ref={ref} className="cursor-orb" aria-hidden="true" />;
}

export function MagneticButton({ href, children, className = "", label }: {
  href: string;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const move = (event: MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.08;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.08;
    gsap.to(event.currentTarget, { x: gsap.utils.clamp(-8, 8, x), y: gsap.utils.clamp(-8, 8, y), duration: 0.4, ease: "power3.out" });
  };
  const reset = () => { if (ref.current) gsap.to(ref.current, { x: 0, y: 0, duration: 0.4, ease: "power3.out" }); };
  return <Link ref={ref} href={href} className={className} data-cursor={label ?? "Explore"} onMouseMove={move} onMouseLeave={reset}>{children}</Link>;
}

export function Counter({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setCount(value); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - start) / 900, 1);
        setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      observer.disconnect();
    }, { threshold: 0.6 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);
  return <span ref={ref} aria-label={`${value.toLocaleString()}${suffix} ${label}`}>{count.toLocaleString()}{suffix}</span>;
}

export function MobileActionBar() {
  return (
    <nav className="mobile-action-bar" aria-label="Quick contact">
      <a href="tel:+2342014606130" data-cursor="Call">Call Lagos <span aria-hidden="true">☎</span></a>
      <Link href="/contact-us?topic=quote" data-cursor="Quote">Request a quote <span aria-hidden="true">→</span></Link>
    </nav>
  );
}
