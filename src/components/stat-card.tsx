export function StatCard({ label, value, tone }: { label: string; value: string; tone?: "danger" }) {
  return (
    <div className="card">
      <div className="label">{label}</div>
      <div className={tone === "danger" ? "value danger" : "value"}>{value}</div>
    </div>
  );
}
