import Link from "next/link";
import { acceptInviteFromForm } from "../accept-invite-from-form";

const errors: Record<string, string> = {
  invite:
    "That email and invite code didn't match, or the code has expired or was already used. Ask whoever invited you for a new code.",
  password: "Pick a password of 10 to 128 characters.",
  mismatch: "The two passwords weren't the same.",
};

export default async function AcceptInvitePage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const message = error && Object.hasOwn(errors, error) ? errors[error] : undefined;
  return (
    <main className="sign-in">
      <h1>Mobtale Dashboard</h1>
      <form action={acceptInviteFromForm} className="card form">
        <h2>Set your password</h2>
        <p className="label">Use the email you were invited with and the code you were given.</p>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="username" required />
        <label htmlFor="inviteCode">Invite code</label>
        <input id="inviteCode" name="inviteCode" autoComplete="off" required placeholder="XXXX-XXXX-XXXX" />
        <label htmlFor="password">New password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={10}
          maxLength={128}
          required
        />
        <label htmlFor="confirmPassword">The same password again</label>
        <input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" required />
        {message && <p className="danger">{message}</p>}
        <button type="submit">Set password and sign in</button>
        <p className="label">
          Already set one? <Link href="/login">Sign in</Link>.
        </p>
      </form>
    </main>
  );
}
