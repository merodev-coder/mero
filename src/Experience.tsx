export function Experience() {
  return (
    <section id="work">
      <div className="meta">
        Independent development &nbsp; / &nbsp; 01 — 03
      </div>
      <h2>
        Work <i>experience</i>
      </h2>
      <article id="null">
        <span>01</span>
        <div>
          <h3>NULLSHIFT</h3>
          <em>TypeScript · Node.js · Redis · PostgreSQL</em>
          <p>
            I built a background job engine that returns a job ID while workers
            handle longer tasks. Redis manages leases and retries, and
            PostgreSQL stores the history. In local tests, the SDK accepted
            1,129 jobs per second, up 71% from v2.0.
          </p>
        </div>
        <a href="https://github.com/merodev-coder/NULLSHIFT">GitHub ↗</a>
      </article>
      <article id="glitch">
        <span>02</span>
        <div>
          <h3>Glitch</h3>
          <em>React Flow · Node.js · discord.js · Redis</em>
          <p>
            Build a Discord bot by connecting commands, conditions and actions.
            I made local previews run through the same engine as live events, so
            you can test a suggestion box or voting workflow without posting to
            your server.
          </p>
        </div>
        <div className="links">
          <a href="https://glitch.merodev1310.workers.dev">Live site ↗</a>
          <a href="https://github.com/merodev-coder/glitch">GitHub ↗</a>
        </div>
      </article>
      <article id="pixel">
        <span>03</span>
        <div>
          <h3>PIXEL</h3>
          <em>Electron · Fastify · SQLite · Whisper.cpp</em>
          <p>
            A Windows assistant in preview that takes typed or spoken commands.
            I built local dictation, folder permissions and persistent task
            history so you can see which file operations finished after a
            restart.
          </p>
        </div>
        <div className="links">
          <a href="https://pixel.merodev1310.workers.dev">Live site ↗</a>
          <a href="https://github.com/merodev-coder/pixel">GitHub ↗</a>
        </div>
      </article>
    </section>
  );
}
