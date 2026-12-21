import Link from "next/link";
import { signIn } from "./sign-in";
import { signInWithPasswordFromForm } from "./sign-in-with-password-from-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; expired?: string }>;
}) {
  const { error, expired } = await searchParams;
  return (
    <main className="sign-in">
      <h1>Mobtale Dashboard</h1>
      <form action={signInWithPasswordFromForm} className="card form">
        <h2>Sign in</h2>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="username" required />
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required />
        {expired && <p className="label">Your session ended. Sign in again.</p>}
        {error === "password" && (
          <p className="danger">
            That email and password didn't match. After 10 wrong tries, wait 15 minutes before trying again.
          </p>
        )}
        <button type="submit">Sign in</button>
        <p className="label">
          Got an invite code? <Link href="/login/invite">Set your password</Link>.
        </p>
      </form>
      <details className="card">
        <summary>Sign in with a dashboard token</summary>
        <form action={signIn} className="form">
          <label htmlFor="token">Dashboard token</label>
          <input id="token" name="token" type="password" autoComplete="off" required placeholder="mdt_..." />
          {error === "1" && <p className="danger">That token was not accepted.</p>}
          <button type="submit">Sign in with token</button>
        </form>
      </details>
    </main>
  );
}
