import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { IMAGES } from "@/config/images";

type Ratio = "3/4" | "16/9" | "4/5" | "1/1";

const ratioClass: Record<Ratio, string> = {
  "3/4": "aspect-[3/4]",
  "16/9": "aspect-[16/9]",
  "4/5": "aspect-[4/5]",
  "1/1": "aspect-square",
};

export function SmartImage({
  src,
  alt,
  ratio = "3/4",
  fallback = IMAGES.placeholders.teacher,
  className,
  imgClassName,
  priority = false,
  objectPosition = "top center",
}: {
  src: string;
  alt: string;
  ratio?: Ratio;
  fallback?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  objectPosition?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [current, setCurrent] = useState(src);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, [current]);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-2xl bg-navy-soft",
        ratioClass[ratio],
        className,
      )}
    >
      {!loaded && <div className="shimmer absolute inset-0" aria-hidden="true" />}
      <img
        ref={imgRef}
        src={current}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (current !== fallback) setCurrent(fallback);
          else setLoaded(true);
        }}
        style={{ objectPosition }}
        className={cn(
          "h-full w-full object-cover transition-opacity duration-700",
          loaded ? "opacity-100" : "opacity-0",
          imgClassName,
        )}
      />
    </div>
  );
}
