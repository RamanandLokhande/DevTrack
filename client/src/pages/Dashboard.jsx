import { LogOut, CheckCircle2 } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import Button from "../components/ui/Button";
import Brand from "../components/layout/Brand";

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between border-b border-border px-6 py-4">
        <Brand />

        <Button
          variant="secondary"
          onClick={logout}
        >
          <LogOut size={16} />
          Logout
        </Button>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <h1 className="text-3xl font-semibold tracking-tight">
          Welcome, {user?.name?.split(" ")[0] || "Developer"}.
        </h1>

        <p className="mt-2 text-muted">
          Your development workspace is ready.
        </p>

        <div className="mt-8 rounded-xl border border-border bg-surface p-6">
          <div className="flex items-center gap-2 text-success">
            <CheckCircle2 size={20} />

            <span className="font-medium">
              Authentication successful
            </span>
          </div>

          <p className="mt-3 text-sm text-muted">
            Signed in as {user?.email}
          </p>
        </div>
      </main>
    </div>
  );
}