import { useEffect, useMemo, useState } from "react";
import { Plus, Search, UserPlus } from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { UserTable } from "../components/UserTable";
import { UserFormModal } from "../components/UserFormModal";
import { usersApi } from "@/api/users.api";
import type { ManagedUser, UserFormValues } from "@/types/user.types";

export default function UserManagementPage() {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserFormValues | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadUsers = () => {
    setIsLoading(true);
    usersApi.list().then((data) => {
      setUsers(data);
      setIsLoading(false);
    });
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.fullName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.plant.toLowerCase().includes(q)
    );
  }, [users, query]);

  const handleCreate = () => {
    setEditingUser(null);
    setModalOpen(true);
  };

  const handleEdit = (user: ManagedUser) => {
    setEditingUser(user);
    setModalOpen(true);
  };

  const handleDelete = async (user: ManagedUser) => {
    if (!window.confirm(`Remove ${user.fullName} from the console?`)) return;
    await usersApi.remove(user.id);
    loadUsers();
  };

  const handleSubmit = async (values: UserFormValues) => {
    setIsSubmitting(true);
    try {
      if (values.id) {
        await usersApi.update(values);
      } else {
        await usersApi.create(values);
      }
      setModalOpen(false);
      loadUsers();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DashboardLayout title="User Management">
      <Card>
        <CardHeader
          title="Console Users"
          subtitle={`${filteredUsers.length} of ${users.length} team members`}
          action={
            <Button onClick={handleCreate} size="sm">
              <Plus className="h-4 w-4" />
              Invite user
            </Button>
          }
        />

        <div className="border-b border-steel-200 px-5 py-3">
          <div className="relative max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
            <input
              type="text"
              placeholder="Search name, email, plant…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-md border border-steel-300 bg-steel-50 py-2 pl-9 pr-3 text-sm placeholder:text-ink-500/70 focus:border-signal-500 focus:outline-none focus:ring-2 focus:ring-signal-100"
            />
          </div>
        </div>

        {isLoading ? (
          <p className="px-5 py-10 text-center text-sm text-ink-500">Loading users…</p>
        ) : filteredUsers.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-5 py-14 text-center">
            <UserPlus className="h-8 w-8 text-ink-500" />
            <p className="text-sm font-medium text-ink-700">No matching users</p>
            <p className="text-xs text-ink-500">Try a different search, or invite a new team member.</p>
          </div>
        ) : (
          <UserTable users={filteredUsers} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </Card>

      {modalOpen && (
        <UserFormModal
          initialValues={editingUser}
          isSubmitting={isSubmitting}
          onClose={() => setModalOpen(false)}
          onSubmit={handleSubmit}
        />
      )}
    </DashboardLayout>
  );
}
