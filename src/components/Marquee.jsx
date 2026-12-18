const DEFAULT_ITEMS = [
  "Build Bold",
  "Ship Real Products",
  "Learn Daily",
  "React & Node",
  "AI Integrations",
  "DSA & Problem Solving",
  "Full-Stack Engineering",
  "Clean Code",
];

export default function Marquee({ items = DEFAULT_ITEMS }) {
  const repeated = [...items, ...items];

  return (
    <section className="mq" aria-label="Philosophy & Focus">
      <div className="tr dsp">
        {repeated.map((text, idx) => (
          <span key={idx}>{text}</span>
        ))}
      </div>
    </section>
  );
}
