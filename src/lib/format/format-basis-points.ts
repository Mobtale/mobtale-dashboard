// The backend works shares out in basis points; 267 reads as "2.67%".
export function formatBasisPoints(basisPoints: number | undefined): string {
  if (basisPoints === undefined) return "—";
  return `${(basisPoints / 100).toFixed(2)}%`;
}
