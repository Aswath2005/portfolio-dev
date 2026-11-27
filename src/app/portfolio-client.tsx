"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import MediaModal, { type ActiveMedia } from "@/components/MediaModal";
import YouTubePoster from "@/components/YouTubePoster";
import { content } from "@/data/content";

function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setIsVisible(true);
    const timer = window.setTimeout(
      () => setIsVisible(false),
      reducedMotion ? 250 : 1000,
    );

    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="preloader"
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: reducedMotion ? 0 : 0.4, ease: "easeInOut" }}
        >
          <div className="preloader-inner">
            <div className="preloader-header">
              <span className="preloader-wordmark">{content.identity.wordmark}</span>
              <span>Portfolio / Kerala, India</span>
            </div>
            <div className="preloader-title-wrap">
              <p>Light / Frame / Story</p>
              <h2>{content.identity.name}</h2>
            </div>
            <div className="preloader-footer">
              <span>Preparing the frame</span>
              <span>f/1.4</span>
            </div>
            <div className="preloader-progress" aria-hidden="true">
              <span />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1, smoothWheel: true });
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
  children: ReactNode;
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
        duration: reducedMotion ? 0 : 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <a className="wordmark" href="#top" aria-label={`${content.identity.name} — home`}>
        {content.identity.wordmark}
      </a>
      <p className="availability">
        <span aria-hidden="true" />
        {content.identity.availability}
      </p>
      <nav className="main-nav" aria-label="Main navigation">
        {content.navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="hero-section" id="top" aria-labelledby="hero-title">
      <motion.div
        className="hero-background"
        initial={reducedMotion ? false : { scale: 1.035 }}
        animate={{ scale: 1 }}
        transition={{ duration: reducedMotion ? 0 : 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src={content.hero.image.src}
          alt={content.hero.image.alt}
          fill
          priority
          sizes="100vw"
          unoptimized
        />
      </motion.div>
      <div className="hero-overlay" />
      <div className="hero-content">
        <Reveal>
          <p className="hero-role">{content.hero.role}</p>
          <h1 id="hero-title">{content.hero.title}</h1>
          <p className="hero-tagline">{content.hero.tagline}</p>
          <p className="hero-introduction">{content.hero.introduction}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              {content.hero.viewWork}
              <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-outline" href="#contact">
              {content.hero.contact}
            </a>
          </div>
        </Reveal>
      </div>
      <a className="hero-scroll" href="#work">
        <span>{content.hero.scrollLabel}</span>
        <i aria-hidden="true" />
      </a>
    </section>
  );
}

function WorkSection({ onSelect }: { onSelect: (media: ActiveMedia) => void }) {
  return (
    <section className="work-section section-shell" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <Reveal>
          <p className="eyebrow">On screen</p>
          <h2 id="work-title">{content.work.heading}</h2>
        </Reveal>
        <p>{content.work.introduction}</p>
      </div>
      <div className="projects-grid">
        {content.work.films.map((film, index) => (
          <Reveal
            className={`project-reveal project-reveal-${index + 1}`}
            key={film.id}
            delay={index * 0.08}
          >
            <button
              type="button"
              className="project-card"
              onClick={() => onSelect({ type: "film", item: film })}
              aria-haspopup="dialog"
              aria-label={`${film.title}, ${film.role}${film.year ? `, ${film.year}` : ""}`}
            >
              <span className="project-image">
                <YouTubePoster id={film.id} title={film.title} />
                <span className="project-open" aria-hidden="true">↗</span>
              </span>
              <span className="project-caption">
                <span>
                  <span className="project-title">{film.title}</span>
                  {film.subtitle ? <span className="project-subtitle">{film.subtitle}</span> : null}
                </span>
                <span className="project-meta">
                  <span>{film.role}</span>
                  {film.year ? <span>{film.year}</span> : null}
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-layout section-shell">
        <Reveal className="about-image">
          <Image
            src={content.about.photo.src}
            alt={content.about.photo.alt}
            fill
            sizes="(max-width: 760px) 100vw, 42vw"
            unoptimized
          />
        </Reveal>
        <Reveal className="about-copy" delay={0.1}>
          <p className="eyebrow">{content.about.eyebrow}</p>
          <h2 id="about-title">{content.about.heading}</h2>
          <p className="about-description">{content.about.paragraph}</p>
          <dl className="about-details">
            {content.about.details.map((detail) => (
              <div key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function ReelCard({
  reel,
  active,
  onPlay,
  onClose,
}: {
  reel: (typeof content.reels.items)[number];
  active: boolean;
  onPlay: () => void;
  onClose: () => void;
}) {
  if (active) {
    return (
      <div className="reel-card">
        <div className="reel-frame">
          <iframe
            src={`https://www.instagram.com/reel/${reel.id}/embed/?autoplay=1`}
            title={`${content.accessibility.playReel}: ${reel.label}`}
            loading="eager"
            scrolling="no"
            frameBorder="0"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
          <button
            type="button"
            className="reel-close"
            aria-label={content.reels.closePlayerLabel}
            onClick={onClose}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <span className="reel-caption">{reel.label}</span>
      </div>
    );
  }

  return (
    <button
      type="button"
      className="reel-card"
      onClick={onPlay}
      aria-label={`${content.accessibility.playReel}: ${reel.label}`}
    >
      <span className="reel-image">
        <Image
          src={reel.poster}
          alt=""
          fill
          sizes="(max-width: 760px) 75vw, (max-width: 1080px) 33vw, 25vw"
          unoptimized
        />
        <span className="reel-play" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M8 5.5v13l10-6.5z" />
          </svg>
        </span>
      </span>
      <span className="reel-caption">{reel.label}</span>
    </button>
  );
}

function ReelsSection() {
  const [activeReelId, setActiveReelId] = useState<string | null>(null);

  return (
    <section className="reels-section section-shell" id="reels" aria-labelledby="reels-title">
      <div className="section-heading reels-heading">
        <Reveal>
          <p className="eyebrow">{content.reels.eyebrow}</p>
          <h2 id="reels-title">{content.reels.heading}</h2>
        </Reveal>
        <div className="reels-intro">
          <p>{content.reels.introduction}</p>
          <a href={content.reels.viewAllUrl} target="_blank" rel="noopener noreferrer">
            {content.reels.viewAllLabel} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="reel-grid">
        {content.reels.items.map((reel, index) => (
          <Reveal key={reel.id} delay={(index % 3) * 0.06}>
            <ReelCard
              reel={reel}
              active={activeReelId === reel.id}
              onPlay={() => setActiveReelId(reel.id)}
              onClose={() => setActiveReelId(null)}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function isPlaceholder(value: string) {
  return /^\[[^\]]+\]$/.test(value);
}

function ContactSection({ year }: { year: number }) {
  const hasEmail = !isPlaceholder(content.contact.email);
  const phoneDigits = content.contact.whatsapp.replace(/\D/g, "");
  const hasWhatsApp = !isPlaceholder(content.contact.whatsapp) && phoneDigits.length > 0;

  return (
    <footer className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-shell section-shell">
        <Reveal className="contact-intro">
          <p className="eyebrow">{content.contact.eyebrow}</p>
          <h2 id="contact-title">{content.contact.heading}</h2>
          <p className="contact-statement">{content.contact.statement}</p>
          <p className="contact-description">{content.contact.introduction}</p>
        </Reveal>
        <div className="contact-bottom">
          <div className="contact-details">
            <div>
              <span>{content.contact.labels.email}</span>
              {hasEmail ? (
                <a href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
              ) : (
                <p>{content.contact.email}</p>
              )}
            </div>
            <div>
              <span>{content.contact.labels.whatsapp}</span>
              {hasWhatsApp ? (
                <a href={`https://wa.me/${phoneDigits}`} target="_blank" rel="noopener noreferrer">
                  {content.contact.whatsapp}
                </a>
              ) : (
                <p>{content.contact.whatsapp}</p>
              )}
            </div>
            <div>
              <span>{content.contact.labels.location}</span>
              <p>{content.contact.location}</p>
            </div>
          </div>
          <div className="social-links">
            {[content.contact.instagram, content.contact.youtube].map((social) => (
              <a href={social.href} key={social.label} target="_blank" rel="noopener noreferrer">
                {social.label}
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
        <div className="contact-footer">
          <div>
            <span>{content.identity.name}</span>
            <span>{content.identity.roles}</span>
          </div>
          <nav aria-label="Footer navigation">
            {content.navigation.map((item) => (
              <a href={item.href} key={item.href}>{item.label}</a>
            ))}
          </nav>
          <span>© {year}</span>
        </div>
      </div>
    </footer>
  );
}

function PortfolioContent({ year }: { year: number }) {
  const [activeMedia, setActiveMedia] = useState<ActiveMedia | null>(null);
  const closeMedia = useCallback(() => setActiveMedia(null), []);

  return (
    <>
      <LoadingScreen />
      <SmoothScroll />
      <a className="skip-link" href="#main">
        {content.accessibility.skipToContent}
      </a>
      <Navigation />
      <main id="main">
        <Hero />
        <WorkSection onSelect={setActiveMedia} />
        <AboutSection />
        <ReelsSection />
        <ContactSection year={year} />
      </main>
      <AnimatePresence>
        {activeMedia ? (
          <MediaModal
            key={`${activeMedia.type}-${activeMedia.item.id}`}
            media={activeMedia}
            onClose={closeMedia}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default function PortfolioClient({ year }: { year: number }) {
  return <PortfolioContent year={year} />;
}
