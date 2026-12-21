import type { SupportTopic } from "../api/types/support-topic";

export const supportTopicLabels: Record<SupportTopic, string> = {
  integration: "SDK and integration",
  payments: "Payments and payouts",
  campaigns: "Campaigns",
  account: "Account and access",
  other: "Something else",
};
