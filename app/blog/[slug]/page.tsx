import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Contact } from "@/components/contact";
import { PostCard } from "@/components/news";
import { formatDate, posts } from "@/content/news";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return (
    <>
      <article className="article wrap">
        <header>
          <p className="post-meta">{post.topic}, <time dateTime={post.date}>{formatDate(post.date)}</time></p>
          <h1>{post.title}</h1>
          <p className="lead">{post.summary}</p>
        </header>
        {post.photo && (
          <div className="photo article-photo">
            <Image src={post.photo.src} alt={post.photo.alt} fill preload sizes="(max-width: 1240px) 100vw, 1200px" />
          </div>
        )}
        <div className="prose">
          {post.body.map((b) => (b.startsWith("## ") ? <h2 key={b}>{b.slice(3)}</h2> : <p key={b}>{b}</p>))}
          {post.source && <p className="prose-source">Source: <a href={post.source.href}>{post.source.label}</a></p>}
        </div>
      </article>
      <section className="band">
        <div className="wrap">
          <h2>More from the blog</h2>
          <div className="posts">{posts.filter((p) => p !== post).map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
      <Contact />
    </>
  );
}
