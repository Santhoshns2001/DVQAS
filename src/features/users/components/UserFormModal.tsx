import { useEffect, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ROLE_LABELS } from "@/utils/constants";
import type { UserFormValues } from "@/types/user.types";
import type { UserRole } from "@/types/auth.types";

const emptyForm: UserFormValues = {
  fullName: "",
  email: "",
  role: "auditor",
  plant: "",
  status: "invited",
};

export function UserFormModal({
  initialValues,
  isSubmitting,
  onClose,
  onSubmit,
}: {
  initialValues: UserFormValues | null;
  isSubmitting: boolean;
  onClose: () => void;
  onSubmit: (values: UserFormValues) => void;
}) {
  const [values, setValues] = useState<UserFormValues>(initialValues ?? emptyForm);
  const isEdit = Boolean(initialValues?.id);

  useEffect(() => {
    setValues(initialValues ?? emptyForm);
  }, [initialValues]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-graphite-950/50 px-4">
      <div className="w-full max-w-md rounded-[var(--radius-panel)] bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-steel-200 px-5 py-4">
          <h3 className="font-display text-base font-semibold text-ink-900">
            {isEdit ? "Edit team member" : "Invite team member"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-ink-500 hover:bg-steel-100"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-5 py-5">
          <Input
            label="Full name"
            required
            value={values.fullName}
            onChange={(e) => setValues((v) => ({ ...v, fullName: e.target.value }))}
          />
          <Input
            label="Work email"
            type="email"
            required
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          />
          <Input
            label="Plant / Station"
            required
            placeholder="e.g. Plant 3 – Chassis & Trim"
            value={values.plant}
            onChange={(e) => setValues((v) => ({ ...v, plant: e.target.value }))}
          />

          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-700">Role</label>
            <select
              value={values.role}
              onChange={(e) =>
                setValues((v) => ({ ...v, role: e.target.value as UserRole }))
              }
              className="w-full rounded-md border border-steel-300 bg-white px-3.5 py-2.5 text-sm text-ink-900 focus:border-signal-500 focus:outline-none focus:ring-2 focus:ring-signal-100"
            >
              {Object.entries(ROLE_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-ink-700">Status</label>
            <select
              value={values.status}
              onChange={(e) =>
                setValues((v) => ({
                  ...v,
                  status: e.target.value as UserFormValues["status"],
                }))
              }
              className="w-full rounded-md border border-steel-300 bg-white px-3.5 py-2.5 text-sm text-ink-900 focus:border-signal-500 focus:outline-none focus:ring-2 focus:ring-signal-100"
            >
              <option value="invited">Invited</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isSubmitting}>
              {isEdit ? "Save changes" : "Send invite"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
