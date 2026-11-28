"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Lenis from "lenis";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import MediaModal, { type ActiveMedia } from "@/components/MediaModal";
import YouTubePoster from "@/components/YouTubePoster";
import { content } from "@/data/content";

const PRELOADER_DURATION_MS = 2000;
const PRELOADER_EXIT_DURATION_MS = 400;

function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setIsVisible(true);
    const timer = window.setTimeout(
      () => setIsVisible(false),
      reducedMotion ? 250 : PRELOADER_DURATION_MS - PRELOADER_EXIT_DURATION_MS,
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
          transition={{
            duration: reducedMotion ? 0 : PRELOADER_EXIT_DURATION_MS / 1000,
            ease: "easeInOut",
          }}
        >
          <div className="preloader-inner">
            <div className="preloader-copy">
              <h2>{content.identity.name}</h2>
              <p>{content.hero.tagline}</p>
              <div className="preloader-progress" aria-hidden="true">
                <span />
              </div>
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
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const closeOnDesktopResize = () => {
      if (window.innerWidth > 760) setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktopResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktopResize);
    };
  }, [menuOpen]);

  return (
    <header
      className={`site-header${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-menu-open" : ""}`}
    >
      <a className="wordmark" href="#top" aria-label={`${content.identity.name} — home`}>
        {content.identity.wordmark}
      </a>
      <p className="availability">
        <span aria-hidden="true" />
        {content.identity.availability}
      </p>
      <button
        ref={menuButtonRef}
        type="button"
        className={`mobile-menu-toggle${menuOpen ? " is-open" : ""}`}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      <nav
        className={`main-nav${menuOpen ? " is-open" : ""}`}
        id="main-navigation"
        aria-label="Main navigation"
      >
        {content.navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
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

function FeaturedFilmSection({
  onSelect,
}: {
  onSelect: (media: ActiveMedia) => void;
}) {
  const film = content.work.films[0];

  return (
    <section
      className="featured-film-section section-shell"
      aria-labelledby="featured-film-title"
    >
      <div className="featured-film-heading">
        <p className="eyebrow">{content.work.featuredLabel}</p>
        <p>{film.year}</p>
      </div>
      <button
        type="button"
        className="featured-film"
        onClick={() => onSelect({ type: "film", item: film })}
        aria-haspopup="dialog"
        aria-label={`${content.work.featuredAction}: ${film.title}`}
      >
        <span className="featured-film-image">
          <YouTubePoster id={film.id} title={film.title} priority />
          <span className="featured-film-overlay" />
          <span className="featured-film-copy">
            <span className="featured-film-kicker">{film.role} / {film.year}</span>
            <span className="featured-film-title" id="featured-film-title">
              {film.title}
            </span>
            <span className="featured-film-action">
              {content.work.featuredAction}
              <span aria-hidden="true">↗</span>
            </span>
          </span>
          <span className="featured-film-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M8 5.5v13l10-6.5z" />
            </svg>
          </span>
        </span>
      </button>
    </section>
  );
}

function WorkSection({ onSelect }: { onSelect: (media: ActiveMedia) => void }) {
  return (
    <section className="work-section section-shell" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <Reveal>
          <p className="eyebrow">04 / On screen</p>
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
          <div className="about-image-lens-data" aria-hidden="true">
            <span className="about-image-aperture">f/1.4</span>
            <span className="about-image-focal-length">50 mm</span>
          </div>
        </Reveal>
        <Reveal className="about-copy" delay={0.1}>
          <p className="eyebrow">{content.about.eyebrow}</p>
          <h2 id="about-title">{content.about.heading}</h2>
          <p className="about-description">{content.about.paragraph}</p>
          <p className="about-approach">
            <span>{content.about.approachLabel}</span>
            {content.about.approach}
          </p>
          <dl className="about-details">
            {content.about.details.map((detail) => (
              <div key={detail.label}>
                <dt>{detail.label}</dt>
                <dd>{detail.value}</dd>
              </div>
            ))}
          </dl>
          <a
            className="about-social-card"
            href={content.contact.instagram.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="about-social-label">
              <ContactIcon name="instagram" />
              {content.about.instagramLabel}
            </span>
            <span className="about-social-handle">{content.about.instagramHandle}</span>
            <span className="about-social-arrow" aria-hidden="true">↗</span>
          </a>
          <div className="about-practice">
            <p className="eyebrow">{content.about.practiceLabel}</p>
            <div className="about-practice-grid">
              {content.about.skills.map((skill, index) => (
                <article className="about-practice-card" key={skill}>
                  <div>
                    <span>0{index + 1}</span>
                    <span aria-hidden="true">↗</span>
                  </div>
                  <h3>{skill}</h3>
                </article>
              ))}
            </div>
          </div>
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
  const poster = (
    <>
      <span className="reel-image">
        <Image
          src={reel.poster}
          alt=""
          fill
          sizes="(max-width: 760px) 75vw, (max-width: 1080px) 33vw, 25vw"
          unoptimized
        />
        <span className="reel-play" aria-hidden="true">
          {reel.playExternally ? (
            <svg viewBox="0 0 24 24" focusable="false">
              <path
                d="M7 17 17 7M8 7h9v9"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M8 5.5v13l10-6.5z" />
            </svg>
          )}
        </span>
      </span>
      <span className="reel-caption">
        {reel.label}
        {reel.playExternally ? " · Watch on Instagram" : ""}
      </span>
    </>
  );

  if (reel.playExternally) {
    return (
      <a
        className="reel-card"
        href={reel.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Watch ${reel.label} on Instagram`}
      >
        {poster}
      </a>
    );
  }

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
      {poster}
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
            <ContactIcon name="instagram" />
            {content.reels.viewAllLabel}
            <span aria-hidden="true">↗</span>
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

type ContactIconName = "email" | "whatsapp" | "location" | "instagram" | "youtube";

function ContactIcon({ name }: { name: ContactIconName }) {
  return (
    <svg
      className="contact-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {name === "email" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="1.5" />
          <path d="m4 7 8 6 8-6" />
        </>
      )}
      {name === "whatsapp" && (
        <>
          <path d="M5.2 19.1 6 16.4A8 8 0 1 1 8 18.5l-2.8.6Z" />
          <path d="M9 9.3c.4 2.4 2.3 4.3 4.7 4.7l1.2-1.2 2 1c-.2 1.5-1.5 2.5-3 2.1-3.8-1-6.3-3.5-7.3-7.3-.4-1.5.6-2.8 2.1-3l1 2-1.1 1.7Z" />
        </>
      )}
      {name === "location" && (
        <>
          <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
          <circle cx="12" cy="10" r="2.2" />
        </>
      )}
      {name === "instagram" && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
        </>
      )}
      {name === "youtube" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="4" />
          <path d="m10 9 5 3-5 3Z" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  );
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
            {hasEmail && (
              <div>
                <span><ContactIcon name="email" />{content.contact.labels.email}</span>
                <a href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
              </div>
            )}
            <div>
              <span><ContactIcon name="whatsapp" />{content.contact.labels.whatsapp}</span>
              {hasWhatsApp ? (
                <a href={`https://wa.me/${phoneDigits}`} target="_blank" rel="noopener noreferrer">
                  {content.contact.whatsapp}
                </a>
              ) : (
                <p>{content.contact.whatsapp}</p>
              )}
            </div>
            <div>
              <span><ContactIcon name="location" />{content.contact.labels.location}</span>
              <p>{content.contact.location}</p>
            </div>
          </div>
          <div className="social-links">
            {[content.contact.instagram, content.contact.youtube].map((social) => (
              <a href={social.href} key={social.label} target="_blank" rel="noopener noreferrer">
                <ContactIcon name={social.icon} />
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
        <AboutSection />
        <FeaturedFilmSection onSelect={setActiveMedia} />
        <WorkSection onSelect={setActiveMedia} />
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
