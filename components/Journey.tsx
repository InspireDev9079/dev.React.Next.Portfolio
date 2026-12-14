export function Journey() {
  return (
    <>
      <section className="board b-exp" id="journey">
        <div className="bh">
          <span className="lab">
            <span className="mono">
              S<i>K</i>
            </span>
            <span>Experience</span>
          </span>
          <a href="#contact">
            Contact <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="ex-g">
          <div className="z" data-rv="">
            <p className="hand">2022 to today</p>
            <h2 className="big" style={{ marginTop: "8px" }}>
              The journey
              <br />
              <em>so far</em>
            </h2>
            <p className="lead">
              Three companies, 8+ shipped products and one degree finished on
              the side. Every step added a layer: craft, then speed, then
              ownership.
            </p>
          </div>
          <div className="ex-ph">
            <div className="glow"></div>
            <div className="me px" data-speed="-.05">
              <img
                src="/img/journey-cartoon.webp"
                alt="3D cartoon of Sonu looking upward in a plum jacket"
                width="611"
                height="627"
                loading="lazy"
              />
            </div>
          </div>
        </div>
        <div className="frames">
          <article className="frame now" data-rv="">
            <p className="yr">
              2025 <span className="now-tag">Now</span>
            </p>
            <h3>Senior Frontend Developer</h3>
            <p className="co">
              Glitz Technology Pvt. Ltd. · Jan 2025 to present
            </p>
            <ul>
              <li>
                Own the frontend of Assistnity, HomeCare Toolbox and
                glitztechnology.com
              </li>
              <li>
                Built the Glitz Property Portal end to end with a Next.js
                frontend and NestJS backend (in development)
              </li>
              <li>Built the shared React component library</li>
              <li>Raised load speed and Lighthouse scores</li>
            </ul>
          </article>
          <article className="frame" data-rv="">
            <p className="yr">2025</p>
            <h3>Bachelor of Computer Applications</h3>
            <p className="co">Motherland Career College, Tonk</p>
            <ul>
              <li>Completed while working full time</li>
              <li>Senior Secondary at Maharaja Sr. Sec. School, Jaipur</li>
            </ul>
          </article>
          <article className="frame" data-rv="">
            <p className="yr">2024</p>
            <h3>Frontend Developer</h3>
            <p className="co">Bytonic Web Solutions · May 2024 to Jan 2025</p>
            <ul>
              <li>
                Shipped Anudamart, CollegeWaley and AdmissionWala in eight
                months
              </li>
              <li>
                Fixed issues across Chrome, Safari, Firefox, Edge and mobile
              </li>
            </ul>
          </article>
          <article className="frame" data-rv="">
            <p className="yr">2022</p>
            <h3>Junior Frontend Developer</h3>
            <p className="co">Nian Technologies · Aug 2022 to Apr 2024</p>
            <ul>
              <li>
                Figma to pixel-accurate React for JobZilla and GetProWriter
              </li>
              <li>Redux dashboard modules, reviewed in Agile sprints</li>
            </ul>
          </article>
        </div>
        <svg
          className="silk"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{ zIndex: "1", opacity: ".55", height: "120px" }}
        >
          <path
            fill="url(#sG)"
            d="M0 130C300 80 600 170 900 120C1140 80 1320 130 1440 110V200H0Z"
          >
            <animate
              attributeName="d"
              dur="12s"
              repeatCount="indefinite"
              values="M0 130C300 80 600 170 900 120C1140 80 1320 130 1440 110V200H0Z;M0 115C300 160 600 95 900 140C1140 165 1320 105 1440 130V200H0Z;M0 130C300 80 600 170 900 120C1140 80 1320 130 1440 110V200H0Z"
            />
          </path>
        </svg>
      </section>

      <div
        className="mq"
        aria-hidden="true"
        style={{ background: "var(--violet)" }}
      >
        <div className="mq-t" style={{ animationDirection: "reverse" }}>
          <span>
            Open to frontend roles <b style={{ color: "#fff" }}>✦</b> Let's
            build something great <b style={{ color: "#fff" }}>✦</b> Jaipur,
            India <b style={{ color: "#fff" }}>✦</b> React and Next.js{" "}
            <b style={{ color: "#fff" }}>✦</b>
          </span>
          <span>
            Open to frontend roles <b style={{ color: "#fff" }}>✦</b> Let's
            build something great <b style={{ color: "#fff" }}>✦</b> Jaipur,
            India <b style={{ color: "#fff" }}>✦</b> React and Next.js{" "}
            <b style={{ color: "#fff" }}>✦</b>
          </span>
        </div>
      </div>
    </>
  );
}
