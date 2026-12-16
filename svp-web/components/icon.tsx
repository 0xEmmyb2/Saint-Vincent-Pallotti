const paths = {
  daycare: "M12 8a4 4 0 100 8 4 4 0 000-8zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400",
  kindergarten: "M8 3.500h8v8H8zM3.500 11.500h8.500v8.500H3.500zM12 11.500h8.500v8.500H12z",
  primary: "M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5v13",
  secondary: "M12 5L2.5 9.5 12 14l9.5-4.500zM6.500 11.500V16c1.500 1.500 3.500 2 5.500 2s4-.5 5.500-2v-4.500M21.500 9.500V15",
  "special-needs": "M12 20s-7.500-4.500-7.500-10A4.200 4.200 0 0112 7.500 4.200 4.200 0 0119.500 10c0 5.500-7.500 10-7.500 10z",
  cambridge: "M12 3.500a8.500 8.500 0 100 17 8.500 8.500 0 000-17zM3.500 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17",
  tvet: "M14.500 6.500a4 4 0 015-1l-2.500 2.500 1 2 2 .5 1.500-2.500a4.500 4.500 0 01-6 5L8 20.500 3.500 16l7.500-7.500",
  guide: "M12 3.500a8.500 8.500 0 100 17 8.500 8.500 0 000-17zM15.500 8.500l-2 5-5 2 2-5z",
  staff: "M9 11.500a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM2.500 19.500c0-3.500 2.500-5.500 6.500-5.500s6.500 2 6.500 5.500M16 5a3.300 3.300 0 010 6.200M18 14.500c2.300.6 3.500 2.400 3.500 5",
  story: "M4 20V9l8-5 8 5v11M2.500 20h19M9.500 20v-5h5v5M12 9v.01",
  results: "M5 20v-6M12 20V5M19 20V10",
  blog: "M6 3.500h8.500L19 8v12.500H6zM9 11.500h7M9 15.500h7",
  announcements: "M4 10v4h3l9 4.500v-13L7 10zM19.500 9.500c1 1.500 1 3.500 0 5M8 14.500l1 5h2.500",
  check: "M5.500 12.500l4.500 4.500 9-10",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}

/** Glossy rounded icon tile. */
export function Tile({ name, color, size = 32 }: { name: IconName; color: string; size?: number }) {
  return (
    <span className="tile" style={{ background: color, width: size, height: size, borderRadius: size * 0.28 }}>
      <Icon name={name} />
    </span>
  );
}
