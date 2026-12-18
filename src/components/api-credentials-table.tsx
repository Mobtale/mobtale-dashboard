import { revokeApiCredentialFromForm } from "@/app/(dashboard)/admin/actions/revoke-api-credential-from-form";
import type { ApiCredential } from "@/lib/api/types/api-credential";
import { formatDateTime } from "@/lib/format/format-date-time";

export function ApiCredentialsTable({ appId, credentials }: { appId: string; credentials: ApiCredential[] }) {
  if (credentials.length === 0) return <p className="label">No API keys yet.</p>;
  return (
    <table>
      <thead>
        <tr>
          <th>Starts with</th>
          <th>Environment</th>
          <th>Issued</th>
          <th>Revoked</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {credentials.map((credential) => (
          <tr key={credential.credentialId}>
            <td>
              <code>{credential.secretPrefix}</code>
            </td>
            <td>{credential.environment}</td>
            <td>{formatDateTime(credential.createdAt)}</td>
            <td>{credential.revokedAt ? formatDateTime(credential.revokedAt) : "No"}</td>
            <td>
              {!credential.revokedAt && (
                <form action={revokeApiCredentialFromForm} className="actions">
                  <input type="hidden" name="appId" value={appId} />
                  <input type="hidden" name="credentialId" value={credential.credentialId} />
                  <label className="confirm">
                    <input type="checkbox" name="confirmed" required />
                    Apps using it stop working
                  </label>
                  <button type="submit" className="danger-button">
                    Revoke
                  </button>
                </form>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
