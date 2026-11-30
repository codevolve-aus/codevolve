"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "./icons";

type DemoKey = "cake" | "clinic" | "support" | "ops";

type Demo = {
  tab: string;
  customer: string;
  reply: string;
  title: string;
  desc: string;
  nodes: [string, string, string, string, string];
};

const demos: Record<DemoKey, Demo> = {
  cake: {
    tab: "Cake ordering",
    customer: "Can I order a chocolate cake for Saturday?",
    reply: "Absolutely! Let's check your options. 🎂",
    title: "From cake enquiry to confirmed order.",
    desc: "Collect flavours, sizes and delivery details, check availability and guide customers through an order on WhatsApp.",
    nodes: ["WhatsApp", "Order details", "Check menu", "Check slots", "Confirm order"],
  },
  clinic: {
    tab: "Diet clinics",
    customer: "Can I book a dietitian consultation?",
    reply: "Of course! Let's find a suitable appointment.",
    title: "Make clinic bookings simpler.",
    desc: "Handle appointment enquiries, show available slots and send booking confirmations. Clinical advice remains with the healthcare professional.",
    nodes: ["WhatsApp", "Booking details", "View services", "Check slots", "Confirm booking"],
  },
  support: {
    tab: "AI support",
    customer: "Where is my order?",
    reply: "I can help with that. Let's look up your order.",
    title: "Helpful support, with human backup.",
    desc: "Use approved business knowledge and tools to handle common enquiries, with a handoff to staff when a request needs a person.",
    nodes: ["New enquiry", "AI agent", "Knowledge base", "Order lookup", "Reply / handoff"],
  },
  ops: {
    tab: "Business workflows",
    customer: "New customer enquiry received",
    reply: "A lead record and team notification can be created.",
    title: "Connect your everyday tools.",
    desc: "Route incoming information, validate it, create records and notify the right people without repetitive manual copying.",
    nodes: ["New event", "Validate data", "Update CRM", "Notify team", "Record outcome"],
  },
};

const keys = Object.keys(demos) as DemoKey[];

/** Node layout on the canvas: position, width, glyph and stage label. */
const layout = [
  { x: 15, y: 152, w: 105, glyph: "◉", detail: "TRIGGER", ports: [105] },
  { x: 180, y: 152, w: 120, glyph: "⌘", detail: "PROCESS", ports: [0, 120] },
  { x: 405, y: 37, w: 120, glyph: "▤", detail: "DATA", ports: [0, 120] },
  { x: 405, y: 267, w: 120, glyph: "◇", detail: "RULES", ports: [0, 120] },
  { x: 620, y: 152, w: 125, glyph: "✓", detail: "ACTION", ports: [0] },
];

/** Edges, keyed by the node they lead into (they light up when that node completes). */
const edges = [
  { to: 1, d: "M120 200H180" },
  { to: 2, d: "M300 200H330Q350 200 350 180V101Q350 85 370 85H405" },
  { to: 3, d: "M300 200H330Q350 200 350 220V299Q350 315 370 315H405" },
  { to: 4, d: "M525 85H554Q575 85 575 110V180Q575 200 595 200H620" },
  { to: 4, d: "M525 315H554Q575 315 575 290V220Q575 200 595 200H620" },
];

const stages = [[0], [1], [2, 3], [4]];

type NodeState = "idle" | "active" | "complete";
type RunStatus = "ready" | "running" | "done";

const idleNodes = (): NodeState[] => layout.map(() => "idle");

/** Tabbed, simulated workflow canvas ("See it in action"). No live integrations. */
export default function WorkflowDemo() {
  const [selected, setSelected] = useState<DemoKey>("cake");
  const [nodeStates, setNodeStates] = useState<NodeState[]>(idleNodes);
  const [status, setStatus] = useState<RunStatus>("ready");
  const [statusText, setStatusText] = useState("Ready to run example");
  const runId = useRef(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Cancel any in-flight run on unmount.
  useEffect(() => () => void runId.current++, []);

  const demo = demos[selected];

  function reset() {
    runId.current++;
    setNodeStates(idleNodes());
    setStatus("ready");
    setStatusText("Ready to run example");
  }

  function choose(key: DemoKey) {
    reset();
    setSelected(key);
  }

  function onTabKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    let next: number;
    if (e.key === "ArrowRight") next = (i + 1) % keys.length;
    else if (e.key === "ArrowLeft") next = (i + keys.length - 1) % keys.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = keys.length - 1;
    else return;
    e.preventDefault();
    choose(keys[next]);
    tabRefs.current[next]?.focus();
  }

  async function run() {
    reset();
    const id = runId.current;
    const names = demos[selected].nodes;
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 80 : 650;
    setStatus("running");

    for (const stage of stages) {
      if (id !== runId.current) return;
      setNodeStates((s) => s.map((v, i) => (stage.includes(i) ? "active" : v)));
      setStatusText("Simulating: " + stage.map((i) => names[i]).join(" + "));
      await new Promise((r) => setTimeout(r, delay));
      if (id !== runId.current) return;
      setNodeStates((s) => s.map((v, i) => (stage.includes(i) ? "complete" : v)));
    }
    setStatus("done");
    setStatusText("Example completed · no live messages sent");
  }

  return (
    <div className="dark-panel">
      <div className="tabs" role="tablist" aria-label="Automation examples">
        {keys.map((key, i) => (
          <button
            key={key}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            className="tab"
            id={`tab-${key}`}
            role="tab"
            aria-controls="demo-panel"
            aria-selected={selected === key}
            tabIndex={selected === key ? 0 : -1}
            onClick={() => choose(key)}
            onKeyDown={(e) => onTabKey(e, i)}
          >
            {demos[key].tab}
          </button>
        ))}
      </div>

      <div className="demo-layout" id="demo-panel" role="tabpanel" aria-labelledby={`tab-${selected}`}>
        <div className="demo-info">
          <div className="mini-preview">
            <div className="bubble">{demo.customer}</div>
            <div className="bubble reply">{demo.reply}</div>
          </div>
          <h3>{demo.title}</h3>
          <p>{demo.desc}</p>
          <button type="button" className="pill" onClick={run} disabled={status === "running"}>
            Run example <Icon name="arrow" />
          </button>
          <div className="demo-note">Interactive simulation · not a live integration</div>
        </div>

        <div className="canvas">
          <div className="canvas-header">
            <span>CODEVOLVE / WORKFLOW PREVIEW</span>
            <span>● DEMO MODE</span>
          </div>
          <svg viewBox="0 0 760 400" role="img" aria-label="Example automation workflow">
            {edges.map((e) => (
              <path
                key={e.d}
                className={nodeStates[e.to] === "complete" ? "edge complete" : "edge"}
                d={e.d}
              />
            ))}
            {layout.map((n, i) => {
              const cx = n.w / 2;
              const state = nodeStates[i];
              return (
                <g
                  key={i}
                  className={state === "idle" ? "node" : `node ${state}`}
                  transform={`translate(${n.x} ${n.y})`}
                >
                  <rect width={n.w} height="96" rx="14" />
                  <text className="glyph" x={cx} y="33" textAnchor="middle">
                    {n.glyph}
                  </text>
                  <text className="lbl" x={cx} y="57" textAnchor="middle">
                    {demo.nodes[i]}
                  </text>
                  <text className="detail" x={cx} y="74" textAnchor="middle">
                    {n.detail}
                  </text>
                  {n.ports.map((px) => (
                    <circle key={px} className="port" cx={px} cy="48" r="4" />
                  ))}
                </g>
              );
            })}
          </svg>
          <div
            className={status === "ready" ? "canvas-status" : `canvas-status ${status}`}
            aria-live="polite"
          >
            <span className="status-dot" />
            <span>{statusText}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
