"use client";

import { useEffect, useRef } from "react";

/**
 * <img> that swaps to a fallback URL if the primary file is missing.
 * Lets real photos be dropped into /public later without touching code.
 */
export default function SmartImage({
  src,
  fallback,
  alt,
  className = "",
}: {
  src: string;
  fallback?: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef<HTMLImageElement>(null);

  const swapToFallback = (img: HTMLImageElement) => {
    if (fallback && img.dataset.fellBack !== "1") {
      img.dataset.fellBack = "1";
      img.src = fallback;
    }
  };

  // The 404 can fire before hydration attaches onError; catch that case on mount.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) swapToFallback(img);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      onError={(e) => swapToFallback(e.currentTarget)}
    />
  );
}
