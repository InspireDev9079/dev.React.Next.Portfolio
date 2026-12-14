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
            own. Images show public websites, not private dashboards.
            Projects without a verified screenshot are shown as text.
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
                className="th project-shot project-shot-unavailable"
                style={ { "--g": "linear-gradient(140deg,#e9dcff,#fbd9ea)" } as CSSProperties }
              >
                <span>No verified preview</span>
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
                className="th project-shot"
                style={ { "--g": "linear-gradient(140deg,#d6f1e4,#f3ecdc)" } as CSSProperties }
              >
                <figure className="project-shot-frame">
                  <a href="/img/projects/homecare.webp" target="_blank" rel="noopener" aria-label="Open HomeCare Toolbox public sign-in screen screenshot at full size">
                    <img
                      className="project-shot-img"
                      src="/img/projects/homecare.webp"
                      alt="HomeCare Toolbox public sign-in screen"
                      width="630"
                      height="465"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <figcaption>Public sign-in screen</figcaption>
                </figure>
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
                className="th project-shot project-shot-unavailable"
                style={ { "--g": "linear-gradient(140deg,#fde3d2,#fbd6e6)" } as CSSProperties }
              >
                <span>No verified preview</span>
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
                className="th project-shot"
                style={ { "--g": "linear-gradient(140deg,#dfe7ff,#e9dcff)" } as CSSProperties }
              >
                <figure className="project-shot-frame">
                  <a href="/img/projects/collegewaley.webp" target="_blank" rel="noopener" aria-label="Open CollegeWaley public college search website screenshot at full size">
                    <img
                      className="project-shot-img"
                      src="/img/projects/collegewaley.webp"
                      alt="CollegeWaley public college search website"
                      width="1280"
                      height="800"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <figcaption>Public website screenshot</figcaption>
                </figure>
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
                className="th project-shot"
                style={ { "--g": "linear-gradient(140deg,#fff0c9,#fde0d2)" } as CSSProperties }
              >
                <figure className="project-shot-frame">
                  <a href="/img/projects/admissionwala.webp" target="_blank" rel="noopener" aria-label="Open AdmissionWala public education portal screenshot at full size">
                    <img
                      className="project-shot-img"
                      src="/img/projects/admissionwala.webp"
                      alt="AdmissionWala public education portal"
                      width="1280"
                      height="800"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <figcaption>Public website screenshot</figcaption>
                </figure>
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
                className="th project-shot"
                style={ { "--g": "linear-gradient(140deg,#e2f3ea,#e3e2ff)" } as CSSProperties }
              >
                <figure className="project-shot-frame">
                  <a href="/img/projects/glitz.webp" target="_blank" rel="noopener" aria-label="Open Glitz Technology corporate website screenshot at full size">
                    <img
                      className="project-shot-img"
                      src="/img/projects/glitz.webp"
                      alt="Glitz Technology corporate website"
                      width="1280"
                      height="800"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <figcaption>Public website screenshot</figcaption>
                </figure>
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
                className="th project-shot"
                style={ { "--g": "linear-gradient(140deg,#d7ebe4,#e7def9)" } as CSSProperties }
              >
                <figure className="project-shot-frame">
                  <a href="/img/projects/property.webp" target="_blank" rel="noopener" aria-label="Open Glitz Property Portal public website screenshot at full size">
                    <img
                      className="project-shot-img"
                      src="/img/projects/property.webp"
                      alt="Glitz Property Portal public website"
                      width="1280"
                      height="640"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <figcaption>Public website screenshot</figcaption>
                </figure>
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
                className="th project-shot"
                style={ { "--g": "linear-gradient(140deg,#fbd9ea,#e3dcff)" } as CSSProperties }
              >
                <figure className="project-shot-frame">
                  <a href="/img/projects/getprowriter.webp" target="_blank" rel="noopener" aria-label="Open GetProWriter public website screenshot at full size">
                    <img
                      className="project-shot-img"
                      src="/img/projects/getprowriter.webp"
                      alt="GetProWriter public website"
                      width="1280"
                      height="800"
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <figcaption>GetProWriter website screenshot</figcaption>
                </figure>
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
                className="th project-shot project-shot-unavailable"
                style={ { "--g": "linear-gradient(140deg,#e6e1f0,#d7efe3)" } as CSSProperties }
              >
                <span>No verified preview</span>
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
