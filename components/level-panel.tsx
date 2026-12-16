import Image from "next/image";
import Link from "next/link";
import { Icon, Tile, type IconName } from "@/components/icon";
import type { Level } from "@/content/school";

// How far each row of the grid is pushed in, in cells. Gives the stepped left edge.
const steps = [2, 0, 2, 3, 1, 3, 0, 1, 2, 3, 1, 2, 0, 2, 1, 3, 2, 0, 1, 2];
const edge = steps.flatMap((x, row) => [`${x * 36}px ${row * 36}px`, `${x * 36}px ${(row + 1) * 36}px`]);
const clipPath = `polygon(${edge.join(",")}, 100% 100%, 100% 0)`;

export function LevelPanel({ level }: { level: Level }) {
  return (
    <section className="panel" style={{ "--c": level.color } as React.CSSProperties}>
      <div className="panel-copy">
        <Tile name={level.slug as IconName} color={level.color} size={46} />
        <p className="panel-name">{level.name}</p>
        <h3>{level.headline}</h3>
        <p className="panel-text">{level.intro}</p>
        <div className="actions">
          <Link href={`/register?level=${level.slug}`} className="btn btn-primary">Register</Link>
          <Link href={`/academics/${level.slug}`} className="btn">About {level.name}</Link>
        </div>
        <ul>
          {level.learn.slice(0, 3).map((x) => (
            <li key={x.title}><span><Icon name="check" /></span><div><b>{x.title}</b>{x.text}</div></li>
          ))}
        </ul>
      </div>
      <div className="panel-visual">
        <div className="panel-grid" style={{ clipPath }} />
        <div className="panel-window">
          {level.photo ? (
            <Image src={level.photo.src} alt={level.photo.alt} fill sizes="(max-width: 1000px) 100vw, 620px" style={{ objectPosition: level.photo.focus }} />
          ) : (
            <div className="panel-steps">
              <h4>{level.steps?.title}</h4>
              <ol>{level.steps?.items.map((s) => <li key={s}>{s}</li>)}</ol>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
