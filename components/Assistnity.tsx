export function Assistnity() {
  return (
    <>
      <section className="board b-c1" id="assistnity">
        <div className="bh">
          <span className="lab">
            <span className="mono">
              S<i>K</i>
            </span>
            <span>Case study</span>
          </span>
          <a href="#homecare">
            Next case <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="c-g">
          <div className="z" data-rv="">
            <p className="hand">Featured case study</p>
            <h2 className="big" style={{ marginTop: "8px" }}>
              Assist<em>nity</em>
            </h2>
            <p className="lead">
              An AI platform that automates business workflows. I own the
              complete frontend, from the server-rendered marketing site to the
              tools inside the app.
            </p>
            <span className="tag">
              Glitz Technology <span aria-hidden="true">·</span> 2025
            </span>
            <div className="glass ov">
              <h3 className="ch">Project overview</h3>
              <dl>
                <div>
                  <dt>My role</dt>
                  <dd>Frontend owner</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>Next.js, Tailwind CSS, REST APIs, JWT</dd>
                </div>
                <div>
                  <dt>Platform</dt>
                  <dd>Web app and marketing site</dd>
                </div>
                <div>
                  <dt>Live</dt>
                  <dd>
                    <a
                      href="https://assistnity.com"
                      target="_blank"
                      rel="noopener"
                    >
                      assistnity.com ↗
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="dev case-public-shot case-shot-unavailable">
            <p>No public screenshot of the product interface.</p>
          </div>
          <div className="glass" data-rv="">
            <h4>
              <i>b</i>Builder canvas
            </h4>
            <p>
              The visual workflow builder, from node blocks to branching paths.
            </p>
          </div>
          <div className="glass" data-rv="">
            <h4>
              <i>c</i>Data and auth
            </h4>
            <p>
              REST APIs wired through with JWT sessions and CRM connections.
            </p>
          </div>
          <div className="glass" data-rv="">
            <h4>
              <i>d</i>SSR and SEO
            </h4>
            <p>Next.js server rendering and metadata on every public page.</p>
          </div>
        </div>
      </section>
    </>
  );
}
