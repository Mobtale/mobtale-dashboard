import type { SupportTopic } from "../api/types/support-topic";
import { supportTopicLabels } from "./support-topic-labels";

export function isSupportTopic(value: unknown): value is SupportTopic {
  return typeof value === "string" && Object.hasOwn(supportTopicLabels, value);
}
