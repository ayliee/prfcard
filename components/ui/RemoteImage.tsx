"use client";

import { useState } from "react";

interface RemoteImageProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  className: string;
  decorative?: boolean;
}

export function RemoteImage({
  src,
  fallbackSrc,
  alt,
  className,
  decorative = false,
}: RemoteImageProps) {
  const [hasFailed, setHasFailed] = useState(false);

  return (
    <img
      key={src}
      src={hasFailed ? fallbackSrc : src}
      alt={decorative ? "" : alt}
      aria-hidden={decorative || undefined}
      className={className}
      draggable={false}
      decoding="async"
      onError={() => setHasFailed(true)}
    />
  );
}
