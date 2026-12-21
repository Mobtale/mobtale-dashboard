import { blockOwnCategoryFromForm } from "@/app/(dashboard)/publisher/actions/block-own-category-from-form";
import { unblockOwnCategoryFromForm } from "@/app/(dashboard)/publisher/actions/unblock-own-category-from-form";
import type { BlockedCategories } from "@/lib/api/types/blocked-categories";
import { formatDateTime } from "@/lib/format/format-date-time";
import { brandCategoryLabels } from "@/lib/tenants/brand-category-labels";
import { StatusPill } from "./status-pill";

export function CategoryControlsTable({ blocked }: { blocked: BlockedCategories }) {
  const blockedAt = new Map(blocked.items.map((item) => [item.category, item.blockedAt]));
  return (
    <table>
      <thead>
        <tr>
          <th>Category</th>
          <th>Status</th>
          <th>Blocked since</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {blocked.categories.map((category) => {
          const since = blockedAt.get(category);
          return (
            <tr key={category}>
              <td>{brandCategoryLabels[category]}</td>
              <td>{since ? <StatusPill text="Blocked" tone="bad" /> : <StatusPill text="Allowed" tone="good" />}</td>
              <td>{since ? formatDateTime(since) : "—"}</td>
              <td>
                <form action={since ? unblockOwnCategoryFromForm : blockOwnCategoryFromForm}>
                  <input type="hidden" name="category" value={category} />
                  <button type="submit" className={since ? undefined : "danger-button"}>
                    {since ? "Allow" : "Block"}
                  </button>
                </form>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
