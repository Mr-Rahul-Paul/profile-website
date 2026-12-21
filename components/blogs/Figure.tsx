import Image, { type StaticImageData } from "next/image";

type Props = {
  src: StaticImageData;
  alt: string;
  caption?: string;
  /** Set on the first image of a post if it is above the fold. */
  eager?: boolean;
};

// An image imported into a post (import shot from "./shot.png").
// Next knows its size up front, so nothing jumps while it loads, and it is
// served resized as AVIF/WebP with a blurred placeholder.
export default function Figure({ src, alt, caption, eager }: Props) {
  return (
    <figure className="my-10">
      <Image
        src={src}
        alt={alt}
        placeholder="blur"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        sizes="(max-width: 720px) 100vw, 680px"
        className="w-full h-auto rounded-[3px] border border-neutral-800"
      />
      {caption && (
        <figcaption className="mt-3 text-center font-mono text-[11px] text-neutral-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
