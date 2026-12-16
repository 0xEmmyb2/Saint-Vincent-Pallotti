import Image from "next/image";
import Link from "next/link";
import { dayMonth, formatDate, type Announcement, type Post } from "@/content/news";

export function AnnouncementList({ items }: { items: Announcement[] }) {
  if (!items.length) return <p className="lead">There are no announcements right now.</p>;
  return (
    <ul className="notices">
      {items.map((a) => {
        const d = dayMonth(a.date);
        return (
          <li key={a.title}>
            <time dateTime={a.date}><b>{d.day}</b>{d.month} {d.year}</time>
            <div>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
              {a.href && <Link href={a.href}>{a.link}</Link>}
            </div>
            <span>{a.kind}</span>
          </li>
        );
      })}
    </ul>
  );
}

export function PostCard({ post, lead = false }: { post: Post; lead?: boolean }) {
  return (
    <article className={lead ? "post post-lead" : "post"}>
      {post.photo && (
        <div className="photo">
          <Image src={post.photo.src} alt="" fill sizes={lead ? "(max-width: 1000px) 100vw, 720px" : "(max-width: 1000px) 100vw, 400px"} style={{ objectPosition: post.photo.focus }} />
        </div>
      )}
      <div>
        <p className="post-meta">{post.topic}, <time dateTime={post.date}>{formatDate(post.date)}</time></p>
        <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
        <p>{post.summary}</p>
      </div>
    </article>
  );
}
