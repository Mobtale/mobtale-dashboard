import type { SecretOnceState } from "./secret-once-state";

// A server action that hands a new secret back to the form that asked, once.
export type SecretOnceAction = (previous: SecretOnceState, formData: FormData) => Promise<SecretOnceState>;
