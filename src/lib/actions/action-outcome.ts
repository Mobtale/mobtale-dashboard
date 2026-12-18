import type { ActionDone } from "./action-done";

export type ActionOutcome = { ok: true; done: ActionDone } | { ok: false; code: string; requestId?: string };
