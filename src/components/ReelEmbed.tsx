"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  url: string;
  ratio?: "9 / 16" | "4 / 5" | "1 / 1";
  cropTop?: number;
  className?: string;
};

export default function ReelEmbed({
  url,
  ratio = "9 / 16",
  cropTop = 60,
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  const id = url
    .split("?")[0]
    .match(/\/(?:reel|p)\/([A-Za-z0-9_-]+)/)?.[1];

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  if (!id) return null;

  return (
    <div className={`reel-embed-wrapper ${className}`}>
      <div
        ref={ref}
        className="reel-embed-window"
        style={{ aspectRatio: ratio }}
      >
        {show ? (
          <iframe
            src={`https://www.instagram.com/reel/${id}/embed/`}
            title="Instagram reel"
            loading="lazy"
            scrolling="no"
            frameBorder="0"
            allowFullScreen
            className="reel-embed-iframe"
            style={{
              top: -cropTop,
              // Enlarge the frame so Instagram's post footer stays outside the clipped card.
              left: "-30%",
              width: "160%",
              height: 1000,
              backgroundColor: "var(--surface)",
            }}
          />
        ) : null}
      </div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="reel-view-link"
      >
        View on Instagram
      </a>
    </div>
  );
}
