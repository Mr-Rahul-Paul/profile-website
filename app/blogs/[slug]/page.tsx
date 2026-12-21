import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getPost, getPosts } from "@/lib/blogs";

type Props = { params: Promise<{ slug: string }> };

// Every post is rendered to static HTML at build time; unknown slugs 404.
export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blogs/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      url: `/blogs/${slug}`,
      publishedTime: post.date,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.summary },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  const { default: Body } = await import(`@/content/blogs/${slug}/index.mdx`);

  return (
    <>
      <article className="max-w-170 mx-auto px-6 sm:px-8 pt-6">
        <Link
          href="/blogs"
          className="font-mono text-xs text-neutral-500 hover:text-white transition-colors"
        >
          ← cd ..
        </Link>

        <header className="mt-8 mb-12 border-b border-neutral-800 pb-8">
          <h1 className="text-[32px] sm:text-[42px] font-normal tracking-tight leading-[1.15] text-white text-balance">
            {post.title}
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-neutral-400">{post.summary}</p>
          <p className="mt-5 font-mono text-[11px] text-neutral-500">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {" · "}
            {post.readingMinutes} min read
            {post.tags?.length ? ` · ${post.tags.join(" · ")}` : ""}
          </p>
        </header>

        <Body />

        <footer className="mt-16 border-t border-neutral-800 pt-6 pb-4 flex justify-between font-mono text-xs text-neutral-500">
          <Link href="/blogs" className="hover:text-white transition-colors">
            ← all blogs
          </Link>
          <a
            href={`https://github.com/Mr-Rahul-Paul/profile-website/blob/main/content/blogs/${slug}/index.mdx`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            source ↗
          </a>
        </footer>
      </article>
    </>
  );
}
