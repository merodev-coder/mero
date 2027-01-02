export function Contributions() {
  return (
    <section id="contributions" className="block">
      <div className="meta">GitHub &nbsp; / &nbsp; Pull requests</div>
      <h2>
        Open <i>source</i>
      </h2>
      <div className="prs">
        <a className="pr" href="https://github.com/redis/ioredis/pull/2426">
          <div className="repo">
            redis / ioredis <span>#2426 ↗</span>
          </div>
          <h3>Testing across Redis versions</h3>
          <p>
            I updated the scan stream tests to skip only the options a server
            doesn’t support. I also changed how the hash test reads the stream
            so errors reach Mocha and the connection closes on failure.
          </p>
          <div className="result">10 tests passed on Redis 8.12.2</div>
        </a>
        <a
          className="pr"
          href="https://github.com/taskforcesh/bullmq/pull/5558"
        >
          <div className="repo">
            taskforcesh / bullmq <span>#5558 ↗</span>
          </div>
          <h3>When will more workers help?</h3>
          <p>
            A group can have 100 jobs waiting and no free slots. I wrote a
            Node.js example for the BullMQ guide that checks group status and
            estimates how many jobs can actually start.
          </p>
          <div className="result">12 checks with simulated responses</div>
        </a>
      </div>
      <a
        className="more"
        href="https://github.com/search?q=author%3Amerodev-coder+is%3Apr&amp;type=pullrequests"
      >
        All my pull requests on GitHub ↗
      </a>
    </section>
  );
}
