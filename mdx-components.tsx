import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import Figure from "./components/blogs/Figure";

// Styles for every element a post's Markdown can produce.
// Black page, white text: headings large, body small.
const components: MDXComponents = {
  h2: (props) => (
    <h2
      className="mt-14 mb-4 text-[22px] sm:text-2xl font-medium leading-snug tracking-tight text-white scroll-mt-20"
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="mt-10 mb-3 text-lg font-medium leading-snug text-white scroll-mt-20"
      {...props}
    />
  ),
  p: (props) => (
    <p className="my-5 text-[15px] leading-[1.75] text-neutral-200" {...props} />
  ),
  a: ({ href = "", ...props }) => {
    const cls =
      "text-white underline underline-offset-4 decoration-neutral-600 hover:decoration-white transition-colors";
    return href.startsWith("/") || href.startsWith("#") ? (
      <Link href={href} className={cls} {...props} />
    ) : (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...props} />
    );
  },
  strong: (props) => <strong className="font-medium text-white" {...props} />,
  em: (props) => <em className="italic" {...props} />,
  ul: (props) => (
    <ul
      className="my-5 space-y-2 pl-5 list-disc marker:text-neutral-600 text-[15px] leading-[1.75] text-neutral-200"
      {...props}
    />
  ),
  ol: (props) => (
    <ol
      className="my-5 space-y-2 pl-5 list-decimal marker:text-neutral-500 marker:font-mono marker:text-xs text-[15px] leading-[1.75] text-neutral-200"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="my-6 border-l border-neutral-600 pl-4 text-neutral-400 [&>p]:text-neutral-400"
      {...props}
    />
  ),
  hr: () => <hr className="my-12 border-neutral-800" />,
  // Inline code. Code inside <pre> is reset below.
  code: (props) => (
    <code
      className="font-mono text-[13px] text-white bg-neutral-900 border border-neutral-800 rounded-[3px] px-1 py-px"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="my-6 overflow-x-auto rounded-[3px] border border-neutral-800 bg-neutral-950 p-4 font-mono text-[13px] leading-relaxed text-neutral-100 [&>code]:border-0 [&>code]:bg-transparent [&>code]:p-0"
      {...props}
    />
  ),
  table: (props) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse text-[14px] text-neutral-200" {...props} />
    </div>
  ),
  th: (props) => (
    <th
      className="border-b border-neutral-700 py-2 pr-4 text-left font-mono text-xs font-normal text-neutral-400"
      {...props}
    />
  ),
  td: (props) => <td className="border-b border-neutral-900 py-2 pr-4 align-top" {...props} />,
  // Plain Markdown images: ![alt](/blogs/slug/file.png)
  // For sized, optimised images use <Figure src={imported} /> instead.
  img: ({ alt = "", ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      loading="lazy"
      decoding="async"
      className="my-8 w-full rounded-[3px] border border-neutral-800"
      {...props}
    />
  ),
  Figure,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
