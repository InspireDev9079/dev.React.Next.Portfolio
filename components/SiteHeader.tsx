export function SiteHeader() {
  return (
    <>
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="sA" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#cdb8f6" />
            <stop offset=".55" stopColor="#f3c1da" />
            <stop offset="1" stopColor="#f8d4bf" />
          </linearGradient>
          <linearGradient id="sB" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#b79cf2" />
            <stop offset=".5" stopColor="#e9a8cf" />
            <stop offset="1" stopColor="#f6bea2" />
          </linearGradient>
          <linearGradient id="sC" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".75" />
            <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sM" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#a9dfc6" />
            <stop offset=".55" stopColor="#d5ecc9" />
            <stop offset="1" stopColor="#f3dcc0" />
          </linearGradient>
          <linearGradient id="sG" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#4b3170" />
            <stop offset=".55" stopColor="#7a4b6e" />
            <stop offset="1" stopColor="#b9875c" />
          </linearGradient>
        </defs>
      </svg>

      <div className="cur" id="cur" aria-hidden="true"></div>

      <header className="nav pg">
        <div className="nav-in">
          <a
            className="mono"
            href="#home"
            aria-label="Sonu Kushwah, back to top"
          >
            S<i>K</i>
          </a>
          <span className="who">Sonu Kushwah, frontend developer</span>
          <nav className="links" aria-label="Sections">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a className="opt" href="#process">
              Process
            </a>
            <a href="#work">Work</a>
            <a href="#journey">Journey</a>
          </nav>
          <a
            className="btn nav-resume"
            href="/downloads/Sonu_Kushwah_Frontend_Developer.pdf"
            download
            aria-label="Download resume (PDF)"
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
            <span>Resume</span>
          </a>
          <a className="btn dk mag nav-contact" href="#contact">
            Let's connect{" "}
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
        </div>
      </header>
    </>
  );
}
