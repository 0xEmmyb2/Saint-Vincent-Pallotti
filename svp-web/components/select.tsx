"use client";

import { useEffect, useId, useRef, useState } from "react";

export type Option = { value: string; label: string; hint?: string };
type Aria = { "aria-invalid"?: true; "aria-describedby"?: string };

/** A styled dropdown for mouse, touch, keyboard and screen readers. Sends its value with the form. */
export function Select({ id, name, options, defaultValue = "", placeholder = "Choose", disabled, onChange, label, ...aria }: {
  id: string; name?: string; options: Option[]; defaultValue?: string; placeholder?: string; disabled?: boolean;
  onChange?: (value: string) => void; label?: string;
} & Aria) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", time: 0 });
  const listId = useId();
  const chosen = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  // Keep the highlighted option in view, moving only the list and never the page.
  useEffect(() => {
    const box = list.current;
    const item = box?.children[at] as HTMLElement | undefined;
    if (!open || !box || !item) return;
    const bottom = item.offsetTop + item.offsetHeight;
    if (item.offsetTop < box.scrollTop) box.scrollTop = item.offsetTop - 6;
    else if (bottom > box.scrollTop + box.clientHeight) box.scrollTop = bottom - box.clientHeight + 6;
  }, [open, at]);

  const show = () => {
    setAt(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  };
  const pick = (i: number) => {
    const next = options[i];
    if (!next) return;
    setValue(next.value);
    setOpen(false);
    onChange?.(next.value);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = options.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(at + 1, last), ArrowUp: Math.max(at - 1, 0),
      PageDown: Math.min(at + 6, last), PageUp: Math.max(at - 6, 0), Home: 0, End: last,
    };
    if (e.key in moves) {
      e.preventDefault();
      if (open) setAt(moves[e.key]);
      else show();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) pick(at);
      else show();
    } else if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      // Typing jumps to the matching option, for example "2019" or "Mar".
      e.preventDefault();
      const recent = e.timeStamp - typed.current.time < 800;
      typed.current = { text: (recent ? typed.current.text : "") + e.key.toLowerCase(), time: e.timeStamp };
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
      if (!open) show();
      if (hit >= 0) setAt(hit);
    }
  };

  return (
    <div className="select" ref={root} data-open={open}>
      <button
        type="button" id={id} role="combobox" disabled={disabled} aria-label={label}
        aria-haspopup="listbox" aria-expanded={open} aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${at}` : undefined} {...aria}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        onBlur={(e) => {
          if (!root.current?.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <span data-empty={!chosen}>{chosen ? [chosen.label, chosen.hint].filter(Boolean).join(", ") : placeholder}</span>
        <svg viewBox="0 0 10 6" aria-hidden><path d="M.75.75l4 4 4-4" /></svg>
      </button>
      {name && <input type="hidden" name={name} value={value} />}
      <ul
        id={listId} role="listbox" ref={list} hidden={!open} aria-label={label ?? "Options"}
        onMouseDown={(e) => e.preventDefault()}
      >
        {options.map((o, i) => (
          <li
            key={o.value} id={`${listId}-${i}`} role="option" aria-selected={o.value === value} data-at={i === at}
            onPointerMove={() => {
              if (i !== at) setAt(i);
            }}
            onClick={() => pick(i)}
          >
            <span>{o.label}{o.hint && <small>{o.hint}</small>}</span>
            <svg viewBox="0 0 20 20" aria-hidden><path d="M4.500 10.500l3.500 3.500 7.500-8" /></svg>
          </li>
        ))}
      </ul>
    </div>
  );
}

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const pad = (n: number) => String(n).padStart(2, "0");
const dayOptions = Array.from({ length: 31 }, (_, i) => ({ value: pad(i + 1), label: String(i + 1) }));
const monthOptions = months.map((m, i) => ({ value: pad(i + 1), label: m }));

/** Day, month and year as three dropdowns. Sends one value, such as 2019-03-08. */
export function BirthDate({ id, name, defaultValue = "", lastYear, ...aria }: { id: string; name: string; defaultValue?: string; lastYear: number } & Aria) {
  const [date, setDate] = useState(() => {
    const [y = "", m = "", d = ""] = defaultValue.split("-");
    return { y, m, d };
  });
  const yearOptions = Array.from({ length: 60 }, (_, i) => ({ value: String(lastYear - i), label: String(lastYear - i) }));
  return (
    <div className="birth">
      <Select id={id} label="Day of birth" placeholder="Day" options={dayOptions} defaultValue={date.d} onChange={(d) => setDate((x) => ({ ...x, d }))} {...aria} />
      <Select id={`${id}-month`} label="Month of birth" placeholder="Month" options={monthOptions} defaultValue={date.m} onChange={(m) => setDate((x) => ({ ...x, m }))} {...aria} />
      <Select id={`${id}-year`} label="Year of birth" placeholder="Year" options={yearOptions} defaultValue={date.y} onChange={(y) => setDate((x) => ({ ...x, y }))} {...aria} />
      <input type="hidden" name={name} value={date.y || date.m || date.d ? `${date.y}-${date.m}-${date.d}` : ""} />
    </div>
  );
}
