import Image from "next/image";

type SiteImageProps = {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  quality?: number;
  fill?: boolean;
};

export function SiteImage({
  src,
  alt,
  className,
  width = 1600,
  height = 1000,
  priority = false,
  sizes = "(max-width: 680px) 100vw, (max-width: 1100px) 90vw, 1200px",
  quality = 80,
  fill = false,
}: SiteImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      width={width}
      height={height}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      sizes={sizes}
      quality={quality}
      // fill={fill}
    />
  );
}
