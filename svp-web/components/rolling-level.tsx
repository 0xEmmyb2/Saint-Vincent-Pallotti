"use client";

import { useEffect, useState } from "react";
import { Tile, type IconName } from "@/components/icon";
import { levels } from "@/content/school";

/** The headline word that rolls through the levels. */
export function RollingLevel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % levels.length), 2600);
    return () => clearInterval(t);
  }, []);
  const l = levels[i];
  return (
    <span className="roll" aria-hidden>
      <span key={l.slug}>
        <Tile name={l.slug as IconName} color={l.color} size={74} />
        {l.name}
      </span>
    </span>
  );
}
