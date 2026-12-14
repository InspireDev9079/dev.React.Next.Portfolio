import { CopyEmailButton } from "./CopyEmailButton";

export function Contact() {
  return (
    <>
      <section className="board b-ct" id="contact">
        <div className="bh">
          <span className="lab">
            <span className="mono">
              S<i>K</i>
            </span>
            <span>Contact</span>
          </span>
          <a href="#home">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
        <div className="ct-g">
          <div data-rv="">
            <p className="hand">Hiring a frontend developer?</p>
            <h2 className="big" style={{ marginTop: "8px" }}>
              Let's build
              <br />
              <em>something</em>
              <br />
              great.
            </h2>
            <p className="lead">
              Tell me about the team, the product and the stack. I'm open to
              frontend roles and I'll get back to you.
            </p>
            <a className="mail" href="mailto:kushwa378@gmail.com">
              kushwa378@gmail.com
            </a>
            <div className="cta">
              <a className="btn dk mag" href="mailto:kushwa378@gmail.com">
                Email me{" "}
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <CopyEmailButton email="kushwa378@gmail.com" />
            </div>
          </div>
          <div className="glass" data-rv="" style={{ padding: "26px" }}>
            <h3 className="ch">
              Reach me{" "}
              <small>
                <span
                  className="avail"
                  style={{ margin: "0", display: "inline-flex" }}
                >
                  <b></b>Available
                </span>
              </small>
            </h3>
            <dl className="reach">
              <div>
                <dt>Phone</dt>
                <dd>
                  <a href="tel:+919079084977">+91 90790 84977</a>
                </dd>
              </div>
              <div>
                <dt>GitHub</dt>
                <dd>
                  <a
                    href="https://github.com/inspireDev9079"
                    target="_blank"
                    rel="noopener"
                  >
                    github.com/inspireDev9079
                  </a>
                </dd>
              </div>
              <div>
                <dt>LinkedIn</dt>
                <dd>
                  <a
                    href="https://www.linkedin.com/in/%EA%9C%B1%E1%B4%8F%C9%B4%E1%B4%9C-%E1%B4%8B%E1%B4%9C%EA%9C%B1%CA%9C%E1%B4%A1%E1%B4%80%CA%9C-566179247/"
                    target="_blank"
                    rel="noopener"
                  >
                    Sonu Kushwah on LinkedIn
                  </a>
                </dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>Jaipur, Rajasthan, India</dd>
              </div>
              <div>
                <dt>Local time</dt>
                <dd id="lt">IST, UTC+5:30</dd>
              </div>
            </dl>
            <a
              className="btn contact-resume"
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
              Download Resume
            </a>
            <svg
              className="signature-mark"
              viewBox="0 0 248 82"
              role="img"
              aria-label="Sonu, handwritten portfolio mark"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                strokeWidth="2.45"
                d="M12 62C5 59 8 48 19 39 37 24 72 13 98 12c12-.5 18 3 11 8-10 8-49 12-58 23-4 5 17 2 25 4 12 3 4 12-7 18-15 8-37 9-50 4-8-3 1-16 18-23m44 15c10-6 14-16 22-17 8-2 5 10 0 14-6 4-10 3-8-2 3-10 12-12 15-10 7 3 12-2 17-6 2-2 5-5 6-4 2 2-6 14-7 20 6-8 17-22 24-22 5 1-4 12-1 15 5 3 14-5 21-12 5-5 9-10 11-9 2 2-9 15-6 18 4 4 24-7 36-15 6-4 11-8 17-9"
              />
              <path
                d="M24 76C58 73 111 59 149 50c33-8 65-15 88-16"
                strokeWidth="1.25"
                opacity=".72"
              />
              <path
                d="M57 76c32-7 82-17 149-25"
                strokeWidth=".8"
                opacity=".45"
              />
            </svg>
          </div>
        </div>
        <div className="foot">
          <span>© 2026 Sonu Kushwah</span>
          <span>Designed and built in Jaipur</span>
        </div>
        <svg
          className="silk"
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="url(#sA)"
            opacity=".85"
            d="M0 120C240 70 480 170 720 120C960 70 1200 150 1440 100V200H0Z"
          >
            <animate
              attributeName="d"
              dur="11s"
              repeatCount="indefinite"
              values="M0 120C240 70 480 170 720 120C960 70 1200 150 1440 100V200H0Z;M0 100C240 150 480 80 720 130C960 170 1200 90 1440 120V200H0Z;M0 120C240 70 480 170 720 120C960 70 1200 150 1440 100V200H0Z"
            />
          </path>
          <path
            fill="url(#sB)"
            opacity=".8"
            d="M0 160C260 120 520 200 780 150C1040 110 1260 170 1440 140V200H0Z"
          >
            <animate
              attributeName="d"
              dur="9s"
              repeatCount="indefinite"
              values="M0 160C260 120 520 200 780 150C1040 110 1260 170 1440 140V200H0Z;M0 150C260 190 520 120 780 165C1040 195 1260 130 1440 160V200H0Z;M0 160C260 120 520 200 780 150C1040 110 1260 170 1440 140V200H0Z"
            />
          </path>
        </svg>
      </section>
    </>
  );
}
