import type { DayPoint } from "@/lib/publisher/day-point";
import { formatDay } from "@/lib/format/format-day";

const width = 640;
const height = 200;
const pad = { top: 12, right: 12, bottom: 28, left: 12 };

// A plain SVG line, drawn on the server. formatValue labels the highest point and the tooltips.
export function LineChart({
  points,
  label,
  formatValue,
}: {
  points: DayPoint[];
  label: string;
  formatValue: (value: number) => string;
}) {
  if (points.length === 0) return <p className="label">Nothing in this range yet.</p>;
  const highest = Math.max(0, ...points.map((point) => point.value));
  const max = Math.max(1, highest);
  const innerWidth = width - pad.left - pad.right;
  const innerHeight = height - pad.top - pad.bottom;
  const x = (i: number) => pad.left + (points.length === 1 ? innerWidth / 2 : (i * innerWidth) / (points.length - 1));
  const y = (value: number) => pad.top + innerHeight - (value / max) * innerHeight;
  const path = points
    .map((point, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(point.value).toFixed(1)}`)
    .join(" ");
  const tickEvery = Math.max(1, Math.ceil(points.length / 6));
  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
        <line x1={pad.left} x2={width - pad.right} y1={y(0)} y2={y(0)} className="axis" />
        <line x1={pad.left} x2={width - pad.right} y1={y(max)} y2={y(max)} className="grid-line" />
        <path d={path} className="series" />
        {points.map((point, i) => (
          <circle key={point.day} cx={x(i)} cy={y(point.value)} r={3} className="dot">
            <title>{`${formatDay(point.day)}: ${formatValue(point.value)}`}</title>
          </circle>
        ))}
        {points.map((point, i) =>
          i % tickEvery === 0 || i === points.length - 1 ? (
            <text key={`t-${point.day}`} x={x(i)} y={height - 8} textAnchor="middle" className="tick">
              {formatDay(point.day)}
            </text>
          ) : null,
        )}
      </svg>
      <figcaption className="label">
        {label} · highest {formatValue(highest)}
      </figcaption>
    </figure>
  );
}
