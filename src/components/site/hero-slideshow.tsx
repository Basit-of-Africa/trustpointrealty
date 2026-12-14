"use client";

import { useEffect, useState } from "react";

const SLIDE_MS = 7000;

/**
 * Cinematic background for the homepage hero: each photo slowly zooms and
 * drifts (Ken Burns), slides crossfade, and thin progress bars show and
 * control the current slide. Visitors who prefer reduced motion get a still.
 */
export function HeroSlideshow({ slides }: { slides: string[] }) {
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0); // restarts the timer after a manual jump
  const [still, setStill] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (still) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [index, cycle, still, slides.length]);

  return (
    <>
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        {slides.map((src, i) => (
          <div
            key={src}
            className="absolute inset-0 transition-opacity duration-[1800ms] ease-in-out"
            style={{ opacity: i === index ? 1 : 0 }}
          >
            <div
              className={`absolute -inset-[4%] bg-cover bg-center [filter:saturate(1.1)_contrast(1.08)] ${
                i === index && !still ? (i % 2 ? "hero-kenburns-b" : "hero-kenburns-a") : ""
              }`}
              style={{ backgroundImage: `url("${src}")` }}
            />
          </div>
        ))}
      </div>

      {slides.length > 1 && (
        <div className="absolute right-[70px] bottom-[190px] z-10 short:bottom-[160px] hidden gap-2 lg:flex lg:right-[max(70px,calc((100vw-1240px)/2+70px))]">
          {slides.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => {
                setIndex(i);
                setCycle((c) => c + 1);
              }}
              className="group relative h-6 w-10"
              aria-label={`Show slide ${i + 1} of ${slides.length}`}
              aria-current={i === index}
            >
              <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/30 group-hover:bg-white/50">
                {i === index && (
                  <span
                    key={`${index}-${cycle}`}
                    className={`block h-full bg-accent-500 ${still ? "w-full" : "hero-progress"}`}
                    style={{ animationDuration: `${SLIDE_MS}ms` }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
