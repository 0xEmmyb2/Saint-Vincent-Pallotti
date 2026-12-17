import Image from "next/image";
import Link from "next/link";
import { Contact } from "@/components/contact";
import { FeeCards } from "@/components/fee-cards";
import { Tile } from "@/components/icon";
import { LevelPanel } from "@/components/level-panel";
import { AnnouncementList, PostCard } from "@/components/news";
import { RollingLevel } from "@/components/rolling-level";
import { SchoolDesk } from "@/components/school-desk";
import { Slideshow } from "@/components/slideshow";
import { getAnnouncements, posts } from "@/content/news";
import { levels, media, showcase } from "@/content/school";

const results = [
  { n: "25th", t: "in Rwanda at Ordinary Level" },
  { n: "2nd", t: "in Kicukiro District at Ordinary Level" },
  { n: "43rd", t: "in Rwanda at primary level" },
];

export default async function Home() {
  const notices = (await getAnnouncements()).slice(0, 3);
  return (
    <>
      <div className="rails">
        <section className="hero wrap">
          <SchoolDesk />
          <Link href="/#results" className="badge">
            <Tile name="results" color="#1a5fd0" size={24} />
            25th in Rwanda at O-Level, 2023/24
          </Link>
          <h1>
            A place for every child
            <span className="sr-only">
              {" "}
              in daycare, kindergarten, primary, secondary, special needs,
              Cambridge and vocational training
            </span>
            <span className="hero-line" aria-hidden>
              in <RollingLevel />
            </span>
          </h1>
          <p className="hero-mission">
            Guided by the Pallottine Missionary Sisters&apos; call to revive
            faith and rekindle love, we help every child, from daycare to
            vocational training, grow in knowledge, faith and character, ready
            to strive beyond and serve others.
          </p>
          <div className="actions">
            <Link href="/register" className="btn btn-primary">
              Register a student
            </Link>
            <Link href="/contact" className="btn">
              Plan a visit
            </Link>
          </div>
        </section>
        <Slideshow cards={showcase} />
        <i className="plus" aria-hidden />
        <i className="plus plus-r" aria-hidden />
      </div>

      <section className="home-notices">
        <div className="wrap staff-group">
          <div>
            <h2>Announcements</h2>
            <Link href="/announcements">All announcements</Link>
          </div>
          <AnnouncementList items={notices} />
        </div>
      </section>

      <div id="levels" className="rails rails-levels">
        <h2 className="rails-title">Seven ways to learn here</h2>
        {levels.map((l) => (
          <LevelPanel key={l.slug} level={l} />
        ))}
        <i className="plus" aria-hidden />
        <i className="plus plus-r" aria-hidden />
      </div>

      <section id="results" className="band results">
        <div className="wrap">
          <h2>Among the best results in Rwanda</h2>
          <dl>
            {results.map((r) => (
              <div key={r.n}>
                <dt>{r.t}</dt>
                <dd>{r.n}</dd>
              </div>
            ))}
          </dl>
          <p className="source">
            2023/2024 national examinations.{" "}
            <a href="https://www.nesa.gov.rw/fileadmin/user_upload/NESA/Ressources/Reports/School_Performance_Rankings_2023-2024_National_Examination_Results_1.pdf">
              Rankings published by NESA
            </a>
          </p>
        </div>
      </section>

      <section id="story" className="band">
        <div className="wrap split">
          <div className="photo photo-wide">
            <Image
              src={media.campus.src}
              alt={media.campus.alt}
              fill
              sizes="(max-width: 1000px) 100vw, 620px"
            />
          </div>
          <div>
            <h2>Run by the Pallottine Sisters</h2>
            <p>
              The Pallottine Missionary Sisters have served in Rwanda since
              1977. On 12 October 2022, Antoine Cardinal Kambanda blessed the
              new school building, which made room for 1,800 students.
            </p>
            <p>
              Saint Vincent Pallotti believed everyone is called to serve. That
              idea shapes how we teach, pray and look after one another.
            </p>
            <Link href="/staff" className="btn">
              Meet the staff
            </Link>
          </div>
        </div>
      </section>

      <section className="band fees-band">
        <div className="wrap center">
          <h2>Fees for each level</h2>
          <FeeCards />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="title-row">
            <h2>From the blog</h2>
            <Link href="/blog">All posts</Link>
          </div>
          <div className="posts">
            {posts.slice(0, 3).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </>
  );
}
