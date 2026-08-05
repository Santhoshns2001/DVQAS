import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { ROLE_LABELS } from "@/utils/constants";
import type { ManagedUser, UserStatus } from "@/types/user.types";

const statusConfig: Record<UserStatus, { tone: BadgeTone; label: string }> = {
  active: { tone: "pass", label: "Active" },
  invited: { tone: "signal", label: "Invited" },
  suspended: { tone: "fail", label: "Suspended" },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function UserTable({
  users,
  onEdit,
  onDelete,
}: {
  users: ManagedUser[];
  onEdit: (user: ManagedUser) => void;
  onDelete: (user: ManagedUser) => void;
}) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-steel-200 text-xs uppercase tracking-wide text-ink-500">
            <th className="px-5 py-3 font-medium">User</th>
            <th className="px-5 py-3 font-medium">Role</th>
            <th className="px-5 py-3 font-medium">Plant</th>
            <th className="px-5 py-3 font-medium">Status</th>
            <th className="px-5 py-3 font-medium">Audits</th>
            <th className="px-5 py-3 font-medium">Last active</th>
            <th className="px-5 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-steel-200">
          {users.map((user) => (
            <tr key={user.id} className="hover:bg-steel-50">
              <td className="px-5 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-signal-100 text-xs font-semibold text-signal-700">
                    {initials(user.fullName)}
                  </div>
                  <div>
                    <p className="font-medium text-ink-900">{user.fullName}</p>
                    <p className="text-xs text-ink-500">{user.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-3 text-ink-700">{ROLE_LABELS[user.role]}</td>
              <td className="px-5 py-3 text-ink-700">{user.plant}</td>
              <td className="px-5 py-3">
                <Badge tone={statusConfig[user.status].tone}>
                  {statusConfig[user.status].label}
                </Badge>
              </td>
              <td className="px-5 py-3 font-mono-data text-ink-900">
                {user.auditsCompleted}
              </td>
              <td className="px-5 py-3 text-ink-500">{formatDate(user.lastActive)}</td>
              <td className="relative px-5 py-3 text-right">
                <button
                  type="button"
                  onClick={() => setOpenMenuId(openMenuId === user.id ? null : user.id)}
                  className="rounded-md p-1.5 text-ink-500 hover:bg-steel-100"
                  aria-label="Row actions"
                >
                  <MoreVertical className="h-4 w-4" />
                </button>
                {openMenuId === user.id && (
                  <div className="absolute right-5 z-10 mt-1 w-36 rounded-md border border-steel-200 bg-white py-1 shadow-[var(--shadow-panel)]">
                    <button
                      type="button"
                      onClick={() => {
                        onEdit(user);
                        setOpenMenuId(null);
                      }}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-ink-700 hover:bg-steel-100"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onDelete(user);
                        setOpenMenuId(null);
                      }}
                      className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-fail-600 hover:bg-fail-100/60"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
