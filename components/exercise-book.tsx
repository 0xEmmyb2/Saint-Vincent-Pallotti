"use client";

import { Caveat } from "next/font/google";
import { useEffect, useRef, useState } from "react";

// Only loaded where the book is shown.
const hand = Caveat({ weight: "600", subsets: ["latin"], preload: false });

/** What the pen writes, page by page. Keep lines to about 11 letters and pages to 3 lines. */
const pages: { title: string; lines: string[]; tick?: boolean }[] = [
  { title: "Dear parents,", lines: ["Welcome!", "Murakaza", "neza!"] },
  { title: "Maths", lines: ["20 × 9", "= 18 × 10", "= 180"], tick: true },
  { title: "Science", lines: ["Plants use", "sunlight to", "make food"] },
  { title: "Maths", lines: ["1/2 + 1/4", "= 2/4 + 1/4", "= 3/4"], tick: true },
  { title: "Our motto", lines: ["Striving", "Beyond"] },
];

const LEFT = 34;
const baseline = (line: number) => 76 + line * 40;
const at = (x: number, y: number) => `translate(${x}px, ${y}px)`;

function Paper({ title }: { title: string }) {
  return (
    <>
      <rect width="176" height="184" rx="5" fill="#fff" stroke="#c9d4e4" />
      <path d="M0 38h176M0 78h176M0 118h176M0 158h176" stroke="#cfe0fb" strokeWidth="1.5" />
      <path d="M26 0v184" stroke="#eba9a9" strokeWidth="1.5" />
      <text x={LEFT} y="32" fontSize="19" fill="#556074">{title}</text>
    </>
  );
}

/** An exercise book that fills itself in: the pen writes a page, the page turns, and so on. Click to pause. */
export function ExerciseBook() {
  const [page, setPage] = useState(0);
  const [seen, setSeen] = useState(false);
  const [paused, setPaused] = useState(false);
  const book = useRef<HTMLButtonElement>(null);
  const sheet = useRef<SVGSVGElement>(null);
  const pen = useRef<SVGGElement>(null);
  const visible = useRef(false);
  const stopped = useRef(false);
  const { title, lines, tick } = pages[page];
  const next = (page + 1) % pages.length;

  const sync = () => {
    const play = visible.current && !stopped.current;
    book.current?.getAnimations({ subtree: true }).forEach((a) => {
      if (a instanceof CSSTransition) return;
      if (play && a.playState === "paused") a.play();
      if (!play && a.playState === "running") a.pause();
    });
  };

  // Write only while the book is on screen.
  useEffect(() => {
    if (!book.current) return;
    const watch = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      if (e.isIntersecting) setSeen(true);
      sync();
    });
    watch.observe(book.current);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    const paper = sheet.current;
    const nib = pen.current;
    if (!seen || !paper || !nib || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const running: Animation[] = [];
    let live = true;
    const run = (el: Element, frames: Keyframe[], duration: number, easing = "linear") => {
      const a = el.animate(frames, { duration, easing, fill: "forwards" });
      running.push(a);
      if (!visible.current || stopped.current) a.pause();
      return a.finished;
    };
    let spot = at(LEFT, baseline(0));
    const move = (to: string, ms: number) => {
      const from = spot;
      spot = to;
      return run(nib, [{ transform: from }, { transform: to }], ms, "ease-in-out");
    };

    const write = async () => {
      await document.fonts.ready;
      if (!live) return;
      await run(nib, [{ transform: spot }, { transform: spot }], 350);
      const words = [...paper.querySelectorAll<SVGTextElement>(".book-line")];
      let end = LEFT;
      for (const [i, word] of words.entries()) {
        const width = word.getComputedTextLength();
        const y = baseline(i);
        end = LEFT + width;
        if (i) await move(at(LEFT, y), 220);
        // The nib bobs up and down as it crosses the line, and the ink appears behind it.
        const strokes = Math.max(4, Math.round(width / 4) * 2);
        const bob = Array.from({ length: strokes + 1 }, (_, n) => ({ transform: at(LEFT + (width * n) / strokes, y - (n % 2 ? 11 : 0)) }));
        spot = at(end, y);
        const ms = 250 + width * 13;
        await Promise.all([
          run(nib, bob, ms),
          run(word, [{ clipPath: "inset(-12px 100% -12px -6px)" }, { clipPath: "inset(-12px -6px -12px -6px)" }], ms),
        ]);
      }
      const mark = paper.querySelector(".book-tick");
      if (mark) {
        const y = baseline(words.length - 1);
        mark.setAttribute("transform", `translate(${end + 14} ${y - 11})`);
        await move(at(end + 14, y - 11), 260);
        await Promise.all([
          run(mark, [{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }], 450),
          run(nib, [{ transform: spot }, { transform: at(end + 21, y - 2), offset: 0.3 }, { transform: at(end + 37, y - 25) }], 450),
        ]);
        spot = at(end + 37, y - 25);
      }
      // Rest beside the page, so the finished work can be read.
      await move(at(174, 168), 350);
      await run(nib, [{ transform: spot }, { transform: spot }], 1800);
      await Promise.all([
        move(at(LEFT, baseline(0)), 900),
        run(paper, [
          { transform: "rotateY(0deg)", opacity: 1 },
          { transform: "rotateY(-88deg)", opacity: 1, offset: 0.75 },
          { transform: "rotateY(-115deg)", opacity: 0 },
        ], 900, "ease-in-out"),
      ]);
      if (live) setPage(next);
    };
    write().catch(() => {}); // Cancelled when the visitor leaves the page.
    return () => {
      live = false;
      running.forEach((a) => a.cancel());
    };
  }, [page, next, seen]);

  return (
    <button
      ref={book}
      type="button"
      className={`book ${hand.className}`}
      data-paused={paused}
      aria-label={paused ? "Play the exercise book" : "Pause the exercise book"}
      onClick={() => {
        stopped.current = !paused;
        setPaused(!paused);
        sync();
      }}
    >
      <svg viewBox="0 0 176 184" aria-hidden><Paper title={pages[next].title} /></svg>
      <svg key={page} ref={sheet} viewBox="0 0 176 184" aria-hidden>
        <Paper title={title} />
        {lines.map((l, i) => <text key={l} className="book-line" x={LEFT} y={baseline(i)} fontSize="31" fill="#1a5fd0">{l}</text>)}
        {tick && <path className="book-tick" pathLength="1" d="M0 0l7 9 16-23" fill="none" stroke="#d23b3b" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
      <svg viewBox="0 0 176 184" aria-hidden>
        <g ref={pen} className="book-pen">
          <g transform="rotate(38)">
            <path d="M0 0l-5.500-17h11z" fill="#e6cc62" />
            <path d="M0 0l-1.800-5.500h3.600z" fill="#0b2c63" />
            <rect x="-6.500" y="-74" width="13" height="57" rx="2" fill="#1a5fd0" />
            <rect x="-7.500" y="-112" width="15" height="40" rx="5" fill="#0b2c63" />
            <rect x="3" y="-106" width="3" height="28" rx="1.500" fill="#e6cc62" />
          </g>
        </g>
      </svg>
      <svg className="book-toggle" viewBox="0 0 24 24" aria-hidden><path d={paused ? "M9 7l8 5-8 5z" : "M9 7v10M15 7v10"} /></svg>
    </button>
  );
}
