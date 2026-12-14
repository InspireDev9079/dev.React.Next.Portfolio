export function About() {
  return (
    <>
      <section className="board b-about" id="about">
        <div className="bh">
          <span className="lab">
            <span className="mono">
              S<i>K</i>
            </span>
            <span>About me</span>
          </span>
          <a href="#philosophy">
            My philosophy <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="ab-g">
          <div className="ab-t z" data-rv="">
            <p className="hand">Nice to meet you</p>
            <h2 className="big" style={{ marginTop: "8px" }}>
              About
              <br />
              <em>me</em>
            </h2>
            <p className="lead">
              I'm a frontend developer from Jaipur who turns Figma files into
              fast, pixel-perfect React and Next.js products.
            </p>
            <p className="lead" style={{ marginTop: "12px" }}>
              In 4+ years I've gone from building screens as a junior developer
              to owning the frontend of three production products at Glitz
              Technology, and I finished my BCA along the way.
            </p>
            <ul className="chips">
              <li>React.js</li>
              <li>Next.js</li>
              <li>TypeScript</li>
              <li>Redux Toolkit</li>
              <li>Tailwind CSS</li>
            </ul>
            <p className="hand">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
              </svg>
              Based in Jaipur, India
            </p>
          </div>

          <div className="ab-wrap">
            <div className="arch">
              <div className="ph-img px" data-speed="-.04">
                <img
                  src="/img/about-cartoon.webp"
                  alt="3D cartoon of Sonu waving in a cream sweater"
                  width="627"
                  height="627"
                  loading="lazy"
                />
              </div>
              <svg
                className="silk"
                viewBox="0 0 1440 200"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  fill="url(#sA)"
                  d="M0 100C360 40 720 160 1080 90C1260 60 1380 80 1440 70V200H0Z"
                >
                  <animate
                    attributeName="d"
                    dur="10s"
                    repeatCount="indefinite"
                    values="M0 100C360 40 720 160 1080 90C1260 60 1380 80 1440 70V200H0Z;M0 80C360 140 720 60 1080 120C1260 140 1380 100 1440 110V200H0Z;M0 100C360 40 720 160 1080 90C1260 60 1380 80 1440 70V200H0Z"
                  />
                </path>
                <path
                  fill="url(#sC)"
                  d="M0 100C360 40 720 160 1080 90C1260 60 1380 80 1440 70V200H0Z"
                />
              </svg>
            </div>
            <p className="note">
              mobile-first, always
              <svg viewBox="0 0 60 44">
                <path d="M58 8C40 2 16 10 6 36M6 36l1-12M6 36l11-4" />
              </svg>
            </p>
            <span className="star" style={{ left: "-4%", top: "30%" }}>
              ✦
            </span>
          </div>

          <div className="ab-c">
            <div className="glass" data-rv="">
              <h3 className="ch">
                My journey <small>2022 to now</small>
              </h3>
              <ol className="jr">
                <li>
                  <b>2022</b>
                  <span>
                    <strong>Junior Frontend Developer</strong>Nian Technologies
                  </span>
                </li>
                <li>
                  <b>2024</b>
                  <span>
                    <strong>Frontend Developer</strong>Bytonic Web Solutions
                  </span>
                </li>
                <li>
                  <b>2025</b>
                  <span>
                    <strong>Senior Frontend Developer</strong>Glitz Technology
                    Pvt. Ltd.
                  </span>
                </li>
                <li>
                  <b>2025</b>
                  <span>
                    <strong>Bachelor of Computer Applications</strong>Motherland
                    Career College, Tonk
                  </span>
                </li>
              </ol>
            </div>
            <div className="glass" data-rv="">
              <h3 className="ch">In numbers</h3>
              <div className="facts">
                <div>
                  <b>4+</b>
                  <span>years in production</span>
                </div>
                <div>
                  <b>8</b>
                  <span>products shipped</span>
                </div>
                <div>
                  <b>3</b>
                  <span>live apps I own today</span>
                </div>
                <div>
                  <b>1</b>
                  <span>shared component library</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
