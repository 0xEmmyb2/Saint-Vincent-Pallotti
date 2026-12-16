"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ShowCard } from "@/content/school";

const STEP_MS = 2600;

/** A curved fan of photo cards that keeps moving by itself. Cards with several photos change photo as they go. */
export function Slideshow({ cards }: { cards: ShowCard[] }) {
  const n = cards.length;
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const dragX = useRef<number | null>(null);
  const dragged = useRef(false);
  const active = ((step % n) + n) % n;

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [step, playing]);

  // Photos change every second step, so each one stays on screen long enough to see.
  const photo = Math.floor(Math.abs(step) / 2);

  return (
    <section className="show" aria-roledescription="carousel" aria-label="Photos of the school">
      <div
        className="show-stage"
        onPointerLeave={() => {
          dragX.current = null;
        }}
        onPointerDown={(e) => {
          dragX.current = e.clientX;
          dragged.current = false;
        }}
        onPointerUp={(e) => {
          if (dragX.current === null) return;
          const dx = e.clientX - dragX.current;
          dragX.current = null;
          if (Math.abs(dx) > 40) {
            dragged.current = true;
            setStep(step + (dx < 0 ? 1 : -1));
          }
        }}
      >
        {cards.map((card, i) => {
          let d = (i - active + n) % n;
          if (d > n / 2) d -= n;
          const a = Math.abs(d);
          const current = d === 0;
          const shown = card.slides.length ? photo % card.slides.length : 0;
          return (
            <Link
              key={card.tag + card.title}
              href={card.href}
              draggable={false}
              className="show-card"
              aria-hidden={!current}
              tabIndex={current ? 0 : -1}
              onClick={(e) => {
                if (dragged.current) {
                  e.preventDefault();
                  dragged.current = false;
                } else if (!current) {
                  e.preventDefault();
                  setStep(step + d);
                }
              }}
              style={
                {
                  "--d": d,
                  "--lift": `${a * a * 10 + a * 13}px`,
                  zIndex: 20 - a,
                  opacity: a > 3 ? 0 : 1,
                  pointerEvents: a > 3 ? "none" : undefined,
                  background: card.color,
                } as React.CSSProperties
              }
            >
              {card.slides.map((m, s) =>
                m.type === "video" ? (
                  <video key={s} src={m.src} poster={m.poster} aria-label={m.alt} autoPlay muted loop playsInline className="show-media" style={{ opacity: s === shown ? 1 : 0 }} />
                ) : (
                  <Image key={s} src={m.src} alt={m.alt} fill draggable={false} loading="eager" sizes="640px" className="show-media" style={{ opacity: s === shown ? 1 : 0, objectPosition: m.focus }} />
                ),
              )}
              <span className={card.big ? "show-text show-text-plain" : "show-text"}>
                <span className="show-tag">{card.tag}</span>
                {card.big && <span className="show-big">{card.big}</span>}
                <span className="show-title">{card.title}</span>
                {card.slides.length > 1 && (
                  <span className="show-dots" aria-hidden>
                    {card.slides.map((_, s) => (
                      <i key={s} data-on={s === shown} />
                    ))}
                  </span>
                )}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="show-controls">
        <button type="button" onClick={() => setStep(step - 1)} aria-label="Previous">
          <svg viewBox="0 0 20 20" aria-hidden><path d="M12 4l-6 6 6 6" /></svg>
        </button>
        <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
          <svg viewBox="0 0 20 20" aria-hidden><path d={playing ? "M7 4v12M13 4v12" : "M7 4l9 6-9 6z"} /></svg>
        </button>
        <button type="button" onClick={() => setStep(step + 1)} aria-label="Next">
          <svg viewBox="0 0 20 20" aria-hidden><path d="M8 4l6 6-6 6" /></svg>
        </button>
      </div>
    </section>
  );
}
