"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import ReelEmbed from "@/components/ReelEmbed";
import YouTubeAutoplay, {
  YouTubeAutoplayProvider,
} from "@/components/YouTubeAutoplay";
import { content, type ReelItem } from "@/data/content";

function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = window.requestAnimationFrame(raf);
    };

    frame = window.requestAnimationFrame(raf);
    return () => {
      window.cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return null;
}

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: reducedMotion ? 0 : 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function ReelVideo({ reel }: { reel: ReelItem }) {
  const src = reel.mp4;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inView, setInView] = useState(false);
  const reducedMotion = useReducedMotion();
  const [playbackFailed, setPlaybackFailed] = useState(false);

  useEffect(() => {
    const element = videoRef.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.5),
      { threshold: [0, 0.5, 1] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!inView || reducedMotion) {
      video.pause();
      return;
    }

    void video.play().catch(() => setPlaybackFailed(true));
  }, [inView, reducedMotion]);

  if (!src) return null;

  if (reducedMotion) {
    return reel.poster ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="reel-poster" src={reel.poster} alt={reel.label} />
    ) : (
      <div className="reel-static" aria-label={reel.label}>
        {content.reels.reducedMotionLabel}
      </div>
    );
  }

  return (
    <div className="reel-video-wrap">
      <video
        ref={videoRef}
        src={src}
        poster={reel.poster}
        muted
        loop
        playsInline
        autoPlay={inView && !playbackFailed}
        preload="metadata"
        aria-label={reel.label}
      />
      {playbackFailed ? <span className="reel-message">{reel.label}</span> : null}
    </div>
  );
}

function PortfolioContent() {
  return (
    <>
      <SmoothScroll />
      <a className="skip-link" href="#main">
        {content.accessibility.skipToContent}
      </a>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label={`${content.identity.name} — home`}>
          {content.identity.name}
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {content.navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="main">
        <section className="hero-section" id="top" aria-labelledby="hero-title">
          <div className="hero-media" aria-hidden="true">
            <YouTubeAutoplay
              id={content.hero.videoId}
              title={content.hero.videoTitle}
              controls={false}
              useSaveDataFallback
              className="hero-video-frame"
            />
            <div className="hero-overlay" />
          </div>
          <div className="hero-content">
            <Reveal>
              <p className="hero-role">{content.hero.role}</p>
              <h1 id="hero-title">{content.hero.title}</h1>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">
                  {content.hero.viewWork}
                </a>
                <a className="button button-outline" href="#contact">
                  {content.hero.contact}
                </a>
              </div>
            </Reveal>
          </div>
          <a className="hero-scroll" href="#work" aria-label={content.hero.viewWork}>
            <span />
          </a>
        </section>

        <section className="work-section section-shell" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <Reveal>
              <h2 id="work-title">{content.work.heading}</h2>
            </Reveal>
            <p>{content.work.introduction}</p>
          </div>
          <div className="film-list">
            {content.work.films.map((film, index) => (
              <Reveal key={film.id} delay={index * 0.08}>
                <article className="film-entry">
                  <YouTubeAutoplay
                    id={film.id}
                    title={`${film.title} — ${content.accessibility.workVideoTitle}`}
                    controls
                    className="film-player"
                  />
                  <div className="film-caption">
                    <div className="film-title-wrap">
                      <h3>{film.title}</h3>
                      {film.subtitle ? <p>{film.subtitle}</p> : null}
                    </div>
                    <p className="film-role">{film.role}</p>
                    {film.year ? <p className="film-year">{film.year}</p> : null}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="about-section section-shell" id="about" aria-labelledby="about-title">
          <div className="about-layout">
            <Reveal className="about-copy">
              <h2 id="about-title">{content.about.heading}</h2>
              <p>{content.about.paragraph}</p>
              <dl className="about-details">
                {content.about.details.map((detail) => (
                  <div key={detail.label}>
                    <dt>{detail.label}</dt>
                    <dd>{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal className="about-photos" delay={0.12}>
              <figure className="about-photo about-photo-primary">
                <Image
                  src={content.about.photos.portrait.src}
                  alt={content.about.photos.portrait.alt}
                  fill
                  sizes="(max-width: 760px) 72vw, 36vw"
                  unoptimized
                />
              </figure>
              <figure className="about-photo about-photo-secondary">
                <Image
                  src={content.about.photos.filming.src}
                  alt={content.about.photos.filming.alt}
                  fill
                  sizes="(max-width: 760px) 43vw, 21vw"
                  unoptimized
                />
              </figure>
            </Reveal>
          </div>
        </section>

        <section className="reels-section section-shell" id="reels" aria-labelledby="reels-title">
          <div className="section-heading">
            <Reveal>
              <h2 id="reels-title">{content.reels.heading}</h2>
            </Reveal>
            <p>{content.reels.introduction}</p>
          </div>
          <div className="reel-carousel" aria-label={content.reels.heading}>
            {content.reels.items.map((reel) => (
              reel.mp4 ? (
                <article className="reel-item" key={reel.id}>
                  <div className="reel-embed-window reel-video-window">
                    <ReelVideo reel={reel} />
                  </div>
                  <a
                    className="reel-view-link"
                    href={reel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on Instagram
                  </a>
                </article>
              ) : (
                <ReelEmbed
                  key={reel.id}
                  url={reel.url}
                  className="reel-item"
                />
              )
            ))}
          </div>
        </section>

        <footer className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-shell">
            <Reveal className="contact-intro">
              <p className="eyebrow">{content.contact.availability}</p>
              <h2 id="contact-title">{content.contact.heading}</h2>
              <p>{content.contact.introduction}</p>
            </Reveal>
            <div className="contact-bottom">
              <div className="contact-details">
                <div>
                  <span>{content.contact.labels.email}</span>
                  <p>{content.contact.email}</p>
                </div>
                <div>
                  <span>{content.contact.labels.whatsapp}</span>
                  <p>{content.contact.whatsapp}</p>
                </div>
              </div>
              <div className="social-links">
                {content.contact.socials.map((social) => (
                  <a
                    href={social.href}
                    key={social.label}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {social.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="contact-footer">
              <span>{content.contact.footer}</span>
              <a href="#top">{content.contact.backToTop}</a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}

export default function PortfolioClient() {
  return (
    <YouTubeAutoplayProvider>
      <PortfolioContent />
    </YouTubeAutoplayProvider>
  );
}
