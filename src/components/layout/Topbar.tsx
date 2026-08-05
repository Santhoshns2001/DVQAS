import { useState } from "react";
import { Bell, ChevronDown, LogOut, Search, User as UserIcon } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { ROLE_LABELS } from "@/utils/constants";

export function Topbar({ title }: { title: string }) {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="flex h-16 items-center justify-between border-b border-steel-200 bg-white px-6">
      <div>
        <h1 className="font-display text-lg font-semibold text-ink-900">{title}</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
          <input
            type="text"
            placeholder="Search VIN, station, auditor…"
            className="w-64 rounded-md border border-steel-300 bg-steel-50 py-2 pl-9 pr-3 text-sm placeholder:text-ink-500/70 focus:border-signal-500 focus:outline-none focus:ring-2 focus:ring-signal-100"
          />
        </div>

        <button
          type="button"
          className="relative flex h-9 w-9 items-center justify-center rounded-md border border-steel-200 text-ink-700 hover:bg-steel-100"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-fail-600" />
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2.5 rounded-md border border-steel-200 py-1.5 pl-1.5 pr-2.5 hover:bg-steel-100"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-signal-100 text-signal-700">
              <UserIcon className="h-3.5 w-3.5" />
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-xs font-semibold leading-tight text-ink-900">
                {user?.fullName}
              </p>
              <p className="text-[11px] leading-tight text-ink-500">
                {user ? ROLE_LABELS[user.role] : ""}
              </p>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-ink-500" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 z-20 mt-2 w-48 rounded-md border border-steel-200 bg-white py-1.5 shadow-[var(--shadow-panel)]">
              <div className="border-b border-steel-200 px-3.5 py-2">
                <p className="text-xs font-medium text-ink-900">{user?.email}</p>
                <p className="text-[11px] text-ink-500">{user?.plant}</p>
              </div>
              <button
                type="button"
                onClick={logout}
                className="flex w-full items-center gap-2 px-3.5 py-2 text-left text-sm text-fail-600 hover:bg-fail-100/60"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
