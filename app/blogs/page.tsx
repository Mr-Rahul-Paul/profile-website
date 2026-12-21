import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getPosts } from "@/lib/blogs";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Notes on things I built, broke and learned.",
  alternates: { canonical: "/blogs" },
};

export default async function BlogsIndex() {
  const posts = await getPosts();

  return (
    <>
      <div className="max-w-170 mx-auto px-6 sm:px-8 pt-6">
        <h1 className="text-[34px] sm:text-[40px] font-normal tracking-tight leading-tight text-white mb-2">
          Blogs
        </h1>
        <p className="text-[14px] text-neutral-400 mb-12">
          Notes on things I built, broke and learned.
        </p>

        {posts.length === 0 ? (
          <p className="font-mono text-xs text-neutral-500">Nothing here yet.</p>
        ) : (
          <ul className="border-t border-neutral-800">
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-neutral-800">
                <Link
                  href={`/blogs/${post.slug}`}
                  className="group grid grid-cols-1 sm:grid-cols-[110px_1fr] gap-x-6 gap-y-1 py-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  <time
                    dateTime={post.date}
                    className="font-mono text-xs text-neutral-500 sm:pt-1.5"
                  >
                    {formatDate(post.date)}
                  </time>
                  <div>
                    <h2 className="text-lg text-white leading-snug group-hover:underline underline-offset-4 decoration-neutral-600">
                      {post.title}
                      {post.draft && (
                        <span className="ml-2 align-middle font-mono text-[10px] text-neutral-500 border border-neutral-700 px-1 py-px rounded-[3px]">
                          draft
                        </span>
                      )}
                    </h2>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-neutral-400">
                      {post.summary}
                    </p>
                    <p className="mt-2 font-mono text-[11px] text-neutral-600">
                      {post.readingMinutes} min read
                      {post.tags?.length ? ` · ${post.tags.join(" · ")}` : ""}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
