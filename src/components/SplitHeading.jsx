export default function SplitHeading({ eyebrow, lines = [], style, className = "" }) {
  const lineArray = Array.isArray(lines) ? lines : lines.split("|");

  return (
    <div className={className}>
      {eyebrow && <div className="eb">{eyebrow}</div>}
      <h2 className="h2 dsp hd rv-h" style={style}>
        {lineArray.map((line, idx) => (
          <span key={idx} className="ln">
            <span>{line.trim()}</span>
          </span>
        ))}
      </h2>
    </div>
  );
}
