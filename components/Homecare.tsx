export function Homecare() {
  return (
    <>
      <section className="board b-c2" id="homecare">
        <div className="bh">
          <span className="lab">
            <span className="mono">
              S<i>K</i>
            </span>
            <span>Case study</span>
          </span>
          <a href="#journey">
            My journey <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="c2-g">
          <figure className="dev case-public-shot">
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
            <figcaption>Public sign-in screen. Private dashboards are not shown.</figcaption>
          </figure>
          <div className="z" data-rv="">
            <p className="hand" style={{ color: "var(--sage)" }}>
              Featured case study
            </p>
            <h2 className="big" style={{ marginTop: "8px" }}>
              HomeCare
              <br />
              <em>Toolbox</em>
            </h2>
            <p className="lead">
              A platform home-care agencies use to manage caregivers and
              compliance. I built the role-based workflow modules and their
              state with Redux.
            </p>
            <span className="tag">
              Glitz Technology <span aria-hidden="true">·</span> 2025
            </span>
            <div className="glass ov">
              <h3 className="ch">Project overview</h3>
              <dl>
                <div>
                  <dt>My role</dt>
                  <dd>Frontend modules and state</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>React, Vite, Redux Toolkit</dd>
                </div>
                <div>
                  <dt>Users</dt>
                  <dd>Admins, coordinators and caregivers</dd>
                </div>
                <div>
                  <dt>Live</dt>
                  <dd>
                    <a
                      href="https://homecaretoolbox.com"
                      target="_blank"
                      rel="noopener"
                    >
                      homecaretoolbox.com ↗
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
        <div className="c2-b">
          <div className="glass" data-rv="">
            <h3 className="ch">Key features</h3>
            <ul className="feat">
              <li>
                <span className="ic g3">Sc</span>
                <div>
                  <b>Caregiver scheduling</b>
                  <span>Visits across the week at a glance</span>
                </div>
              </li>
              <li>
                <span className="ic g4">In</span>
                <div>
                  <b>Bundles and in-service</b>
                  <span>Assign training and compliance work</span>
                </div>
              </li>
              <li>
                <span className="ic g5">Rb</span>
                <div>
                  <b>Role-based access</b>
                  <span>Each role sees exactly its screens</span>
                </div>
              </li>
              <li>
                <span className="ic g1">Ap</span>
                <div>
                  <b>Secure APIs</b>
                  <span>Integrated with protected endpoints</span>
                </div>
              </li>
            </ul>
          </div>
          <div className="glass" data-rv="">
            <h3 className="ch">What made it work</h3>
            <p
              style={{
                fontSize: "15px",
                color: "var(--muted)",
                lineHeight: "1.55",
              }}
            >
              Healthcare teams use the same data in very different ways. Keeping
              roles, permissions and schedules in one Redux store meant every
              screen stayed consistent, whether an admin, a coordinator or a
              caregiver opened it.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
