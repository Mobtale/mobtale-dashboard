export function StatCard({
  label,
  value,
  hint,
  tone,
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "danger";
}) {
  return (
    <div className="card stat">
      <div className="label">{label}</div>
      <div className={tone === "danger" ? "value danger" : "value"}>{value}</div>
      {hint ? <div className="hint">{hint}</div> : null}
    </div>
  );
}
