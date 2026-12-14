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
              <span className="preview-art">
                <svg
                  className="ui"
                  viewBox="0 0 320 200"
                  aria-hidden="true"
                  aria-label="Assistnity landing page"
                >
                  <rect width="320" height="200" className="kf" />
                  <circle cx="18" cy="16" r="6" className="v" />
                  <rect
                    x="30"
                    y="12"
                    width="40"
                    height="7"
                    rx="3.5"
                    className="br"
                  />
                  <rect
                    x="250"
                    y="9"
                    width="56"
                    height="14"
                    rx="7"
                    className="nk"
                  />
                  <text x="20" y="58" fontSize="20" className="tb">
                    Automate the
                  </text>
                  <text x="20" y="82" fontSize="20" className="tb">
                    busywork.
                  </text>
                  <rect
                    x="20"
                    y="94"
                    width="150"
                    height="6"
                    rx="3"
                    className="br"
                  />
                  <rect
                    x="20"
                    y="106"
                    width="110"
                    height="6"
                    rx="3"
                    className="br"
                  />
                  <rect
                    x="20"
                    y="122"
                    width="70"
                    height="22"
                    rx="11"
                    className="v"
                  />
                  <text
                    x="55"
                    y="137"
                    fontSize="9.5"
                    textAnchor="middle"
                    className="wt tb"
                  >
                    Start free
                  </text>
                  <rect
                    x="196"
                    y="40"
                    width="108"
                    height="104"
                    rx="12"
                    className="pa"
                  />
                  <rect
                    x="206"
                    y="52"
                    width="40"
                    height="22"
                    rx="6"
                    className="k"
                  />
                  <rect
                    x="256"
                    y="78"
                    width="40"
                    height="22"
                    rx="6"
                    className="k"
                    stroke="#7b5cf0"
                  />
                  <rect
                    x="214"
                    y="110"
                    width="40"
                    height="22"
                    rx="6"
                    className="k"
                  />
                  <path d="M246 63h18v15M276 100v4l-38 6" className="ln" />
                  <rect
                    x="20"
                    y="160"
                    width="86"
                    height="28"
                    rx="8"
                    className="vt"
                  />
                  <rect
                    x="116"
                    y="160"
                    width="86"
                    height="28"
                    rx="8"
                    className="pt"
                  />
                  <rect
                    x="212"
                    y="160"
                    width="92"
                    height="28"
                    rx="8"
                    className="ot"
                  />
                </svg>
              </span>
              <span className="preview-label">
                Assistnity <span aria-hidden="true">→</span>
              </span>
            </a>
            <a className="hero-preview preview-homecare" href="#homecare">
              <span className="preview-art">
                <svg
                  className="ui"
                  viewBox="0 0 180 340"
                  aria-hidden="true"
                  aria-label="HomeCare Toolbox caregiver view"
                >
                  <rect width="180" height="340" className="kf" />
                  <rect
                    x="66"
                    y="8"
                    width="48"
                    height="12"
                    rx="6"
                    className="nk"
                  />
                  <text x="16" y="46" fontSize="16" className="tb">
                    Today
                  </text>
                  <text x="16" y="62" fontSize="10" className="mu">
                    Tuesday, 3 visits
                  </text>
                  <rect
                    x="16"
                    y="74"
                    width="148"
                    height="26"
                    rx="13"
                    className="pa"
                  />
                  <rect
                    x="18"
                    y="76"
                    width="72"
                    height="22"
                    rx="11"
                    className="nk"
                  />
                  <text
                    x="54"
                    y="91"
                    fontSize="9.5"
                    textAnchor="middle"
                    className="wt tb"
                  >
                    Caregiver
                  </text>
                  <text
                    x="127"
                    y="91"
                    fontSize="9.5"
                    textAnchor="middle"
                    className="mu"
                  >
                    Coordinator
                  </text>
                  <g>
                    <rect
                      x="16"
                      y="112"
                      width="148"
                      height="58"
                      rx="12"
                      className="mt"
                    />
                    <text x="28" y="132" fontSize="11" className="tb">
                      9:00 Morning visit
                    </text>
                    <rect
                      x="28"
                      y="140"
                      width="80"
                      height="6"
                      rx="3"
                      className="kf"
                    />
                    <rect
                      x="112"
                      y="148"
                      width="40"
                      height="14"
                      rx="7"
                      className="m"
                    />
                    <text
                      x="132"
                      y="158"
                      fontSize="8"
                      textAnchor="middle"
                      className="wt tb"
                    >
                      Done
                    </text>
                  </g>
                  <g>
                    <rect
                      x="16"
                      y="180"
                      width="148"
                      height="58"
                      rx="12"
                      className="ot"
                    />
                    <text x="28" y="200" fontSize="11" className="tb">
                      13:00 In-service
                    </text>
                    <rect
                      x="28"
                      y="208"
                      width="70"
                      height="6"
                      rx="3"
                      className="kf"
                    />
                    <rect
                      x="112"
                      y="216"
                      width="40"
                      height="14"
                      rx="7"
                      className="o"
                    />
                    <text
                      x="132"
                      y="226"
                      fontSize="8"
                      textAnchor="middle"
                      className="wt tb"
                    >
                      Next
                    </text>
                  </g>
                  <g>
                    <rect
                      x="16"
                      y="248"
                      width="148"
                      height="58"
                      rx="12"
                      className="pa"
                    />
                    <text x="28" y="268" fontSize="11" className="tb">
                      18:00 Evening visit
                    </text>
                    <rect
                      x="28"
                      y="276"
                      width="76"
                      height="6"
                      rx="3"
                      className="br"
                    />
                  </g>
                </svg>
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
