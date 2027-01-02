import { useEffect, useState, useId } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const cairo = new Intl.DateTimeFormat("en-US", {
  timeZone: "Africa/Cairo",
  hour: "numeric",
  minute: "2-digit",
});
export function Clock() {
  const [time, setTime] = useState(() => cairo.format(new Date()));
  useEffect(() => {
    const id = setInterval(() => setTime(cairo.format(new Date())), 10000);
    return () => clearInterval(id);
  }, []);
  return <time>{time}</time>;
}

type SkillProps = { title: string; children: string; initialOpen: boolean };
export function Skill({ title, children, initialOpen }: SkillProps) {
  const [open, setOpen] = useState(initialOpen);
  const id = useId();
  const reduce = useReducedMotion();
  return (
    <div className="skill-row">
      <button
        className="skill"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        {title}
      </button>
      <div id={id}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              style={{ overflow: "hidden" }}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: reduce ? 0 : 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p>{children}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const metrics = [
  {
    name: "Throughput",
    label: "Submissions per second · Higher is better",
    values: [661, 1129, 1257],
  },
  {
    name: "P95",
    label: "95th percentile latency (ms) · Lower is better",
    values: [18.49, 13.87, 11.6],
  },
  {
    name: "P99",
    label: "99th percentile latency (ms) · Lower is better",
    values: [115.23, 16.24, 15.05],
  },
] as const;
const series = ["v2.0 baseline", "v2.1 default", "v2.1 Node transport"];
export function Plot() {
  const [index, setIndex] = useState(0);
  const { label, values } = metrics[index];
  const reduce = useReducedMotion();
  return (
    <div className="plot">
      <div role="group" aria-label="Benchmark metric">
        {metrics.map((m, i) => (
          <button
            key={m.name}
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
          >
            {index === i && (
              <motion.span
                className="indicator"
                layoutId="metric"
                transition={{ duration: reduce ? 0 : 0.25 }}
              />
            )}
            {m.name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <p id="units">{label}</p>
        {series.map((name, i) => (
          <div className="bar" key={name}>
            {name}
            <strong>
              {values[i].toLocaleString("en-US", {
                minimumFractionDigits: index ? 2 : 0,
              })}
            </strong>
            <div>
              <motion.span
                initial={false}
                animate={{ scaleX: values[i] / Math.max(...values) }}
                transition={{
                  duration: reduce ? 0 : 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <small>Median of three runs per configuration</small>
    </div>
  );
}
