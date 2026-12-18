import type { ActionNotice } from "./action-notice";
import type { FormValues } from "./form-values";

// A long form's state: what was sent, and why it failed if it did.
export type FormState = { notice?: ActionNotice; values: FormValues };
