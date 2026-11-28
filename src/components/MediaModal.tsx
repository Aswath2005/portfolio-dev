"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { content, type FilmItem } from "@/data/content";
import YouTubePoster from "@/components/YouTubePoster";

export type ActiveMedia = { type: "film"; item: FilmItem };

type Props = {
  media: ActiveMedia;
  onClose: () => void;
};

export default function MediaModal({ media, onClose }: Props) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), iframe, video[controls], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="media-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.25, ease: "easeOut" }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={dialogRef}
        className={`media-modal media-modal-${media.type}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="media-modal-title"
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: reducedMotion ? 0 : 0.25, ease: "easeOut" }}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="media-modal-close"
          aria-label={content.accessibility.closeDialog}
          onClick={onClose}
        >
          <span aria-hidden="true">×</span>
        </button>

        <FilmDetails item={media.item} />
      </motion.div>
    </motion.div>
  );
}

function FilmDetails({ item }: { item: FilmItem }) {
  return (
    <>
      <div className="film-modal-player">
        <a
          href={`https://www.youtube.com/watch?v=${item.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="modal-poster-link"
          aria-label={`${content.accessibility.playFilm}: ${item.title}`}
        >
          <YouTubePoster id={item.id} title={item.title} />
          <span className="modal-play-label">
            {content.accessibility.playFilm} <span aria-hidden="true">↗</span>
          </span>
        </a>
      </div>
      <div className="media-modal-details">
        <p className="eyebrow">{content.modal.filmEyebrow}</p>
        <h2 id="media-modal-title">{item.title}</h2>
        {item.subtitle ? <p className="modal-description">{item.subtitle}</p> : null}
        {item.description ? <p className="modal-description">{item.description}</p> : null}
        <dl className="modal-credits">
          <div>
            <dt>{content.modal.roleLabel}</dt>
            <dd>{item.role}</dd>
          </div>
          {item.year ? (
            <div>
              <dt>{content.modal.yearLabel}</dt>
              <dd>{item.year}</dd>
            </div>
          ) : null}
          {item.production ? (
            <div>
              <dt>{content.modal.productionLabel}</dt>
              <dd>{item.production}</dd>
            </div>
          ) : null}
          {item.credits?.length ? (
            <div>
              <dt>{content.modal.creditsLabel}</dt>
              <dd>{item.credits.join(" · ")}</dd>
            </div>
          ) : null}
        </dl>
        {item.behindTheScenes?.length ? (
          <div className="modal-bts">
            {item.behindTheScenes.map((photo) => (
              <Image
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={960}
                height={640}
                unoptimized
              />
            ))}
          </div>
        ) : null}
      </div>
    </>
  );
}
