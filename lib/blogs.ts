import fs from "node:fs";
import path from "node:path";

// Every post is a folder: content/blogs/<slug>/index.mdx
// with its images next to it. The folder name is the URL.
export type PostMeta = {
  title: string;
  date: string; // YYYY-MM-DD
  summary: string;
  tags?: string[];
  draft?: boolean;
};

export type Post = PostMeta & { slug: string; readingMinutes: number };

const DIR = path.join(process.cwd(), "content", "blogs");

export function getSlugs(): string[] {
  return fs
    .readdirSync(DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(DIR, d.name, "index.mdx")))
    .map((d) => d.name);
}

function readingMinutes(slug: string): number {
  const raw = fs.readFileSync(path.join(DIR, slug, "index.mdx"), "utf8");
  const words = raw
    .replace(/^(import|export)[^\n]*$/gm, "")
    .replace(/<[^>]+>/g, "")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export async function getPost(slug: string): Promise<Post> {
  const mod = await import(`@/content/blogs/${slug}/index.mdx`);
  return { ...(mod.metadata as PostMeta), slug, readingMinutes: readingMinutes(slug) };
}

/** Published posts, newest first. Drafts show in `npm run dev`, or in a build with SHOW_DRAFTS=1. */
export async function getPosts(): Promise<Post[]> {
  const posts = await Promise.all(getSlugs().map(getPost));
  return posts
    .filter((p) => !p.draft || process.env.NODE_ENV === "development" || process.env.SHOW_DRAFTS === "1")
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
