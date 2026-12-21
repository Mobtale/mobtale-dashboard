export function DetailRows({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return (
    <div className="rows">
      {rows.map(([label, value]) => (
        <div key={label} className="row-item">
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
    </div>
  );
}
