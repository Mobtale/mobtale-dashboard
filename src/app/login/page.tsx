import { signIn } from "./sign-in";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; expired?: string }>;
}) {
  const { error, expired } = await searchParams;
  return (
    <main>
      <h1>Mobtale Dashboard</h1>
      <form action={signIn} className="card" style={{ maxWidth: 420, display: "grid", gap: 12 }}>
        <label htmlFor="token">Dashboard token</label>
        <input id="token" name="token" type="password" autoComplete="off" required placeholder="mdt_..." />
        {expired && <p className="label">Your session ended. Sign in again.</p>}
        {error && <p className="danger">That token was not accepted.</p>}
        <button type="submit">Sign in</button>
      </form>
    </main>
  );
}
