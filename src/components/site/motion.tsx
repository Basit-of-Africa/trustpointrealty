"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Scroll reveals. Any element marked `data-reveal` (optionally "left" or
 * "right") fades/slides in the first time it scrolls into view; a
 * `--reveal-delay` style staggers groups of cards.
 *
 * The hidden starting state only applies once this script has run (it adds
 * `reveal-ready` to <html>), so without JavaScript nothing is ever hidden.
 * Visitors who prefer reduced motion see everything immediately.
 */
export function RevealOnScroll() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.setAttribute("data-revealed", "");
          io.unobserve(el);
          // Once the reveal has played, drop the markers so the element's own
          // (faster) hover transitions apply again.
          const delay = parseFloat(getComputedStyle(el).getPropertyValue("--reveal-delay")) || 0;
          setTimeout(() => {
            el.removeAttribute("data-reveal");
            el.removeAttribute("data-revealed");
          }, delay + 900);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    document.querySelectorAll("[data-reveal]:not([data-revealed])").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

/**
 * A number that counts up from zero when it first comes into view, keeping
 * any suffix ("700+" counts 0 → 700 then shows "+"). The server renders the
 * final value, so it is correct without JavaScript and for search engines.
 */
export function CountUp({ value, delay = 0, duration = 1600 }: { value: string; delay?: number; duration?: number }) {
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<number | null>(null); // null = render final value

  useEffect(() => {
    const el = ref.current;
    if (!el || !match || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      setShown(0);
      timer = setTimeout(() => {
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(Math.round(target * eased));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      }, delay);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, delay, duration]);

  if (!match) return <>{value}</>;
  return (
    <span ref={ref} className="tabular-nums">
      {shown ?? target}
      <span className={shown !== null && shown < target ? "opacity-0" : "transition-opacity duration-300"}>{suffix}</span>
    </span>
  );
}
