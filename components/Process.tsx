export function Process() {
  return (
    <>
      <section className="board b-proc" id="process">
        <div className="bh">
          <span className="lab">
            <span className="mono">
              S<i>K</i>
            </span>
            <span>Process</span>
          </span>
          <a href="#work">
            My work <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="sh z">
          <div>
            <p className="hand">From design file to production</p>
            <h2 className="big" style={{ marginTop: "8px" }}>
              My build
              <br />
              <em>process</em>
            </h2>
          </div>
          <p className="lead">
            The same six steps sit behind every product I ship, so features land
            on time and keep working in every browser.
          </p>
        </div>
        <ol className="steps">
          <svg
            className="route"
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 30C80 0 120 60 200 30S320 0 400 30 520 60 600 30 720 0 800 30 920 60 1000 30"
              stroke="#cdb8f6"
              strokeWidth="2"
              strokeDasharray="6 8"
              vectorEffect="non-scaling-stroke"
            />
            <path
              id="routeDraw"
              d="M0 30C80 0 120 60 200 30S320 0 400 30 520 60 600 30 720 0 800 30 920 60 1000 30"
              stroke="#7b5cf0"
              strokeWidth="2.5"
              pathLength="1000"
              strokeDasharray="1000"
              strokeDashoffset="1000"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <li className="glass" data-rv="">
            <span className="bub g1">
              <svg viewBox="0 0 24 24">
                <path d="M12 19l7-7 3 3-7 7zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18zM2 2l7.6 7.6" />
                <circle cx="11" cy="11" r="2" />
              </svg>
            </span>
            <h3>Design handoff</h3>
            <p>Figma files become pixel-accurate, responsive React screens.</p>
            <div className="ill">
              <svg className="ui" viewBox="0 0 160 90" aria-hidden="true">
                <rect
                  x="22"
                  y="18"
                  width="116"
                  height="58"
                  rx="8"
                  className="vt"
                />
                <rect
                  x="32"
                  y="28"
                  width="50"
                  height="6"
                  rx="3"
                  className="v"
                />
                <rect
                  x="32"
                  y="40"
                  width="80"
                  height="5"
                  rx="2.5"
                  className="kf"
                />
                <rect
                  x="32"
                  y="56"
                  width="36"
                  height="12"
                  rx="6"
                  className="v"
                />
                <path
                  d="M22 12h116M22 9v6M138 9v6"
                  stroke="#ef7fae"
                  strokeWidth="1.5"
                />
                <text
                  x="80"
                  y="9"
                  fontSize="8"
                  textAnchor="middle"
                  className="mu"
                >
                  1200
                </text>
              </svg>
            </div>
          </li>
          <li className="glass" data-rv="">
            <span className="bub g2">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
            </span>
            <h3>Components</h3>
            <p>Built from the shared React component library I created.</p>
            <div className="ill">
              <svg className="ui" viewBox="0 0 160 90" aria-hidden="true">
                <rect
                  x="16"
                  y="16"
                  width="56"
                  height="20"
                  rx="10"
                  className="p"
                />
                <text
                  x="44"
                  y="30"
                  fontSize="9"
                  textAnchor="middle"
                  className="wt tb"
                >
                  Button
                </text>
                <rect
                  x="80"
                  y="14"
                  width="64"
                  height="40"
                  rx="8"
                  className="k"
                />
                <rect
                  x="88"
                  y="22"
                  width="30"
                  height="5"
                  rx="2.5"
                  className="br"
                />
                <rect
                  x="88"
                  y="32"
                  width="46"
                  height="5"
                  rx="2.5"
                  className="br"
                />
                <text
                  x="112"
                  y="48"
                  fontSize="8"
                  textAnchor="middle"
                  className="mu"
                >
                  Card
                </text>
                <rect
                  x="16"
                  y="46"
                  width="56"
                  height="30"
                  rx="8"
                  className="pt"
                />
                <text
                  x="44"
                  y="65"
                  fontSize="8.5"
                  textAnchor="middle"
                  className="mu"
                >
                  Modal
                </text>
                <rect
                  x="80"
                  y="62"
                  width="64"
                  height="14"
                  rx="7"
                  className="ol"
                />
                <text
                  x="112"
                  y="72"
                  fontSize="8"
                  textAnchor="middle"
                  className="mu"
                >
                  Input
                </text>
              </svg>
            </div>
          </li>
          <li className="glass" data-rv="">
            <span className="bub g4">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="5" r="2.5" />
                <circle cx="5" cy="19" r="2.5" />
                <circle cx="19" cy="19" r="2.5" />
                <path d="M12 7.5v4M12 11.5 6.5 17M12 11.5l5.5 5.5" />
              </svg>
            </span>
            <h3>State and data</h3>
            <p>Redux Toolkit, REST APIs through Axios, JWT auth, roles.</p>
            <div className="ill">
              <svg className="ui" viewBox="0 0 160 90" aria-hidden="true">
                <path
                  d="M80 34V46M80 46 40 62M80 46h0M80 46l40 16M80 46v16"
                  className="ln"
                />
                <rect
                  x="58"
                  y="12"
                  width="44"
                  height="22"
                  rx="11"
                  className="o"
                />
                <text
                  x="80"
                  y="27"
                  fontSize="9"
                  textAnchor="middle"
                  className="wt tb"
                >
                  store
                </text>
                <rect
                  x="16"
                  y="62"
                  width="48"
                  height="18"
                  rx="6"
                  className="ot"
                />
                <text x="40" y="74" fontSize="8" textAnchor="middle">
                  Admin
                </text>
                <rect
                  x="58"
                  y="62"
                  width="44"
                  height="18"
                  rx="6"
                  className="ot"
                />
                <text x="80" y="74" fontSize="8" textAnchor="middle">
                  API
                </text>
                <rect
                  x="96"
                  y="62"
                  width="48"
                  height="18"
                  rx="6"
                  className="ot"
                />
                <text x="120" y="74" fontSize="8" textAnchor="middle">
                  Caregiver
                </text>
              </svg>
            </div>
          </li>
          <li className="glass" data-rv="">
            <span className="bub g3">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="6" rx="1.5" />
                <rect x="3" y="14" width="18" height="6" rx="1.5" />
                <path d="M7 7h.01M7 17h.01" />
              </svg>
            </span>
            <h3>Rendering and SEO</h3>
            <p>Next.js SSR and SSG, App Router, routes and metadata.</p>
            <div className="ill">
              <svg className="ui" viewBox="0 0 160 90" aria-hidden="true">
                <rect
                  x="14"
                  y="14"
                  width="132"
                  height="62"
                  rx="8"
                  className="k"
                />
                <text x="24" y="30" fontSize="7.5" className="mu">
                  yoursite.com
                </text>
                <text
                  x="24"
                  y="43"
                  fontSize="10"
                  className="tb"
                  style={{ fill: "#3f9a72" }}
                >
                  Fast page, found first
                </text>
                <rect
                  x="24"
                  y="50"
                  width="108"
                  height="5"
                  rx="2.5"
                  className="br"
                />
                <rect
                  x="24"
                  y="60"
                  width="80"
                  height="5"
                  rx="2.5"
                  className="br"
                />
              </svg>
            </div>
          </li>
          <li className="glass" data-rv="">
            <span
              className="bub"
              style={{ background: "linear-gradient(135deg,#ffb36b,#ff7aa2)" }}
            >
              <svg viewBox="0 0 24 24">
                <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
              </svg>
            </span>
            <h3>Performance</h3>
            <p>
              Splitting, lazy loading and memoisation, checked in Lighthouse.
            </p>
            <div className="ill">
              <svg className="ui" viewBox="0 0 160 90" aria-hidden="true">
                <circle
                  cx="48"
                  cy="46"
                  r="24"
                  fill="none"
                  stroke="#fde9d7"
                  strokeWidth="8"
                />
                <circle
                  cx="48"
                  cy="46"
                  r="24"
                  fill="none"
                  stroke="#3fb487"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="130 151"
                  transform="rotate(-90 48 46)"
                />
                <path
                  d="M40 46l6 6 10-12"
                  fill="none"
                  stroke="#3fb487"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <rect
                  x="86"
                  y="26"
                  width="58"
                  height="7"
                  rx="3.5"
                  className="br"
                />
                <rect
                  x="86"
                  y="42"
                  width="40"
                  height="7"
                  rx="3.5"
                  className="o"
                />
                <rect
                  x="86"
                  y="58"
                  width="24"
                  height="7"
                  rx="3.5"
                  className="o"
                  opacity=".5"
                />
              </svg>
            </div>
          </li>
          <li className="glass" data-rv="">
            <span className="bub g5">
              <svg viewBox="0 0 24 24">
                <path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1zM12 15l-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
                <path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5" />
              </svg>
            </span>
            <h3>Release</h3>
            <p>
              Tested in Chrome, Safari, Firefox, Edge and mobile, then shipped.
            </p>
            <div className="ill">
              <svg className="ui" viewBox="0 0 160 90" aria-hidden="true">
                <g fontSize="10" textAnchor="middle" className="tb">
                  <circle cx="30" cy="38" r="13" className="vt" />
                  <text x="30" y="42" className="tb">
                    C
                  </text>
                  <circle cx="55" cy="38" r="13" className="pt" />
                  <text x="55" y="42" className="tb">
                    S
                  </text>
                  <circle cx="80" cy="38" r="13" className="ot" />
                  <text x="80" y="42" className="tb">
                    F
                  </text>
                  <circle cx="105" cy="38" r="13" className="mt" />
                  <text x="105" y="42" className="tb">
                    E
                  </text>
                  <circle cx="130" cy="38" r="13" className="br" />
                  <text x="130" y="42" className="tb">
                    M
                  </text>
                </g>
                <g fill="#3fb487">
                  <circle cx="39" cy="28" r="5" />
                  <circle cx="64" cy="28" r="5" />
                  <circle cx="89" cy="28" r="5" />
                  <circle cx="114" cy="28" r="5" />
                  <circle cx="139" cy="28" r="5" />
                </g>
                <text
                  x="80"
                  y="72"
                  fontSize="8.5"
                  textAnchor="middle"
                  className="mu"
                >
                  every browser, every release
                </text>
              </svg>
            </div>
          </li>
        </ol>
        <div className="quote z">
          <p>“If it's slow on a budget phone, it isn't done.”</p>
        </div>
      </section>
    </>
  );
}
