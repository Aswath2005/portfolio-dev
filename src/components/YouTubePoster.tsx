"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  id: string;
  title: string;
  className?: string;
  priority?: boolean;
};

export default function YouTubePoster({
  id,
  title,
  className = "",
  priority = false,
}: Props) {
  const [useFallback, setUseFallback] = useState(false);
  const quality = useFallback ? "hqdefault" : "maxresdefault";

  return (
    <Image
      src={`https://img.youtube.com/vi/${id}/${quality}.jpg`}
      alt={title}
      fill
      priority={priority}
      sizes="(max-width: 760px) 100vw, 80vw"
      unoptimized
      className={className}
      onLoad={(event) => {
        if (!useFallback && event.currentTarget.naturalWidth < 300) {
          setUseFallback(true);
        }
      }}
      onError={() => {
        if (!useFallback) setUseFallback(true);
      }}
    />
  );
}
