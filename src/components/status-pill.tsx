export function StatusPill({ text, tone }: { text: string; tone: "good" | "warn" | "bad" | "neutral" }) {
  return <span className={`pill ${tone}`}>{text}</span>;
}
