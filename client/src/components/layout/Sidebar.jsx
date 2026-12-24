import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  Columns3,
  Bug,
  Settings,
  LogOut,
  X,
} from "lucide-react";

import Brand from "./Brand";
import { useAuth } from "../../hooks/useAuth";

const navigation = [
  { label: "Overview", path: "/dashboard", icon: LayoutDashboard },
  { label: "Projects", path: "/projects", icon: FolderKanban },
  { label: "My Tasks", path: "/tasks", icon: ListTodo },
  { label: "Board", path: "/board", icon: Columns3 },
  { label: "Issues", path: "/issues", icon: Bug },
];

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();

  const initials = (user?.name || "Developer")
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2.5
    text-sm font-medium transition-colors
    ${
      isActive
        ? "bg-primary-soft text-primary"
        : "text-muted hover:bg-surface-hover hover:text-foreground"
    }`;

  return (
    <>
      {open && (
        <button
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-60
          flex-col border-r border-border bg-surface
          transition-transform duration-200
          lg:sticky lg:top-0 lg:h-screen lg:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Brand />

          <button
            onClick={onClose}
            aria-label="Close sidebar"
            className="text-muted lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5">
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted">
            Workspace
          </p>

          <div className="space-y-1">
            {navigation.map(({ label, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                className={linkClass}
                onClick={onClose}
              >
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
          </div>
        </nav>

        <div className="space-y-1 border-t border-border p-3">
          <NavLink
            to="/settings"
            className={linkClass}
            onClick={onClose}
          >
            <Settings size={18} />
            Settings
          </NavLink>

          <button
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted hover:bg-surface-hover hover:text-danger"
          >
            <LogOut size={18} />
            Sign out
          </button>

          <div className="mt-3 flex items-center gap-3 border-t border-border px-2 pt-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
              {initials}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                {user?.name}
              </p>

              <p className="truncate text-xs text-muted">
                Personal workspace
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}