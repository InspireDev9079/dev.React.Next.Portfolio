"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

export function Work() {
  const [selection, setFilter] = useState<string | null>(null);
  const filter = selection ?? "all";
  const matches = (categories: string) =>
    filter === "all" || categories.split(" ").includes(filter);
  return (
    <>
      <section className="board b-work" id="work">
        <div className="bh">
          <span className="lab">
            <span className="mono">
              S<i>K</i>
            </span>
            <span>Work</span>
          </span>
          <a href="#assistnity">
            Case studies <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="sh z">
          <div>
            <p className="hand">Real products, real users</p>
            <h2 className="big" style={{ marginTop: "8px" }}>
              My <em>work</em> ✦
            </h2>
          </div>
          <p className="lead">
            8+ products shipped across three companies, plus one I built on my
            own. Illustrative UI previews are labeled; project links open
            the relevant website or repository.
          </p>
        </div>
        <div className="filters" role="group" aria-label="Filter projects">
          <button
            type="button"
            data-f="all"
            aria-pressed={filter === "all"}
            onClick={() => setFilter("all")}
          >
            All work
          </button>
          <button
            type="button"
            data-f="saas"
            aria-pressed={filter === "saas"}
            onClick={() => setFilter("saas")}
          >
            SaaS
          </button>
          <button
            type="button"
            data-f="health"
            aria-pressed={filter === "health"}
            onClick={() => setFilter("health")}
          >
            Healthcare
          </button>
          <button
            type="button"
            data-f="shop"
            aria-pressed={filter === "shop"}
            onClick={() => setFilter("shop")}
          >
            E-commerce
          </button>
          <button
            type="button"
            data-f="edu"
            aria-pressed={filter === "edu"}
            onClick={() => setFilter("edu")}
          >
            Education
          </button>
          <button
            type="button"
            data-f="web"
            aria-pressed={filter === "web"}
            onClick={() => setFilter("web")}
          >
            Websites
          </button>
          <button
            type="button"
            data-f="own"
            aria-pressed={filter === "own"}
            onClick={() => setFilter("own")}
          >
            Personal
          </button>
        </div>
        <div className="grid" id="grid">
          <div
            className={selection === null ? "cell" : "cell in pop"}
            data-cat="saas"
            hidden={!matches("saas")}
            data-rv=""
          >
            <article className="wk tilt">
              <div
                className="th"
                style={
                  {
                    "--g": "linear-gradient(140deg,#e9dcff,#fbd9ea)",
                  } as CSSProperties
                }
              >
                <div className="lap">
                  <div className="sc">
                    <svg
                      className="ui"
                      viewBox="0 0 320 200"
                      role="img"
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
                  </div>
                  <div className="bs"></div>
                </div>
              </div>
              <div className="bd">
                <span className="cat">
                  AI workflow SaaS · Glitz Technology · 2025
                </span>
                <h3>Assistnity</h3>
                <p>
                  Owned the complete Next.js frontend: workflow builder,
                  chatbot, CRM integrations and SSR pages.
                </p>
                <ul className="chips">
                  <li>Next.js</li>
                  <li>Tailwind</li>
                  <li>JWT</li>
                </ul>
                <div className="lk">
                  <a href="#assistnity">Case study ↓</a>
                  <a
                    href="https://assistnity.com"
                    target="_blank"
                    rel="noopener"
                  >
                    Live site ↗
                  </a>
                </div>
              </div>
            </article>
          </div>

          <div
            className={selection === null ? "cell" : "cell in pop"}
            data-cat="health saas"
            hidden={!matches("health saas")}
            data-rv=""
          >
            <article className="wk tilt">
              <div
                className="th"
                style={
                  {
                    "--g": "linear-gradient(140deg,#d6f1e4,#f3ecdc)",
                  } as CSSProperties
                }
              >
                <div className="phn">
                  <svg
                    className="ui"
                    viewBox="0 0 180 340"
                    role="img"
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
                </div>
              </div>
              <div className="bd">
                <span className="cat">
                  Healthcare platform · Glitz Technology · 2025
                </span>
                <h3>HomeCare Toolbox</h3>
                <p>
                  Role-based workflow modules with Redux for scheduling,
                  assignments and secure APIs.
                </p>
                <ul className="chips">
                  <li>React</li>
                  <li>Vite</li>
                  <li>Redux Toolkit</li>
                </ul>
                <div className="lk">
                  <a href="#homecare">Case study ↓</a>
                  <a
                    href="https://homecaretoolbox.com"
                    target="_blank"
                    rel="noopener"
                  >
                    Live site ↗
                  </a>
                </div>
              </div>
            </article>
          </div>

          <div
            className={selection === null ? "cell" : "cell in pop"}
            data-cat="shop"
            hidden={!matches("shop")}
            data-rv=""
          >
            <article className="wk tilt">
              <div
                className="th"
                style={
                  {
                    "--g": "linear-gradient(140deg,#fde3d2,#fbd6e6)",
                  } as CSSProperties
                }
              >
                <div className="phn">
                  <svg
                    className="ui"
                    viewBox="0 0 180 340"
                    role="img"
                    aria-label="Anudamart product grid"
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
                    <rect
                      x="14"
                      y="32"
                      width="152"
                      height="26"
                      rx="13"
                      className="pa"
                    />
                    <circle
                      cx="30"
                      cy="45"
                      r="5"
                      fill="none"
                      stroke="#7a7183"
                      strokeWidth="1.8"
                    />
                    <text x="42" y="49" fontSize="10" className="mu">
                      Search products
                    </text>
                    <g fontSize="9" textAnchor="middle">
                      <rect
                        x="14"
                        y="66"
                        width="40"
                        height="18"
                        rx="9"
                        className="nk"
                      />
                      <text x="34" y="78" className="wt tb">
                        All
                      </text>
                      <rect
                        x="58"
                        y="66"
                        width="48"
                        height="18"
                        rx="9"
                        className="ol"
                      />
                      <text x="82" y="78">
                        Home
                      </text>
                      <rect
                        x="110"
                        y="66"
                        width="56"
                        height="18"
                        rx="9"
                        className="ol"
                      />
                      <text x="138" y="78">
                        Beauty
                      </text>
                    </g>
                    <g>
                      <rect
                        x="14"
                        y="94"
                        width="72"
                        height="104"
                        rx="12"
                        className="pt"
                      />
                      <circle cx="50" cy="132" r="20" className="p" />
                      <rect
                        x="24"
                        y="166"
                        width="44"
                        height="6"
                        rx="3"
                        className="kf"
                      />
                      <text x="24" y="188" fontSize="10" className="tb">
                        ₹499
                      </text>
                    </g>
                    <g>
                      <rect
                        x="94"
                        y="94"
                        width="72"
                        height="104"
                        rx="12"
                        className="vt"
                      />
                      <rect
                        x="114"
                        y="112"
                        width="32"
                        height="40"
                        rx="8"
                        className="v"
                      />
                      <rect
                        x="104"
                        y="166"
                        width="44"
                        height="6"
                        rx="3"
                        className="kf"
                      />
                      <text x="104" y="188" fontSize="10" className="tb">
                        ₹899
                      </text>
                    </g>
                    <g>
                      <rect
                        x="14"
                        y="206"
                        width="72"
                        height="104"
                        rx="12"
                        className="ot"
                      />
                      <path d="M34 262l16-30 16 30z" className="o" />
                      <rect
                        x="24"
                        y="278"
                        width="44"
                        height="6"
                        rx="3"
                        className="kf"
                      />
                      <text x="24" y="300" fontSize="10" className="tb">
                        ₹349
                      </text>
                    </g>
                    <g>
                      <rect
                        x="94"
                        y="206"
                        width="72"
                        height="104"
                        rx="12"
                        className="mt"
                      />
                      <circle cx="130" cy="244" r="18" className="m" />
                      <rect
                        x="104"
                        y="278"
                        width="44"
                        height="6"
                        rx="3"
                        className="kf"
                      />
                      <text x="104" y="300" fontSize="10" className="tb">
                        ₹1,299
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
              <div className="bd">
                <span className="cat">
                  E-commerce · Bytonic Web Solutions · 2024
                </span>
                <h3>Anudamart</h3>
                <p>
                  Shopping and admin experience in React: listings, filters,
                  dashboards and product management.
                </p>
                <ul className="chips">
                  <li>React</li>
                  <li>Tailwind</li>
                  <li>APIs</li>
                </ul>
                <div className="lk">
                  <a
                    href="https://anudamart.com"
                    target="_blank"
                    rel="noopener"
                  >
                    Live site ↗
                  </a>
                </div>
              </div>
            </article>
          </div>

          <div
            className={selection === null ? "cell" : "cell in pop"}
            data-cat="edu"
            hidden={!matches("edu")}
            data-rv=""
          >
            <article className="wk tilt">
              <div
                className="th"
                style={
                  {
                    "--g": "linear-gradient(140deg,#dfe7ff,#e9dcff)",
                  } as CSSProperties
                }
              >
                <div className="lap">
                  <div className="sc">
                    <svg
                      className="ui"
                      viewBox="0 0 320 200"
                      role="img"
                      aria-label="CollegeWaley college search"
                    >
                      <rect width="320" height="200" className="kf" />
                      <rect
                        x="16"
                        y="14"
                        width="288"
                        height="28"
                        rx="14"
                        className="pa"
                      />
                      <circle
                        cx="34"
                        cy="28"
                        r="6"
                        fill="none"
                        stroke="#1c1820"
                        strokeWidth="1.8"
                      />
                      <text x="48" y="32" fontSize="11">
                        B.Tech colleges in Jaipur
                      </text>
                      <g fontSize="9.5" textAnchor="middle">
                        <rect
                          x="16"
                          y="50"
                          width="48"
                          height="20"
                          rx="10"
                          className="ol"
                        />
                        <text x="40" y="63">
                          Fees
                        </text>
                        <rect
                          x="70"
                          y="50"
                          width="56"
                          height="20"
                          rx="10"
                          className="v"
                        />
                        <text x="98" y="63" className="wt tb">
                          Rating
                        </text>
                        <rect
                          x="132"
                          y="50"
                          width="56"
                          height="20"
                          rx="10"
                          className="ol"
                        />
                        <text x="160" y="63">
                          Hostel
                        </text>
                      </g>
                      <g>
                        <rect
                          x="16"
                          y="80"
                          width="288"
                          height="34"
                          rx="9"
                          className="pa"
                        />
                        <rect
                          x="24"
                          y="87"
                          width="20"
                          height="20"
                          rx="5"
                          className="v"
                        />
                        <rect
                          x="52"
                          y="89"
                          width="110"
                          height="6"
                          rx="3"
                          className="nk"
                        />
                        <rect
                          x="52"
                          y="100"
                          width="70"
                          height="5"
                          rx="2.5"
                          className="br"
                        />
                        <rect
                          x="236"
                          y="88"
                          width="60"
                          height="18"
                          rx="9"
                          className="p"
                        />
                        <text
                          x="266"
                          y="100"
                          fontSize="9"
                          textAnchor="middle"
                          className="wt tb"
                        >
                          Enquire
                        </text>
                      </g>
                      <g>
                        <rect
                          x="16"
                          y="120"
                          width="288"
                          height="34"
                          rx="9"
                          className="pa"
                        />
                        <rect
                          x="24"
                          y="127"
                          width="20"
                          height="20"
                          rx="5"
                          className="o"
                        />
                        <rect
                          x="52"
                          y="129"
                          width="96"
                          height="6"
                          rx="3"
                          className="nk"
                        />
                        <rect
                          x="52"
                          y="140"
                          width="60"
                          height="5"
                          rx="2.5"
                          className="br"
                        />
                        <rect
                          x="236"
                          y="128"
                          width="60"
                          height="18"
                          rx="9"
                          className="p"
                        />
                        <text
                          x="266"
                          y="140"
                          fontSize="9"
                          textAnchor="middle"
                          className="wt tb"
                        >
                          Enquire
                        </text>
                      </g>
                      <g>
                        <rect
                          x="16"
                          y="160"
                          width="288"
                          height="34"
                          rx="9"
                          className="pa"
                        />
                        <rect
                          x="24"
                          y="167"
                          width="20"
                          height="20"
                          rx="5"
                          className="m"
                        />
                        <rect
                          x="52"
                          y="169"
                          width="120"
                          height="6"
                          rx="3"
                          className="nk"
                        />
                        <rect
                          x="52"
                          y="180"
                          width="80"
                          height="5"
                          rx="2.5"
                          className="br"
                        />
                        <rect
                          x="236"
                          y="168"
                          width="60"
                          height="18"
                          rx="9"
                          className="p"
                        />
                        <text
                          x="266"
                          y="180"
                          fontSize="9"
                          textAnchor="middle"
                          className="wt tb"
                        >
                          Enquire
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div className="bs"></div>
                </div>
              </div>
              <div className="bd">
                <span className="cat">
                  Education portal · Bytonic Web Solutions · 2024
                </span>
                <h3>CollegeWaley</h3>
                <p>
                  College and course discovery with fast search, filters and
                  enquiry forms on every listing.
                </p>
                <ul className="chips">
                  <li>React</li>
                  <li>Tailwind</li>
                  <li>REST</li>
                </ul>
                <div className="lk">
                  <a
                    href="https://collegewaley.com"
                    target="_blank"
                    rel="noopener"
                  >
                    Live site ↗
                  </a>
                </div>
              </div>
            </article>
          </div>

          <div
            className={selection === null ? "cell" : "cell in pop"}
            data-cat="edu"
            hidden={!matches("edu")}
            data-rv=""
          >
            <article className="wk tilt">
              <div
                className="th"
                style={
                  {
                    "--g": "linear-gradient(140deg,#fff0c9,#fde0d2)",
                  } as CSSProperties
                }
              >
                <div className="phn">
                  <svg
                    className="ui"
                    viewBox="0 0 180 340"
                    role="img"
                    aria-label="AdmissionWala enquiry form"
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
                    <text x="16" y="48" fontSize="15" className="tb">
                      Find your course
                    </text>
                    <rect
                      x="16"
                      y="58"
                      width="120"
                      height="6"
                      rx="3"
                      className="br"
                    />
                    <rect
                      x="16"
                      y="76"
                      width="148"
                      height="44"
                      rx="10"
                      className="ot"
                    />
                    <circle cx="34" cy="98" r="8" className="o" />
                    <rect
                      x="50"
                      y="90"
                      width="80"
                      height="6"
                      rx="3"
                      className="nk"
                    />
                    <rect
                      x="50"
                      y="102"
                      width="56"
                      height="5"
                      rx="2.5"
                      className="kf"
                    />
                    <rect
                      x="16"
                      y="132"
                      width="148"
                      height="176"
                      rx="14"
                      className="ol"
                    />
                    <text x="28" y="154" fontSize="12" className="tb">
                      Enquire now
                    </text>
                    <g fontSize="10" className="mu">
                      <rect
                        x="28"
                        y="164"
                        width="124"
                        height="28"
                        rx="8"
                        className="ol"
                      />
                      <text x="38" y="182" className="mu">
                        Name
                      </text>
                      <rect
                        x="28"
                        y="200"
                        width="124"
                        height="28"
                        rx="8"
                        className="ol"
                      />
                      <text x="38" y="218" className="mu">
                        Phone
                      </text>
                      <rect
                        x="28"
                        y="236"
                        width="124"
                        height="28"
                        rx="8"
                        className="ol"
                      />
                      <text x="38" y="254" className="mu">
                        Course
                      </text>
                    </g>
                    <rect
                      x="28"
                      y="274"
                      width="124"
                      height="26"
                      rx="13"
                      className="nk"
                    />
                    <text
                      x="90"
                      y="291"
                      fontSize="10"
                      textAnchor="middle"
                      className="wt tb"
                    >
                      Send enquiry
                    </text>
                  </svg>
                </div>
              </div>
              <div className="bd">
                <span className="cat">
                  Admissions portal · Bytonic Web Solutions · 2024
                </span>
                <h3>AdmissionWala</h3>
                <p>
                  Helps students find the right course and reach the college in
                  a single step.
                </p>
                <ul className="chips">
                  <li>React</li>
                  <li>Tailwind</li>
                  <li>REST</li>
                </ul>
                <div className="lk">
                  <a
                    href="https://www.admissionwala.net"
                    target="_blank"
                    rel="noopener"
                  >
                    Live site ↗
                  </a>
                </div>
              </div>
            </article>
          </div>

          <div
            className={selection === null ? "cell" : "cell in pop"}
            data-cat="web"
            hidden={!matches("web")}
            data-rv=""
          >
            <article className="wk tilt">
              <div
                className="th"
                style={
                  {
                    "--g": "linear-gradient(140deg,#e2f3ea,#e3e2ff)",
                  } as CSSProperties
                }
              >
                <div className="lap">
                  <div className="sc">
                    <svg
                      className="ui"
                      viewBox="0 0 320 200"
                      role="img"
                      aria-label="Glitz Technology search result and Next.js metadata"
                    >
                      <rect width="320" height="200" className="kf" />
                      <text x="18" y="28" fontSize="9.5" className="mu">
                        glitztechnology.com
                      </text>
                      <text
                        x="18"
                        y="46"
                        fontSize="14"
                        className="tb"
                        style={{ fill: "#3f9a72" }}
                      >
                        Glitz Technology: Web and App
                      </text>
                      <rect
                        x="18"
                        y="54"
                        width="250"
                        height="6"
                        rx="3"
                        className="br"
                      />
                      <rect
                        x="18"
                        y="66"
                        width="190"
                        height="6"
                        rx="3"
                        className="br"
                      />
                      <rect
                        x="18"
                        y="84"
                        width="284"
                        height="102"
                        rx="10"
                        className="nk"
                      />
                      <g
                        fontSize="10.5"
                        fontFamily="ui-monospace,Menlo,Consolas,monospace"
                      >
                        <text x="32" y="108" style={{ fill: "#c49bff" }}>
                          export const{" "}
                          <tspan style={{ fill: "#e9e3f3" }}>
                            metadata = &#123;
                          </tspan>
                        </text>
                        <text x="32" y="128" style={{ fill: "#e9e3f3" }}>
                          {" "}
                          title:{" "}
                          <tspan style={{ fill: "#ffb38a" }}>
                            'Glitz Technology'
                          </tspan>
                          ,
                        </text>
                        <text x="32" y="148" style={{ fill: "#e9e3f3" }}>
                          {" "}
                          description:{" "}
                          <tspan style={{ fill: "#ffb38a" }}>
                            'Web and app…'
                          </tspan>
                          ,
                        </text>
                        <text x="32" y="168" style={{ fill: "#e9e3f3" }}>
                          &#125;
                        </text>
                      </g>
                    </svg>
                  </div>
                  <div className="bs"></div>
                </div>
              </div>
              <div className="bd">
                <span className="cat">
                  Company website · Glitz Technology · 2025
                </span>
                <h3>Glitz Technology</h3>
                <p>
                  Next.js site with server rendering, dynamic routes and
                  metadata tuned for search and leads.
                </p>
                <ul className="chips">
                  <li>Next.js</li>
                  <li>SSR</li>
                  <li>SEO</li>
                </ul>
                <div className="lk">
                  <a
                    href="https://glitztechnology.com"
                    target="_blank"
                    rel="noopener"
                  >
                    Live site ↗
                  </a>
                </div>
              </div>
            </article>
          </div>

          <div
            className={selection === null ? "cell" : "cell in pop"}
            data-cat="web"
            hidden={!matches("web")}
            data-rv=""
          >
            <article className="wk tilt" id="property-portal">
              <div
                className="th"
                style={
                  {
                    "--g": "linear-gradient(140deg,#d7ebe4,#e7def9)",
                  } as CSSProperties
                }
              >
                <div className="lap">
                  <div className="sc">
                    <svg
                      className="ui"
                      viewBox="0 0 320 200"
                      role="img"
                      aria-label="Illustration of a property listing interface, not a screenshot"
                    >
                      <rect width="320" height="200" className="kf" />
                      <text x="20" y="29" fontSize="14" className="tb">
                        Glitz Property Portal
                      </text>
                      <rect x="20" y="43" width="280" height="23" rx="6" className="br" />
                      {[20, 116, 212].map((x, index) => (
                        <g key={x} transform={`translate(${x} 79)`}>
                          <rect width="88" height="92" rx="8" className="kf" />
                          <rect x="6" y="6" width="76" height="48" rx="5" className={["mt", "pt", "vt"][index]} />
                          <path d="M25 36 L43 21 L61 36 V46 H25 Z" className="br" />
                          <rect x="8" y="63" width="49" height="5" rx="2.5" className="br" />
                          <rect x="8" y="75" width="36" height="5" rx="2.5" className="br" />
                        </g>
                      ))}
                      <text x="20" y="188" fontSize="10" className="tb">
                        Illustrative preview
                      </text>
                    </svg>
                  </div>
                  <div className="bs"></div>
                </div>
              </div>
              <div className="bd">
                <span className="cat">
                  Real estate · Glitz Technology · In development
                </span>
                <h3>Glitz Property Portal</h3>
                <p>
                  I built both sides of this real estate portal: the Next.js
                  frontend and the NestJS backend.
                </p>
                <ul className="chips">
                  <li>Next.js</li>
                  <li>NestJS</li>
                </ul>
                <div className="lk">
                  <a
                    href="https://property.glitztechnology.com/"
                    target="_blank"
                    rel="noopener"
                  >
                    Visit project ↗
                  </a>
                </div>
              </div>
            </article>
          </div>

          <div
            className={selection === null ? "cell" : "cell in pop"}
            data-cat="saas web"
            hidden={!matches("saas web")}
            data-rv=""
          >
            <article className="wk tilt">
              <div
                className="th"
                style={
                  {
                    "--g": "linear-gradient(140deg,#fbd9ea,#e3dcff)",
                  } as CSSProperties
                }
              >
                <div className="lap">
                  <div className="sc">
                    <svg
                      className="ui"
                      viewBox="0 0 320 200"
                      role="img"
                      aria-label="Figma frame turned into the same React component"
                    >
                      <rect width="320" height="200" className="kf" />
                      <rect
                        x="16"
                        y="16"
                        width="134"
                        height="168"
                        rx="10"
                        fill="none"
                        stroke="#cbbfe0"
                        strokeWidth="1.5"
                        strokeDasharray="5 4"
                      />
                      <text x="26" y="34" fontSize="10" className="mu">
                        Figma
                      </text>
                      <rect
                        x="34"
                        y="48"
                        width="98"
                        height="110"
                        rx="10"
                        className="pa"
                      />
                      <circle cx="54" cy="70" r="10" className="v" />
                      <rect
                        x="70"
                        y="64"
                        width="50"
                        height="6"
                        rx="3"
                        className="nk"
                      />
                      <rect
                        x="70"
                        y="76"
                        width="34"
                        height="5"
                        rx="2.5"
                        className="br"
                      />
                      <rect
                        x="46"
                        y="98"
                        width="72"
                        height="5"
                        rx="2.5"
                        className="br"
                      />
                      <rect
                        x="46"
                        y="110"
                        width="56"
                        height="5"
                        rx="2.5"
                        className="br"
                      />
                      <rect
                        x="46"
                        y="134"
                        width="50"
                        height="14"
                        rx="7"
                        className="p"
                      />
                      <path
                        d="M140 48V158M137 48h6M137 158h6"
                        stroke="#ef7fae"
                        strokeWidth="1.5"
                      />
                      <circle cx="160" cy="100" r="14" className="v" />
                      <text
                        x="160"
                        y="104"
                        fontSize="10"
                        textAnchor="middle"
                        className="wt tb"
                      >
                        &lt;/&gt;
                      </text>
                      <rect
                        x="178"
                        y="16"
                        width="126"
                        height="168"
                        rx="10"
                        className="ol"
                      />
                      <text x="188" y="34" fontSize="10" className="mu">
                        React
                      </text>
                      <rect
                        x="192"
                        y="48"
                        width="98"
                        height="110"
                        rx="10"
                        className="pa"
                      />
                      <circle cx="212" cy="70" r="10" className="v" />
                      <rect
                        x="228"
                        y="64"
                        width="50"
                        height="6"
                        rx="3"
                        className="nk"
                      />
                      <rect
                        x="228"
                        y="76"
                        width="34"
                        height="5"
                        rx="2.5"
                        className="br"
                      />
                      <rect
                        x="204"
                        y="98"
                        width="72"
                        height="5"
                        rx="2.5"
                        className="br"
                      />
                      <rect
                        x="204"
                        y="110"
                        width="56"
                        height="5"
                        rx="2.5"
                        className="br"
                      />
                      <rect
                        x="204"
                        y="134"
                        width="50"
                        height="14"
                        rx="7"
                        className="p"
                      />
                    </svg>
                  </div>
                  <div className="bs"></div>
                </div>
              </div>
              <div className="bd">
                <span className="cat">
                  Job portal and writing service · Nian Technologies
                </span>
                <h3>JobZilla and GetProWriter</h3>
                <p>
                  Pixel-accurate React screens from Figma, plus Redux dashboard
                  modules and APIs.
                </p>
                <ul className="chips">
                  <li>React</li>
                  <li>Redux</li>
                  <li>Figma</li>
                </ul>
                <div className="lk">
                  <a
                    href="https://github.com/inspireDev9079"
                    target="_blank"
                    rel="noopener"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </article>
          </div>

          <div
            className={selection === null ? "cell" : "cell in pop"}
            data-cat="own"
            hidden={!matches("own")}
            data-rv=""
          >
            <article className="wk tilt">
              <div
                className="th"
                style={
                  {
                    "--g": "linear-gradient(140deg,#e6e1f0,#d7efe3)",
                  } as CSSProperties
                }
              >
                <div className="lap">
                  <div className="sc">
                    <svg
                      className="ui"
                      viewBox="0 0 320 200"
                      role="img"
                      aria-label="Resolvo helpdesk board"
                    >
                      <rect width="320" height="200" className="kf" />
                      <g fontSize="10.5" className="tb">
                        <text x="16" y="26" className="tb">
                          Open
                        </text>
                        <text x="118" y="26" className="tb">
                          In progress
                        </text>
                        <text x="220" y="26" className="tb">
                          Resolved
                        </text>
                      </g>
                      <g>
                        <rect
                          x="16"
                          y="36"
                          width="90"
                          height="40"
                          rx="8"
                          className="pt"
                        />
                        <circle cx="27" cy="48" r="4" className="p" />
                        <rect
                          x="36"
                          y="45"
                          width="56"
                          height="6"
                          rx="3"
                          className="nk"
                        />
                        <rect
                          x="27"
                          y="58"
                          width="44"
                          height="5"
                          rx="2.5"
                          className="kf"
                        />
                        <rect
                          x="16"
                          y="84"
                          width="90"
                          height="40"
                          rx="8"
                          className="pt"
                        />
                        <circle cx="27" cy="96" r="4" className="o" />
                        <rect
                          x="36"
                          y="93"
                          width="48"
                          height="6"
                          rx="3"
                          className="nk"
                        />
                        <rect
                          x="27"
                          y="106"
                          width="52"
                          height="5"
                          rx="2.5"
                          className="kf"
                        />
                        <rect
                          x="16"
                          y="132"
                          width="90"
                          height="40"
                          rx="8"
                          className="pt"
                        />
                        <circle cx="27" cy="144" r="4" className="p" />
                        <rect
                          x="36"
                          y="141"
                          width="60"
                          height="6"
                          rx="3"
                          className="nk"
                        />
                        <rect
                          x="27"
                          y="154"
                          width="36"
                          height="5"
                          rx="2.5"
                          className="kf"
                        />
                        <rect
                          x="118"
                          y="36"
                          width="90"
                          height="40"
                          rx="8"
                          className="vt"
                        />
                        <circle cx="129" cy="48" r="4" className="v" />
                        <rect
                          x="138"
                          y="45"
                          width="52"
                          height="6"
                          rx="3"
                          className="nk"
                        />
                        <rect
                          x="129"
                          y="58"
                          width="46"
                          height="5"
                          rx="2.5"
                          className="kf"
                        />
                        <rect
                          x="118"
                          y="84"
                          width="90"
                          height="40"
                          rx="8"
                          className="vt"
                        />
                        <circle cx="129" cy="96" r="4" className="o" />
                        <rect
                          x="138"
                          y="93"
                          width="44"
                          height="6"
                          rx="3"
                          className="nk"
                        />
                        <rect
                          x="129"
                          y="106"
                          width="56"
                          height="5"
                          rx="2.5"
                          className="kf"
                        />
                        <rect
                          x="220"
                          y="36"
                          width="90"
                          height="40"
                          rx="8"
                          className="mt"
                        />
                        <circle cx="231" cy="48" r="4" className="m" />
                        <rect
                          x="240"
                          y="45"
                          width="54"
                          height="6"
                          rx="3"
                          className="nk"
                        />
                        <rect
                          x="231"
                          y="58"
                          width="40"
                          height="5"
                          rx="2.5"
                          className="kf"
                        />
                        <rect
                          x="220"
                          y="84"
                          width="90"
                          height="40"
                          rx="8"
                          className="mt"
                        />
                        <circle cx="231" cy="96" r="4" className="m" />
                        <rect
                          x="240"
                          y="93"
                          width="46"
                          height="6"
                          rx="3"
                          className="nk"
                        />
                        <rect
                          x="231"
                          y="106"
                          width="50"
                          height="5"
                          rx="2.5"
                          className="kf"
                        />
                      </g>
                    </svg>
                  </div>
                  <div className="bs"></div>
                </div>
              </div>
              <div className="bd">
                <span className="cat">Helpdesk system · Personal project</span>
                <h3>Resolvo</h3>
                <p>
                  A full-stack helpdesk I built end to end: MySQL schema,
                  Node.js API, ticket board and role dashboards.
                </p>
                <ul className="chips">
                  <li>React</li>
                  <li>Node.js</li>
                  <li>MySQL</li>
                </ul>
                <div className="lk">
                  <a
                    href="https://github.com/inspireDev9079"
                    target="_blank"
                    rel="noopener"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
