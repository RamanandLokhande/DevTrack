import { useLocation } from "react-router-dom";
import { Menu, Sun, Moon, ChevronRight } from "lucide-react";

import { useTheme } from "../../hooks/useTheme";
import Button from "../ui/Button";

const pageNames = {
  dashboard: "Overview",
  projects: "Projects",
  tasks: "My Tasks",
  board: "Board",
  issues: "Issues",
  settings: "Settings",
};

export default function Navbar({ onMenuClick }) {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const segment = location.pathname.split("/")[1];
  const page = pageNames[segment] || "Workspace";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-surface px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          aria-label="Open navigation"
          className="rounded-lg p-2 text-muted hover:bg-surface-hover lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div className="flex items-center gap-2 text-sm">
          <span className="hidden text-muted sm:inline">
            Workspace
          </span>

          <ChevronRight
            size={14}
            className="hidden text-muted sm:block"
          />

          <span className="font-medium">{page}</span>
        </div>
      </div>

      <Button
        variant="ghost"
        onClick={toggleTheme}
        aria-label="Toggle color theme"
        className="px-3"
      >
        {theme === "light" ? (
          <Moon size={18} />
        ) : (
          <Sun size={18} />
        )}
      </Button>
    </header>
  );
}