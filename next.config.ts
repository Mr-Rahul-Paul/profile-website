import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

// Plugins are named by string so they work with Turbopack.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"], // tables, strikethrough, autolinks
    rehypePlugins: ["rehype-slug"], // id on every heading, for #links
  },
});

export default withMDX(nextConfig);
