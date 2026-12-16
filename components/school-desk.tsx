import { ExerciseBook } from "@/components/exercise-book";

/** Beside the headline on wide screens, under the buttons on small ones: schoolbooks, and an exercise book that writes itself. */
const books = [
  { title: "Science", x: 40, y: 22, w: 152, h: 34, cover: "#dfe7f2", ink: "#0b2c63" },
  { title: "Kinyarwanda", x: 16, y: 56, w: 192, h: 40, cover: "#1a5fd0", ink: "#fff" },
  { title: "English", x: 30, y: 96, w: 172, h: 36, cover: "#a9cbff", ink: "#0b2c63" },
  { title: "Mathematics", x: 8, y: 132, w: 212, h: 44, cover: "#0b2c63", ink: "#fff" },
];

export function SchoolDesk() {
  return (
    <div className="desk">
      <svg className="desk-books" aria-hidden viewBox="0 0 230 184">
        <ellipse cx="114" cy="177" rx="112" ry="5" fill="#0b2c63" opacity="0.1" />
        {books.map((b) => (
          <g key={b.title}>
            <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="6" fill={b.cover} />
            <path d={`M${b.x + 15} ${b.y}v${b.h}M${b.x + 20} ${b.y}v${b.h}M${b.x + b.w - 15} ${b.y}v${b.h}M${b.x + b.w - 20} ${b.y}v${b.h}`} stroke={b.ink} strokeWidth="1.5" opacity="0.35" />
            <text x={b.x + b.w / 2} y={b.y + b.h / 2 + 5} textAnchor="middle" fill={b.ink}>{b.title}</text>
          </g>
        ))}
        <path d="M172 56h13v34l-6.500-6-6.500 6z" fill="#e6cc62" />
      </svg>

      <ExerciseBook />
    </div>
  );
}
