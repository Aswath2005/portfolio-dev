"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";

type PlayerVisibility = {
  activePlayer: string | null;
  updateVisibility: (playerId: string, ratio: number | null) => void;
};

const PlayerVisibilityContext = createContext<PlayerVisibility | null>(null);

export function YouTubeAutoplayProvider({ children }: { children: ReactNode }) {
  const [visiblePlayers, setVisiblePlayers] = useState<Record<string, number>>({});
  const updateVisibility = useCallback((playerId: string, ratio: number | null) => {
    setVisiblePlayers((current) => {
      const next = { ...current };
      if (ratio !== null && ratio >= 0.5) {
        next[playerId] = ratio;
      } else {
        delete next[playerId];
      }
      return next;
    });
  }, []);

  const activePlayer = useMemo(
    () =>
      Object.entries(visiblePlayers).reduce<{ id: string | null; ratio: number }>(
        (active, [id, ratio]) => (ratio > active.ratio ? { id, ratio } : active),
        { id: null, ratio: 0 },
      ).id,
    [visiblePlayers],
  );

  return (
    <PlayerVisibilityContext.Provider value={{ activePlayer, updateVisibility }}>
      {children}
    </PlayerVisibilityContext.Provider>
  );
}

type Props = {
  id: string;
  title: string;
  controls?: boolean;
  className?: string;
  useSaveDataFallback?: boolean;
};

type NavigatorWithConnection = Navigator & {
  connection?: { saveData?: boolean };
};

export default function YouTubeAutoplay({
  id,
  title,
  controls = true,
  className = "",
  useSaveDataFallback = false,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const playerId = useId();
  const context = useContext(PlayerVisibilityContext);
  const reducedMotion = useReducedMotion();
  const [saveData, setSaveData] = useState<boolean | null>(
    useSaveDataFallback ? null : false,
  );

  if (!context) {
    throw new Error("YouTubeAutoplay must be used inside YouTubeAutoplayProvider.");
  }

  const { activePlayer, updateVisibility } = context;

  useEffect(() => {
    if (!useSaveDataFallback) return;
    const isMobile = window.matchMedia("(max-width: 760px)").matches;
    const connection = (navigator as NavigatorWithConnection).connection;
    setSaveData(isMobile && Boolean(connection?.saveData));
  }, [useSaveDataFallback]);

  const autoplayAllowed = saveData === false;

  useEffect(() => {
    const element = ref.current;
    if (!element || !autoplayAllowed) {
      updateVisibility(playerId, null);
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      updateVisibility(playerId, null);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        updateVisibility(
          playerId,
          entry.isIntersecting && entry.intersectionRatio >= 0.5
            ? entry.intersectionRatio
            : null,
        );
      },
      { threshold: [0, 0.5, 1] },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      updateVisibility(playerId, null);
    };
  }, [autoplayAllowed, playerId, updateVisibility]);

  const src =
    `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}` +
    `&controls=${controls ? 1 : 0}&modestbranding=1&rel=0&playsinline=1`;
  const shouldPlay =
    autoplayAllowed &&
    activePlayer === playerId &&
    !reducedMotion;

  return (
    <div ref={ref} className={`youtube-player ${className}`}>
      {shouldPlay ? (
        <iframe
          src={src}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
          alt={title}
          className="youtube-thumbnail"
        />
      )}
    </div>
  );
}
