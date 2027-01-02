import { Skill } from "./Controls";
export function Skills() {
  return (
    <section id="skills" className="block">
      <div className="meta">Tools &amp; techniques</div>
      <h2>
        Technical <i>skills</i>
      </h2>
      <Skill title="Backend development" initialOpen={true}>
        TypeScript, Node.js, Fastify and HTTP APIs. In NULLSHIFT I separated job
        submission from execution so clients can track work by ID while workers
        handle retries.
      </Skill>
      <Skill title="Data &amp; persistence" initialOpen={false}>
        Redis for scheduling and server settings, PostgreSQL for job history,
        and SQLite with Drizzle ORM for local task records in PIXEL.
      </Skill>
      <Skill title="Interfaces &amp; desktop apps" initialOpen={false}>
        I use React and React Flow to map Discord workflows in Glitch. In PIXEL,
        Electron connects the desktop interface to local voice commands through
        Whisper.cpp.
      </Skill>
      <Skill title="Testing &amp; automation" initialOpen={false}>
        I use Vitest, the Node.js test runner and GitHub Actions. For PIXEL,
        Windows CI covers installation, upgrades, task persistence and removal.
      </Skill>
    </section>
  );
}
