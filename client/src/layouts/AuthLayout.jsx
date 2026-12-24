import { Outlet } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../hooks/useTheme";
import Brand from "../components/layout/Brand";
import Button from "../components/ui/Button";

export default function AuthLayout() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex min-h-screen flex-col bg-background">

      <header className="flex items-center justify-between px-6 py-5 sm:px-10">
        <Brand />

        <Button
          variant="secondary"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="px-3"
        >
          {theme === "light" ? (
            <Moon size={17} />
          ) : (
            <Sun size={17} />
          )}
        </Button>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-[380px]">
          <Outlet />
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-muted">
        Organize. Build. Deliver.
      </footer>

    </div>
  );
}