import type { CSSProperties } from "react";
import { responsiveImages } from "@/lib/image-manifest";

type ResponsiveImageProps = {
  src: string;
  alt: string;
  sizes: string;
  fill?: boolean;
  priority?: boolean;
  objectPosition?: string;
  className?: string;
  style?: CSSProperties;
  width?: number;
  height?: number;
};

export function ResponsiveImage({
  src,
  alt,
  sizes,
  fill = false,
  priority = false,
  objectPosition,
  className,
  style,
  width,
  height,
}: ResponsiveImageProps) {
  const image = responsiveImages[src];
  if (!image) throw new Error(`Missing responsive image manifest entry for ${src}`);

  const base = src.replace(/\.jpg$/, "");
  const srcSet = (format: "avif" | "webp") =>
    image.widths.map((variantWidth) => `${base}-${variantWidth}.${format} ${variantWidth}w`).join(", ");
  const fillStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
  };

  return (
    <picture style={{ display: "contents" }}>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
      <img
        src={src}
        alt={alt}
        width={width ?? image.width}
        height={height ?? image.height}
        className={className}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        style={fill ? { ...fillStyle, ...style, objectPosition } : { ...style, objectPosition }}
      />
    </picture>
  );
}
