import type { FormAction } from "@/lib/actions/form-action";
import type { ApiCredential } from "@/lib/api/types/api-credential";
import { formatDateTime } from "@/lib/format/format-date-time";

export function ApiCredentialsTable({
  appId,
  credentials,
  revokeAction,
}: {
  appId: string;
  credentials: ApiCredential[];
  revokeAction: FormAction;
}) {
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
                <form action={revokeAction} className="actions">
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
