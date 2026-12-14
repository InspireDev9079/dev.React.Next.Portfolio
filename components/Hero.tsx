import type { CSSProperties } from "react";

export function Hero() {
  return (
    <>
      <section className="board b-hero" id="home">
        <div className="bh">
          <span className="lab">
            <span className="mono">
              S<i>K</i>
            </span>
            <span>Portfolio 2026</span>
          </span>
          <a href="#about">
            About me <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="hero-g">
          <div className="hero-t z">
            <p className="hand">Hello, I'm</p>
            <h1 className="h1" aria-label="Sonu Kushwah">
              <span className="ln">
                <span style={{ "--d": ".1s" } as CSSProperties}>Sonu</span>
              </span>
              <span className="ln">
                <span style={{ "--d": ".25s" } as CSSProperties}>Kushwah</span>
              </span>
            </h1>
            <p className="role">
              Frontend Developer <i>✦</i> React &amp; Next.js <i>✦</i> UI
              Engineer
            </p>
            <p className="rot-line">
              I build{" "}
              <span className="rot" id="rot">
                pixel-perfect
              </span>{" "}
              interfaces for real users.
            </p>
            <div className="cta hero-actions">
              <a
                className="btn resume-primary"
                href="/downloads/Sonu_Kushwah_Frontend_Developer.pdf"
                download
              >
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M10 2.5v9m-3.5-3.4L10 11.6l3.5-3.5M3.5 12.5v4h13v-4" />
                </svg>
                <span>
                  Download Resume<small>PDF · Frontend Developer</small>
                </span>
              </a>
              <a className="btn work-link" href="#work">
                View my work{" "}
                <svg
                  viewBox="0 0 16 16"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 12l8-8M5 4h7v7" />
                </svg>
              </a>
            </div>
            <p className="avail">
              <b></b>Open to frontend roles. Jaipur, India.
            </p>
          </div>

          <div className="stage workshop editorial-hero">
            <div className="workshop-glow" aria-hidden="true"></div>
            <div className="workshop-orbit" aria-hidden="true"></div>
            <div className="workshop-art">
              <img
                src="/img/developer-workshop.webp"
                alt="3D illustration of Sonu coding at a laptop beside a monitor, desk lamp and plant"
                width="1260"
                height="952"
                fetchPriority="high"
              />
            </div>
            <div className="workshop-code cd code" aria-hidden="true">
              <div className="tb">
                <i></i>
                <i></i>
                <i></i>
                <span>Portfolio.tsx</span>
              </div>
              <pre>
                <span className="kw">export default function</span>{" "}
                <span className="fn">App</span>{"() {\n  "}
                <span className="kw">return</span>{" <"}
                <span className="tg">Portfolio</span>{" />;\n}"}
              </pre>
            </div>
            <div className="workshop-stack" aria-hidden="true">
              <span className="ic g1">
                <img
                  className="brand-logo"
                  src="/img/skills/react.svg"
                  alt=""
                />
              </span>
              <span className="ic g5">
                <img
                  className="brand-logo"
                  src="/img/skills/nextdotjs.svg"
                  alt=""
                />
              </span>
              <span className="ic g3">
                <img
                  className="brand-logo"
                  src="/img/skills/typescript.svg"
                  alt=""
                />
              </span>
            </div>
            <p className="workshop-caption" aria-hidden="true">
              From idea to interface <span>✧</span>
            </p>
            <a className="hero-preview preview-assist" href="#assistnity">
              <span className="preview-art preview-art-text" aria-hidden="true">Case study</span>
              <span className="preview-label">
                Assistnity <span aria-hidden="true">→</span>
              </span>
            </a>
            <a className="hero-preview preview-homecare" href="#homecare">
              <span className="preview-art preview-art-screenshot">
                <img
                  className="project-shot-img"
                  src="/img/projects/homecare.webp"
                  alt=""
                  width="630"
                  height="465"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="preview-label">
                HomeCare Toolbox <span aria-hidden="true">→</span>
              </span>
            </a>
          </div>
        </div>
        <svg
          className="silk"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="url(#sA)"
            opacity=".9"
            d="M0 110C240 50 480 160 720 110C960 60 1200 140 1440 90V200H0Z"
          >
            <animate
              attributeName="d"
              dur="11s"
              repeatCount="indefinite"
              values="M0 110C240 50 480 160 720 110C960 60 1200 140 1440 90V200H0Z;M0 90C240 140 480 70 720 120C960 160 1200 80 1440 110V200H0Z;M0 110C240 50 480 160 720 110C960 60 1200 140 1440 90V200H0Z"
            />
          </path>
          <path
            fill="url(#sB)"
            opacity=".85"
            d="M0 150C260 100 520 190 780 140C1040 90 1260 160 1440 130V200H0Z"
          >
            <animate
              attributeName="d"
              dur="9s"
              repeatCount="indefinite"
              values="M0 150C260 100 520 190 780 140C1040 90 1260 160 1440 130V200H0Z;M0 140C260 180 520 110 780 155C1040 190 1260 120 1440 150V200H0Z;M0 150C260 100 520 190 780 140C1040 90 1260 160 1440 130V200H0Z"
            />
          </path>
          <path
            fill="url(#sC)"
            d="M0 150C260 100 520 190 780 140C1040 90 1260 160 1440 130V200H0Z"
          >
            <animate
              attributeName="d"
              dur="9s"
              repeatCount="indefinite"
              values="M0 150C260 100 520 190 780 140C1040 90 1260 160 1440 130V200H0Z;M0 140C260 180 520 110 780 155C1040 190 1260 120 1440 150V200H0Z;M0 150C260 100 520 190 780 140C1040 90 1260 160 1440 130V200H0Z"
            />
          </path>
        </svg>
      </section>

      <div className="mq" aria-hidden="true">
        <div className="mq-t">
          <span>
            React <b>✦</b> Next.js <b>✦</b> TypeScript <b>✦</b> Redux Toolkit{" "}
            <b>✦</b> Tailwind CSS <b>✦</b> Server rendering <b>✦</b> SEO{" "}
            <b>✦</b> Performance <b>✦</b> Pixel-perfect UI <b>✦</b>
          </span>
          <span>
            React <b>✦</b> Next.js <b>✦</b> TypeScript <b>✦</b> Redux Toolkit{" "}
            <b>✦</b> Tailwind CSS <b>✦</b> Server rendering <b>✦</b> SEO{" "}
            <b>✦</b> Performance <b>✦</b> Pixel-perfect UI <b>✦</b>
          </span>
        </div>
      </div>
    </>
  );
}
