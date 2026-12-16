"use client";

import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { Tile, type IconName } from "@/components/icon";
import { Crest } from "@/components/logo";
import { levels } from "@/content/school";

type Item = { icon: IconName; color: string; title: string; text: string; href: string };

const menus: { label: string; wide?: boolean; items: Item[] }[] = [
  {
    label: "Education",
    wide: true,
    items: [
      ...levels.map((l) => ({ icon: l.slug as IconName, color: l.color, title: l.name, text: l.menu, href: `/academics/${l.slug}` })),
      { icon: "guide", color: "#7d8ca3", title: "Not sure yet?", text: "Find the right level for your child", href: "/blog/choosing-the-right-level" },
    ],
  },
  {
    label: "School",
    items: [
      { icon: "staff", color: "#1a5fd0", title: "Staff", text: "Management, teachers and support", href: "/staff" },
      { icon: "story", color: "#0b2c63", title: "Our story", text: "Run by the Pallottine Sisters", href: "/#story" },
      { icon: "results", color: "#46566e", title: "Results", text: "National rankings for 2023/24", href: "/#results" },
    ],
  },
  {
    label: "News",
    items: [
      { icon: "announcements", color: "#1a5fd0", title: "Announcements", text: "Term dates, exams and admissions", href: "/announcements" },
      { icon: "blog", color: "#46566e", title: "Blog", text: "School stories and advice for parents", href: "/blog" },
    ],
  },
];

function MenuItem({ item, onClick }: { item: Item; onClick: () => void }) {
  return (
    <Link href={item.href} className="mega-item" onClick={onClick}>
      <Tile name={item.icon} color={item.color} />
      <span><b>{item.title}</b>{item.text}</span>
    </Link>
  );
}

const onScroll = (update: () => void) => {
  window.addEventListener("scroll", update, { passive: true });
  return () => window.removeEventListener("scroll", update);
};

export function Header() {
  /** Past the top of the page, the bar shrinks into a floating one in the centre. */
  const scrolled = useSyncExternalStore(onScroll, () => window.scrollY > 24, () => false);
  const [open, setOpen] = useState<number | null>(null);
  const [last, setLast] = useState(0);
  const [size, setSize] = useState({ width: 610, height: 300 });
  const [pill, setPill] = useState<{ left: number; width: number; on: boolean }>({ left: 0, width: 0, on: false });
  const [mobile, setMobile] = useState(false);
  const lists = useRef<(HTMLDivElement | null)[]>([]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const highlight = (el: HTMLElement) => setPill({ left: el.offsetLeft, width: el.offsetWidth, on: true });
  const show = (i: number) => {
    clearTimeout(timer.current);
    const list = lists.current[i];
    const button = buttons.current[i];
    if (list) setSize({ width: list.offsetWidth, height: list.offsetHeight });
    if (button) highlight(button);
    setOpen(i);
    setLast(i);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(null);
    setPill((p) => ({ ...p, on: false }));
  };
  const hideSoon = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(hide, 140);
  };
  const closeAll = () => {
    hide();
    setMobile(false);
  };

  return (
    <header
      className="site-header"
      data-scrolled={scrolled}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        if (open !== null) buttons.current[open]?.focus();
        closeAll();
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) hide();
      }}
    >
      <div className="wrap header-row">
        <Link href="/" className="brand" onClick={closeAll}>
          <Crest />
          <span>Saint Vincent Pallotti<small>Masaka, Kigali</small></span>
        </Link>

        <nav className="nav" aria-label="Main" onPointerLeave={(e) => e.pointerType === "mouse" && hideSoon()}>
          <span className="nav-pill" aria-hidden style={{ left: pill.left, width: pill.width, opacity: pill.on ? 1 : 0 }} />
          {menus.map((m, i) => (
            <button
              key={m.label}
              ref={(el) => { buttons.current[i] = el; }}
              type="button"
              aria-expanded={open === i}
              aria-controls={`menu-${i}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && show(i)}
              onClick={(e) => {
                const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
                if (open === i && !mouse) hide();
                else show(i);
              }}
              onKeyDown={(e) => {
                if (e.key !== "ArrowDown") return;
                e.preventDefault();
                show(i);
                requestAnimationFrame(() => lists.current[i]?.querySelector("a")?.focus());
              }}
            >
              {m.label}
              <svg viewBox="0 0 10 6" aria-hidden><path d="M.75.75l4 4 4-4" /></svg>
            </button>
          ))}
          <Link
            href="/fees"
            onClick={closeAll}
            onPointerEnter={(e) => {
              if (e.pointerType !== "mouse") return;
              clearTimeout(timer.current);
              setOpen(null);
              highlight(e.currentTarget);
            }}
          >
            Fees
          </Link>
        </nav>

        <div className="header-end">
          <Link href="/contact" className="btn header-contact" onClick={closeAll}>Contact us</Link>
          <Link href="/register" className="btn btn-primary" onClick={closeAll}>Register</Link>
          <button type="button" className="menu-btn" aria-expanded={mobile} aria-controls="mobile-nav" onClick={() => setMobile(!mobile)}>
            {mobile ? "Close" : "Menu"}
          </button>
        </div>

        <div
          className="mega"
          data-open={open !== null}
          onPointerEnter={() => clearTimeout(timer.current)}
          onPointerLeave={(e) => e.pointerType === "mouse" && hideSoon()}
        >
          <div className="mega-panel" style={size}>
            {menus.map((m, i) => (
              <div
                key={m.label}
                id={`menu-${i}`}
                ref={(el) => { lists.current[i] = el; }}
                className="mega-list"
                data-wide={m.wide}
                data-side={i === last ? "here" : i < last ? "left" : "right"}
                inert={open !== i}
              >
                {m.items.map((item) => <MenuItem key={item.title} item={item} onClick={closeAll} />)}
              </div>
            ))}
          </div>
        </div>
      </div>

      <nav id="mobile-nav" className="mobile-nav" hidden={!mobile} aria-label="Main">
        {menus.map((m) => (
          <div key={m.label}>
            <h2>{m.label}</h2>
            {m.items.map((item) => <MenuItem key={item.title} item={item} onClick={closeAll} />)}
          </div>
        ))}
        <Link href="/register" className="btn btn-primary" onClick={closeAll}>Register a student</Link>
        <Link href="/fees" className="btn" onClick={closeAll}>Fees</Link>
        <Link href="/contact" className="btn" onClick={closeAll}>Contact us</Link>
      </nav>
    </header>
  );
}
