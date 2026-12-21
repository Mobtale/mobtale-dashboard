import { formatCount } from "@/lib/format/format-count";
import { percentOf } from "@/lib/format/percent-of";

export type FunnelStep = { label: string; value: number };

// Each step as a bar against the first, with its share of the step before.
export function FunnelBars({ steps }: { steps: FunnelStep[] }) {
  const first = steps[0]?.value ?? 0;
  return (
    <div className="funnel">
      {steps.map((step, i) => {
        const previous = i === 0 ? undefined : steps[i - 1];
        return (
          <div key={step.label} className="funnel-row">
            <span className="funnel-label">{step.label}</span>
            <span className="funnel-track">
              <span className="funnel-bar" style={{ width: first > 0 ? `${(step.value / first) * 100}%` : "0%" }} />
            </span>
            <span className="funnel-value">
              {formatCount(step.value)}
              {previous ? <span className="label"> · {percentOf(step.value, previous.value)}</span> : null}
            </span>
          </div>
        );
      })}
    </div>
  );
}
