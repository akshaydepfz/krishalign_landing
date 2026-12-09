type RemoteImageProps = {
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
};

export function RemoteImage({
  src,
  alt,
  className,
  fill,
  width,
  height,
  priority,
}: RemoteImageProps) {
  if (fill) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        className={`absolute inset-0 w-full h-full ${className ?? ""}`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        referrerPolicy={
          src.startsWith("/") ? undefined : ("no-referrer" as const)
        }
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      referrerPolicy={
        src.startsWith("/") ? undefined : ("no-referrer" as const)
      }
    />
  );
}