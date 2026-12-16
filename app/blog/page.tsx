import type { Metadata } from "next";
import { Contact } from "@/components/contact";
import { PostCard } from "@/components/news";
import { posts } from "@/content/news";

export const metadata: Metadata = { title: "Blog", description: "Stories and advice from Saint Vincent Pallotti School, Masaka." };

export default function BlogPage() {
  const [first, ...rest] = posts;
  return (
    <>
      <section className="band page-top">
        <div className="wrap">
          <h1>School blog</h1>
          <p className="lead">Stories from the classrooms and workshops, and advice for parents.</p>
          <div className="posts-lead"><PostCard post={first} lead /></div>
          <div className="posts">{rest.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
      <Contact />
    </>
  );
}
