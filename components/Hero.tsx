import { Icon } from "./Icon";

/** Home page opener: logo, eyebrow, headline, trust badges and the drifting wave edge. */
export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="row g10">
          <div className="logo">
            <Icon name="wave" size={22} />
          </div>
          <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: "-0.01em" }}>HuSaiN Swimming Club</div>
        </div>
        <p className="eyebrow" style={{ margin: "30px 0 10px", color: "var(--cyan)" }}>
          Swim classes · ages 5–17
        </p>
        <h1>Confident swimmers start here.</h1>
        <p style={{ marginTop: 14, fontSize: 16, color: "var(--on-navy-muted)" }}>
          Small groups, certified coaches, and booking that takes about a minute.
        </p>
        <div className="trust" style={{ marginTop: 20 }}>
          <span>
            <Icon name="shield" size={16} />
            Certified coaches
          </span>
          <span>
            <Icon name="users" size={16} />
            Small groups
          </span>
          <span>
            <Icon name="cross" size={16} />
            Lifeguard every class
          </span>
        </div>
      </div>
      <div className="wave">
        <svg className="wave-svg" viewBox="0 0 780 44" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 22 C 48 4 97 4 146 22 S 244 40 292 22 S 341 4 390 22 C 438 4 487 4 536 22 S 634 40 682 22 S 731 4 780 22 V44 H0 Z" />
        </svg>
      </div>
    </section>
  );
}

/** Team photo with the soft navy fade, thin gold frame and caption. */
export function TeamPhoto() {
  return (
    <figure className="photo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="./team.webp" alt="The coaching team and lifeguard standing by the pool" />
      <div className="shade" />
      <div className="frame" />
      <figcaption>
        <span className="eyebrow" style={{ color: "var(--cyan)" }}>
          The team
        </span>
        <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.01em" }}>Certified coaches and a lifeguard</span>
        <span style={{ fontSize: 14, opacity: 0.85 }}>On deck at every single class</span>
      </figcaption>
    </figure>
  );
}
