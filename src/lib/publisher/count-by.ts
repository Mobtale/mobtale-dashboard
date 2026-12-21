// Adds up the count fields of rows that share a key, keeping the first row's
// other fields, in the order keys first appear. For counts only: money is
// never added up in the dashboard.
export function countBy<Row, Counts extends Record<string, number>>(
  rows: Row[],
  keyOf: (row: Row) => string,
  countsOf: (row: Row) => Counts,
): { key: string; first: Row; counts: Counts }[] {
  const groups = new Map<string, { key: string; first: Row; counts: Counts }>();
  for (const row of rows) {
    const key = keyOf(row);
    const counts = countsOf(row);
    const group = groups.get(key);
    if (!group) {
      groups.set(key, { key, first: row, counts: { ...counts } });
      continue;
    }
    const total: Record<string, number> = group.counts;
    for (const [field, value] of Object.entries(counts)) {
      total[field] = (total[field] ?? 0) + value;
    }
  }
  return [...groups.values()];
}
