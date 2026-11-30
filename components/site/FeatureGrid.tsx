/** "Our approach" cards, each with a small pixel-art illustration drawn from a bit pattern. */

const features: { title: string; desc: string; pattern: string[] }[] = [
  {
    title: "Practical by design",
    desc: "Start with rules and structured interactions. Add AI only where it offers value.",
    pattern: ["000111000", "001000100", "001000100", "011111110", "010010010", "010111010", "010010010", "011111110"],
  },
  {
    title: "Connected systems",
    desc: "Integrate the business tools you already use, from calendars to APIs.",
    pattern: ["000010000", "000111000", "001010100", "011010110", "111111111", "011010110", "001010100", "000111000", "000010000"],
  },
  {
    title: "Human in control",
    desc: "Design escalation and approval steps for sensitive or complex decisions.",
    pattern: ["000111000", "001000100", "001000100", "000111000", "000010000", "011111110", "100010001", "100010001", "000010000"],
  },
  {
    title: "Room to evolve",
    desc: "Build workflows that can be tested, refined and extended as your needs change.",
    pattern: ["000001100", "000011000", "000110000", "001100000", "011111110", "000001100", "000011000", "000110000", "001100000"],
  },
];

function PixelArt({ pattern }: { pattern: string[] }) {
  return (
    <svg viewBox="0 0 126 126" aria-hidden="true">
      {pattern.flatMap((row, y) =>
        [...row].map((v, x) =>
          v === "1" ? (
            <rect key={`${x}-${y}`} x={x * 14 + 2} y={y * 14 + 2} width="10" height="10" rx="2" fill="#f8f8f5" />
          ) : null,
        ),
      )}
    </svg>
  );
}

export default function FeatureGrid() {
  return (
    <div className="feature-grid">
      {features.map((f) => (
        <article key={f.title} className="feature">
          <div className="pixel">
            <PixelArt pattern={f.pattern} />
          </div>
          <h3>{f.title}</h3>
          <p>{f.desc}</p>
        </article>
      ))}
    </div>
  );
}
