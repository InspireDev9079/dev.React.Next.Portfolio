import type { CSSProperties } from "react";

export function Skills() {
  return (
    <>
      <section className="board b-skill" id="skills">
        <div className="bh">
          <span className="lab">
            <span className="mono">
              S<i>K</i>
            </span>
            <span>Skills</span>
          </span>
          <a href="#process">
            My process <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="sk-g">
          <div className="z">
            <p className="hand">What I work with</p>
            <h2 className="big" style={{ marginTop: "8px" }}>
              Skills
            </h2>
            <p className="lead">
              Tools, techniques and technologies I use every day to take a
              product from design file to production.
            </p>
            <div className="ring-w">
              <div className="ring">
                <img
                  src="/img/skills-cartoon.webp"
                  alt="3D cartoon of Sonu in a mint jacket with an open palm"
                  width="627"
                  height="627"
                  loading="lazy"
                />
              </div>
              <div className="orb2" aria-hidden="true">
                <span
                  className="ic g1"
                  style={{ "--x": "50%", "--y": "4%" } as CSSProperties}
                >
                  <span>
                    <img
                      className="brand-logo"
                      src="/img/skills/react.svg"
                      alt="React"
                    />
                  </span>
                </span>
                <span
                  className="ic g5"
                  style={{ "--x": "90%", "--y": "27%" } as CSSProperties}
                >
                  <span>
                    <img
                      className="brand-logo"
                      src="/img/skills/nextdotjs.svg"
                      alt="Next.js"
                    />
                  </span>
                </span>
                <span
                  className="ic g2"
                  style={{ "--x": "90%", "--y": "73%" } as CSSProperties}
                >
                  <span>
                    <img
                      className="brand-logo"
                      src="/img/skills/redux.svg"
                      alt="Redux"
                    />
                  </span>
                </span>
                <span
                  className="ic g3"
                  style={{ "--x": "50%", "--y": "96%" } as CSSProperties}
                >
                  <span>
                    <img
                      className="brand-logo"
                      src="/img/skills/tailwindcss.svg"
                      alt="Tailwind CSS"
                    />
                  </span>
                </span>
                <span
                  className="ic g4"
                  style={{ "--x": "10%", "--y": "73%" } as CSSProperties}
                >
                  <span>
                    <img
                      className="brand-logo"
                      src="/img/skills/nodedotjs.svg"
                      alt="Node.js"
                    />
                  </span>
                </span>
                <span
                  className="ic"
                  style={{ "--x": "10%", "--y": "27%" } as CSSProperties}
                >
                  <span>
                    <img
                      className="brand-logo"
                      src="/img/skills/typescript.svg"
                      alt="TypeScript"
                    />
                  </span>
                </span>
              </div>
              <p className="note" style={{ right: "0", bottom: "2%" }}>
                always learning
                <svg
                  viewBox="0 0 50 40"
                  style={{
                    left: "-48px",
                    top: "-30px",
                    width: "50px",
                    height: "40px",
                  }}
                >
                  <path d="M48 36C30 36 12 26 6 4M6 4l-1 11M6 4l10 5" />
                </svg>
              </p>
            </div>
          </div>

          <div className="glass sk-panel" data-rv="">
            <div className="grp">
              <h3>
                <span
                  className="ic g1"
                  style={{ width: "12px", borderRadius: "4px" }}
                ></span>
                Frontend
              </h3>
              <div className="tl">
                <div>
                  <span className="ic g1">
                    <img
                      className="brand-logo"
                      src="/img/skills/react.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  React.js
                </div>
                <div>
                  <span className="ic g1">
                    <img
                      className="brand-logo"
                      src="/img/skills/nextdotjs.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  Next.js
                </div>
                <div>
                  <span className="ic g1">
                    <img
                      className="brand-logo"
                      src="/img/skills/typescript.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  TypeScript
                </div>
                <div>
                  <span className="ic g1">
                    <img
                      className="brand-logo"
                      src="/img/skills/javascript.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  JavaScript ES6+
                </div>
                <div>
                  <span className="ic g1">
                    <img
                      className="brand-logo"
                      src="/img/skills/html5.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  HTML5
                </div>
                <div>
                  <span className="ic g1">
                    <img
                      className="brand-logo"
                      src="/img/skills/css3.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  CSS3
                </div>
              </div>
            </div>
            <div className="grp">
              <h3>
                <span
                  className="ic g2"
                  style={{ width: "12px", borderRadius: "4px" }}
                ></span>
                State and APIs
              </h3>
              <div className="tl">
                <div>
                  <span className="ic g2">
                    <img
                      className="brand-logo"
                      src="/img/skills/redux.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  Redux Toolkit
                </div>
                <div>
                  <span className="ic g2">Cx</span>React Context
                </div>
                <div>
                  <span className="ic g2">
                    <img
                      className="brand-logo"
                      src="/img/skills/reactrouter.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  React Router
                </div>
                <div>
                  <span className="ic g2">Ax</span>Axios
                </div>
                <div>
                  <span className="ic g2">&#123; &#125;</span>REST APIs
                </div>
                <div>
                  <span className="ic g2">JW</span>JWT auth
                </div>
              </div>
            </div>
            <div className="grp">
              <h3>
                <span
                  className="ic g3"
                  style={{ width: "12px", borderRadius: "4px" }}
                ></span>
                Styling <small>and</small> backend
              </h3>
              <div className="tl">
                <div>
                  <span className="ic g3">
                    <img
                      className="brand-logo"
                      src="/img/skills/tailwindcss.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  Tailwind CSS
                </div>
                <div>
                  <span className="ic g3">
                    <img
                      className="brand-logo"
                      src="/img/skills/mui.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  Material UI
                </div>
                <div>
                  <span className="ic g3">
                    <img
                      className="brand-logo"
                      src="/img/skills/bootstrap.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  Bootstrap
                </div>
                <div>
                  <span className="ic g4">
                    <img
                      className="brand-logo"
                      src="/img/skills/nodedotjs.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  Node.js
                </div>
                <div>
                  <span className="ic g4">
                    <img
                      className="brand-logo"
                      src="/img/skills/express.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  Express
                </div>
                <div>
                  <span className="ic g4">
                    <img
                      className="brand-logo"
                      src="/img/skills/mysql.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  MySQL
                </div>
              </div>
            </div>
            <div className="grp">
              <h3>
                <span
                  className="ic g5"
                  style={{ width: "12px", borderRadius: "4px" }}
                ></span>
                Tools
              </h3>
              <div className="tl">
                <div>
                  <span className="ic g5">
                    <img
                      className="brand-logo"
                      src="/img/skills/github.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  Git and GitHub
                </div>
                <div>
                  <span className="ic g5">
                    <img
                      className="brand-logo"
                      src="/img/skills/vite.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  Vite
                </div>
                <div>
                  <span className="ic g5">
                    <img
                      className="brand-logo"
                      src="/img/skills/postman.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  Postman
                </div>
                <div>
                  <span className="ic g5">Dt</span>DevTools
                </div>
                <div>
                  <span className="ic g5">Lh</span>Lighthouse
                </div>
                <div>
                  <span className="ic g5">
                    <img
                      className="brand-logo"
                      src="/img/skills/figma.svg"
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  Figma
                </div>
              </div>
            </div>
            <div className="grp">
              <h3>Practices</h3>
              <ul className="chips">
                <li>Performance</li>
                <li>SEO</li>
                <li>Responsive, mobile-first</li>
                <li>Cross-browser testing</li>
                <li>Agile and Scrum</li>
                <li>Code reviews</li>
                <li>VS Code</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
