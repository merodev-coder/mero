import { Clock } from "./Controls";
export function Hero() {
  return (
    <section className="hero">
      <div className="intro">
        <div className="kicker">Full-stack developer</div>
        <h1>
          Ammar <i>Altanany</i>
        </h1>
        <p>I build backend systems for automation and developer tools.</p>
        <div className="actions">
          <a className="btn" href="#work">
            Explore work ↓
          </a>
          <a className="btn light" href="Ammar-Altanany-CV.pdf" download>
            Download CV{" "}
            <svg viewBox="0 0 20 20">
              <path d="M10 2v11m-5-5 5 5 5-5M3 13v4h14v-4" />
            </svg>
          </a>
        </div>
      </div>
      <div className="stage">
        <svg
          className="threads"
          viewBox="0 0 1440 500"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <path
              id="thread"
              d="M-100 170 Q220 -10 520 225 T1030 230 T1560 140"
            />
          </defs>
          {Array.from({ length: 31 }, (_, index) => {
            const i = index - 15;
            return (
              <use
                key={i}
                href="#thread"
                transform={
                  "translate(720 250) rotate(" +
                  i * 0.45 +
                  ") scale(1 " +
                  (1 + i * 0.035) +
                  ") translate(-720 -250)"
                }
              />
            );
          })}
        </svg>
        <img src="ammar.webp" alt="Ammar Altanany" width="1254" height="1254" />
        <div className="glass one">
          <b>
            <svg viewBox="0 0 24 24">
              <path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5" />
            </svg>
          </b>
          <div>
            NULLSHIFT<small>Job engine</small>
          </div>
        </div>
        <div className="glass two">
          <b>
            <svg viewBox="0 0 24 24">
              <path d="M3 3h18v14H11l-6 5v-5H3zM7 9h3m4 0h3" />
            </svg>
          </b>
          <div>
            Glitch<small>Discord builder</small>
          </div>
        </div>
        <div className="glass three">
          <b>
            <svg viewBox="0 0 24 24">
              <path d="M2 10v4m5-9v14m5-17v20m5-16v12m5-8v4" />
            </svg>
          </b>
          <div>
            PIXEL<small>Desktop assistant</small>
          </div>
        </div>
      </div>
      <aside>
        Cairo, Egypt
        <br />
        <Clock />
      </aside>
      <a className="scroll" href="#work">
        Scroll to explore ↓
      </a>
    </section>
  );
}
