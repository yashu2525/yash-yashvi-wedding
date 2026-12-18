"use client";

import Image from "next/image";
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import {
  WEDDING_DATE,
  SHORT_DATE,
  COUPLE_PHOTO,
  COUPLE_PHOTO_ALT,
  BRIDE,
  GROOM,
  DAYS,
  COUNT_LABELS,
  UI_TEXT,
  type Lang,
  type Bi,
} from "./webdata";

/* =========================================================
   SMALL COMPONENTS
========================================================= */
function Icon({ name }: { name: "calendar" | "dress" | "pin" | "arrow" }) {
  const props = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "calendar":
      return (
        <svg {...props}>
          <rect x="3.5" y="5" width="17" height="15" rx="2" />
          <path d="M3.5 10h17M8 3v4M16 3v4" />
        </svg>
      );
    case "dress":
      return (
        <svg {...props}>
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />
          <path d="M19 16v4M17 18h4" />
        </svg>
      );
    case "pin":
      return (
        <svg {...props}>
          <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" />
          <circle cx="12" cy="10" r="2.4" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M7 17L17 7M9 7h8v8" />
        </svg>
      );
  }
}

function RosePetalRain() {
  const petals = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="rose-rain" aria-hidden="true">
      {petals.map((petal) => (
        <span
          key={petal}
          className="rose-petal"
          style={{
            left: `${(petal * 37) % 100}%`,
            animationDelay: `${(petal % 8) * 0.8}s`,
            animationDuration: `${7 + (petal % 5)}s`,
            width: `${10 + (petal % 5) * 2}px`,
          }}
        />
      ))}
    </div>
  );
}

function PeacockMark() {
  return (
    <div className="peacock-mark" aria-hidden="true">
      <span className="feather f1" />
      <span className="feather f2" />
      <span className="feather f3" />
      <span className="feather f4" />
      <span className="feather f5" />
      <span className="peacock-body">♧</span>
    </div>
  );
}

function ScratchReveal({ buttonLabel }: { buttonLabel: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scratching = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const moves = useRef(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;

    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    ctx.scale(ratio, ratio);

    const w = rect.width;
    const h = rect.height;

    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, "#f5dfaa");
    gradient.addColorStop(0.5, "#c99b4e");
    gradient.addColorStop(1, "#f4d99b");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(255,255,255,.3)";
    ctx.lineWidth = 1;
    for (let x = -h; x < w + h; x += 19) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h, h);
      ctx.stroke();
    }

    ctx.textAlign = "center";
    ctx.fillStyle = "#681b37";
    ctx.font = "600 15px Georgia";
    ctx.fillText("SCRATCH TO REVEAL", w / 2, h * 0.49);

    ctx.font = "italic 38px Georgia";
    ctx.fillText("the Couple", w / 2, h * 0.57);

    ctx.strokeStyle = "#fff0c0";
    ctx.lineWidth = 3;
    ctx.strokeRect(0, 0, w, h);
  }, []);

  const scratch = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!scratching.current || revealed) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const from = last.current ?? { x, y };

    // Line (not just dots) so fast swipes don't leave gaps
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 50;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
    last.current = { x, y };

    // Check coverage only every few moves (getImageData is heavy on phones)
    moves.current += 1;
    if (moves.current % 6 !== 0) return;

    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let cleared = 0;
    let total = 0;

    for (let i = 3; i < pixels.data.length; i += 48) {
      if (pixels.data[i] < 30) cleared++;
      total++;
    }

    if (cleared / total > 0.34) {
      setRevealed(true);
      scratching.current = false;
    }
  };

  const stop = () => {
    scratching.current = false;
    last.current = null;
  };

  return (
    <div className="scratch-reveal">
      <Image
        src={COUPLE_PHOTO}
        alt={COUPLE_PHOTO_ALT}
        fill
        priority
        sizes="(max-width: 800px) 90vw, 390px"
        className="scratch-photo"
      />

      <canvas
        ref={canvasRef}
        className={`scratch-canvas ${revealed ? "scratch-done" : ""}`}
        onPointerDown={(e) => {
          scratching.current = true;
          last.current = null;
          e.currentTarget.setPointerCapture(e.pointerId);
          scratch(e);
        }}
        onPointerMove={scratch}
        onPointerUp={stop}
        onPointerCancel={stop}
      />

      {!revealed && (
        <button
          className="scratch-button"
          onClick={() => setRevealed(true)}
          type="button"
        >
          ✧ {buttonLabel}
        </button>
      )}
    </div>
  );
}

/* =========================================================
   PAGE
========================================================= */
export default function Home() {
  const [opened, setOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [language, setLanguage] = useState<Lang>("en");

  const t = (text: Bi) => text[language];

  // Countdown
  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, WEDDING_DATE.getTime() - Date.now());
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Envelope open thay tya sudhi background scroll band
  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  // Screen reader / font mate html lang
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const openEnvelope = () => {
    if (!isOpening) setIsOpening(true);
  };

  return (
    <main className={`site-shell ${language === "gu" ? "lang-gu" : ""}`}>
      <RosePetalRain />

      {/* ================= ENVELOPE ================= */}
      <div
        className={`envelope-screen ${opened ? "envelope-gone" : ""}`}
        aria-hidden={opened}
      >
        <div className="envelope-stars" />

        <p lang="sa" className="mantra mantra--light">
          ॥ श्री गणेशाय नमः ॥
        </p>
        <div className="envelope-topline">{t(UI_TEXT.text02)}</div>

        <div
          className={`envelope ${isOpening ? "is-opening" : ""}`}
          role="button"
          tabIndex={0}
          aria-label="Open wedding invitation"
          onClick={openEnvelope}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openEnvelope();
            }
          }}
        >
          {/* Card hidden inside envelope */}
          <div
            className="invite-card"
            onAnimationEnd={(e) => {
              if (e.animationName === "smooth-card-reveal") {
                // thodi vaar card dekhay pachi site khule
                window.setTimeout(() => setOpened(true), 700);
              }
            }}
          >
            <div className="invite-card-inner">
              <p className="card-ganesh">|| Shri Ganeshaya Namah ||</p>
              <span className="card-small-title">THE WEDDING INVITATION</span>
              <div className="card-ornament">✦</div>
              <h2>
                {BRIDE.name.en} <i>&amp;</i> {GROOM.name.en}
              </h2>
              <div className="card-divider">❧</div>
              <p className="card-date">{SHORT_DATE}</p>
              <span className="card-blessing">WITH LOVE &amp; BLESSINGS</span>
            </div>
          </div>

          {/* Opening flap */}
          <div className="envelope-flap">
            <div className="envelope-flap-shape" />
            <div className="envelope-seal">
              <span>
                {BRIDE.initial} <i>&amp;</i> {GROOM.initial}
              </span>
              <small>WITH LOVE</small>
            </div>
          </div>

          <div className="envelope-name">
            {BRIDE.name.en} <i>&amp;</i> {GROOM.name.en}
          </div>
          <div className="envelope-date">{SHORT_DATE}</div>
        </div>

        <p className="tap-note">
          {t(UI_TEXT.text03)} <span>✦</span>
        </p>
        <div className="envelope-bottom">MADE WITH LOVE · JANUARY 2027</div>
      </div>

      {/* ================= SITE ================= */}
      <div className={`invitation-site ${opened ? "site-visible" : ""}`}>
        <header className="site-header">
          <a className="brand" href="#home">
            {BRIDE.initial} <i>&amp;</i> {GROOM.initial}
          </a>

          <nav>
            <a href="#invitation">{t(UI_TEXT.text04)}</a>
            <a href="#events">{t(UI_TEXT.text05)}</a>
          </nav>

          <div className="header-right">
            <span className="header-date">{t(UI_TEXT.text06)}</span>

            <div className="language-switch" role="group" aria-label="Language">
              <button
                type="button"
                className={language === "en" ? "active" : ""}
                aria-pressed={language === "en"}
                onClick={() => setLanguage("en")}
              >
                EN
              </button>
              <button
                type="button"
                className={language === "gu" ? "active" : ""}
                aria-pressed={language === "gu"}
                onClick={() => setLanguage("gu")}
              >
                ગુજરાતી
              </button>
            </div>
          </div>
        </header>

        {/* ---------- HERO ---------- */}
        <section className="hero-section" id="home">
          <div className="hero-sparkle sparkle-a">✧</div>
          <div className="hero-sparkle sparkle-b">✦</div>

          <div className="hero-content">
            <div className="ganesh-intro-logo">
              <Image
                src="/images/ganesh-logo1.png"
                alt="Lord Ganesha"
                width={240}
                height={145}
                priority
              />
            </div>

            <p lang="sa" className="mantra">
              ॥ श्री गणेशाय नमः ॥
            </p>

            <p className="hero-subtitle">{t(UI_TEXT.text07)}</p>

            <div className="couple-names">
              <div className="couple-name-block couple-name-block--bride">
                <p className="couple-name">{t(BRIDE.name)}</p>
                <p className="couple-parent-label">
                  {t(UI_TEXT.text08)}
                  <span className="couple-parent-name">{t(BRIDE.parents)}</span>
                </p>
              </div>

              <span className="couple-ampersand" aria-hidden="true">
                &amp;
              </span>

              <div className="couple-name-block couple-name-block--groom">
                <p className="couple-name">{t(GROOM.name)}</p>
                <p className="couple-parent-label">
                  {t(UI_TEXT.text09)}
                  <span className="couple-parent-name">{t(GROOM.parents)}</span>
                </p>
              </div>
            </div>

            <p className="hero-subtitle">
              {t(UI_TEXT.text10)}
              <br />
              {t(UI_TEXT.text11)}
            </p>

            <div className="hero-date">
              <span>{t(UI_TEXT.text12)}</span>
              <b>29</b>
              <span>
                {t(UI_TEXT.text13)}
                <br />
                {t(UI_TEXT.text14)}
              </span>
            </div>

            <a className="outline-link" href="#invitation">
              {t(UI_TEXT.text15)} <span>↓</span>
            </a>
          </div>

          <div className="hero-portrait-wrap">
            <div className="portrait-ornament">✧</div>

            <div className="portrait-frame portrait-frame--scratch">
              <ScratchReveal buttonLabel={t(UI_TEXT.text16)} />
            </div>

            <p className="portrait-caption">{t(UI_TEXT.text17)}</p>
          </div>

          <div className="hero-bottom-note">
            {t(UI_TEXT.text18)} <span>↓</span>
          </div>
        </section>

        {/* ---------- WELCOME + COUNTDOWN ---------- */}
        <section className="welcome-section" id="invitation">
          <div className="side-flower">❀</div>
          <div className="section-ornament">✦　✧　✦</div>

          <p className="eyebrow dark">{t(UI_TEXT.text19)}</p>

          <h2>
            {t(UI_TEXT.text20)}
            <br />
            <em>{t(UI_TEXT.text21)}</em>
          </h2>

          <p className="welcome-copy">{t(UI_TEXT.text22)}</p>

          <div className="gold-divider">
            <span>❧</span>
          </div>

          <p className="count-label">{t(UI_TEXT.text23)}</p>

          <div className="countdown-grid">
            {(Object.keys(COUNT_LABELS) as (keyof typeof COUNT_LABELS)[]).map(
              (key) => (
                <div className="count-cell" key={key}>
                  <strong>{String(timeLeft[key]).padStart(2, "0")}</strong>
                  <span>{t(COUNT_LABELS[key])}</span>
                </div>
              ),
            )}
          </div>

          <p className="signature">
            {t(UI_TEXT.text24)}
            <br />
            <strong>
              {t(BRIDE.name)} &amp; {t(GROOM.name)}
            </strong>
          </p>

          <div className="side-flower right">❀</div>
        </section>

        {/* ---------- EVENTS ---------- */}
        <section className="wedding-events" id="events">
          <div className="wedding-events__pattern" aria-hidden="true" />

          <div className="wedding-events__inner">
            <header className="wedding-events__header">
              <PeacockMark />

              <p className="wedding-events__script">{t(UI_TEXT.text25)}</p>
              <h2>{t(UI_TEXT.text26)}</h2>

              <div className="wedding-events__ornament">
                <span />
                <b>✦ ❧ ✦</b>
                <span />
              </div>

              <p className="wedding-events__intro">{t(UI_TEXT.text27)}</p>
            </header>

            {DAYS.map((day, dayIndex) => (
              <Fragment key={day.label.en}>
                <div
                  className={`wedding-events__day ${
                    dayIndex > 0 ? "wedding-events__day--second" : ""
                  }`}
                >
                  <span>{t(day.label)}</span>
                </div>

                <div className="wedding-events__timeline">
                  {day.events.map((ev) => (
                    <article className="wedding-event" key={ev.title.en}>
                      <div className="wedding-event__timeline-icon">
                        {ev.icon}
                      </div>

                      <div className="wedding-event__card">
                        <span className="wedding-event__time">
                          {t(ev.time)}
                        </span>
                        <h3>{t(ev.title)}</h3>
                        <p className="wedding-event__description">
                          {t(ev.desc)}
                        </p>

                        <div className="wedding-event__meta">
                          <span className="wedding-event__meta-icon">
                            <Icon name="calendar" />
                          </span>
                          <p>{t(day.date)}</p>
                        </div>

                        <div className="wedding-event__meta">
                          <span className="wedding-event__meta-icon">
                            <Icon name="dress" />
                          </span>
                          <p>
                            <span>{t(UI_TEXT.text28)} · </span>
                            {t(ev.dress)}
                          </p>
                        </div>

                        <div className="wedding-event__meta wedding-event__venue">
                          <span className="wedding-event__meta-icon">
                            <Icon name="pin" />
                          </span>
                          <p>
                            <strong>{ev.venue}</strong>
                            <small>{ev.address}</small>
                          </p>
                        </div>

                        <a
                          className="wedding-event__directions"
                          href={ev.map}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Icon name="arrow" />
                          <span>{t(UI_TEXT.text29)}</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </Fragment>
            ))}

            <p className="wedding-events__footer">{t(UI_TEXT.text30)}</p>
          </div>
        </section>

        {/* ---------- FOOTER ---------- */}
        <footer className="site-footer">
          <div className="footer-monogram">
            {BRIDE.initial} <i>&amp;</i> {GROOM.initial}
          </div>
          <p>{t(UI_TEXT.text31)}</p>
          <strong>
            {t(BRIDE.name)} &amp; {t(GROOM.name)}
          </strong>
          <span>{SHORT_DATE}</span>

          <div className="footer-credit">
            <small>WEBSITE CRAFTED BY</small>
            <b>Yashu</b>
          </div>
        </footer>
      </div>
    </main>
  );
}
