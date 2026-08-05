import { NavLink } from "react-router-dom";
import {
  LayoutGrid,
  ClipboardList,
  Users,
  ShieldCheck,
  Settings,
} from "lucide-react";
import { clsx } from "clsx";
import { ROUTES } from "@/utils/constants";

const navItems = [
  { to: ROUTES.dashboard, label: "Dashboard", icon: LayoutGrid },
  { to: ROUTES.audits, label: "Audit Log", icon: ClipboardList },
  { to: ROUTES.users, label: "User Management", icon: Users },
];

export function Sidebar() {
  return (
    <aside className="hatch-panel hidden w-64 shrink-0 flex-col border-r border-graphite-800 bg-graphite-950 lg:flex">
      <div className="flex h-16 items-center gap-2.5 border-b border-graphite-800 px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-signal-600">
          <ShieldCheck className="h-4 w-4 text-white" />
        </div>
        <span className="font-display text-base font-semibold text-white">
          Veritas<span className="text-signal-500">QA</span>
        </span>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-6">
        <p className="px-3 pb-2 font-mono-data text-[10px] uppercase tracking-[0.18em] text-steel-300/50">
          Console
        </p>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              clsx(
                "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-graphite-800 text-white"
                  : "text-steel-300 hover:bg-graphite-900 hover:text-white"
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={clsx("h-4 w-4", isActive ? "text-signal-500" : "text-steel-300/70")} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-graphite-800 p-4">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-steel-300 hover:bg-graphite-900 hover:text-white"
        >
          <Settings className="h-4 w-4 text-steel-300/70" />
          Settings
        </NavLink>
      </div>
    </aside>
  );
}
