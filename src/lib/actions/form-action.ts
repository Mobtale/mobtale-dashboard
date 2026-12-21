// A server action a form posts to.
export type FormAction = (formData: FormData) => Promise<void>;
