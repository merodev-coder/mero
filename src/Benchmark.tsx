import { Plot } from "./Controls";
export function Benchmark() {
  return (
    <section id="benchmark" className="block split">
      <div>
        <div className="meta">NULLSHIFT &nbsp; / &nbsp; Local benchmark</div>
        <h2>
          Under <i>load</i>
        </h2>
        <p>
          How quickly can a client submit work and move on? I tested three
          configurations on the same Windows machine, sending 300 echo requests
          with ten concurrent clients per run.
        </p>
        <p>
          The default SDK accepted 71% more jobs per second in v2.1. Latency
          varied across runs, with one default run reaching 70.19 ms at the 99th
          percentile.
        </p>
        <a
          className="more"
          href="https://github.com/merodev-coder/NULLSHIFT#v21-test-results"
        >
          Read the test results ↗
        </a>
      </div>
      <Plot />
    </section>
  );
}
