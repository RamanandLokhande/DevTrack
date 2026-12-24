import { Sun, Moon, LogOut } from "lucide-react";

import { useAuth } from "../hooks/useAuth";
import { useTheme } from "../hooks/useTheme";
import Button from "../components/ui/Button";

export default function Settings() {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Settings
        </h1>

        <p className="mt-2 text-sm text-muted">
          Manage your account and workspace preferences.
        </p>
      </div>

      <section className="rounded-xl border border-border bg-surface p-6">
        <h2 className="font-semibold">Profile</h2>

        <div className="mt-5 space-y-4">
          <div>
            <p className="text-xs text-muted">Full name</p>
            <p className="mt-1 font-medium">{user?.name}</p>
          </div>

          <div>
            <p className="text-xs text-muted">Email address</p>
            <p className="mt-1 break-all font-medium">
              {user?.email}
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-surface p-6">
        <h2 className="font-semibold">Appearance</h2>

        <p className="mt-2 text-sm text-muted">
          Choose your preferred workspace theme.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-4">
          {[
            { value: "light", label: "Light", icon: Sun },
            { value: "dark", label: "Dark", icon: Moon },
          ].map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => setTheme(value)}
              aria-pressed={theme === value}
              className={`flex flex-col items-center gap-3 rounded-xl border p-5 transition-colors ${
                theme === value
                  ? "border-primary bg-primary-soft text-primary"
                  : "border-border hover:bg-surface-hover"
              }`}
            >
              <Icon size={24} />
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface p-6">
        <div>
          <h2 className="font-semibold">Session</h2>

          <p className="mt-1 text-sm text-muted">
            Sign out of your workspace.
          </p>
        </div>

        <Button variant="danger" onClick={logout}>
          <LogOut size={16} />
          Sign out
        </Button>
      </section>
    </div>
  );
}