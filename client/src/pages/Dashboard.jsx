import {
  FolderKanban,
  Activity,
  ListTodo,
  CheckCircle2,
  AlertCircle,
  Bug,
  RefreshCw,
} from "lucide-react";

import { useAuth } from "../hooks/useAuth";
import { useDashboard } from "../hooks/useDashboard";
import { getErrorMessage } from "../utils/getErrorMessage";

import Button from "../components/ui/Button";
import ErrorState from "../components/ui/ErrorState";

import StatCard from "../components/dashboard/StatCard";
import TaskProgress from "../components/dashboard/TaskProgress";
import PriorityChart from "../components/dashboard/PriorityChart";
import RecentProjects from "../components/dashboard/RecentProjects";
import RecentTasks from "../components/dashboard/RecentTasks";

export default function Dashboard() {
  const { user } = useAuth();

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useDashboard();

  const firstName =
    user?.name?.split(" ")[0] || "Developer";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Welcome, {firstName}.
          </h1>

          <p className="mt-2 text-sm text-muted">
            Here's what's happening in your workspace.
          </p>
        </div>

        <Button
          variant="secondary"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          <RefreshCw
            size={16}
            className={isFetching ? "animate-spin" : ""}
          />
          Refresh
        </Button>
      </div>

      {isPending ? (
        <div
          role="status"
          aria-label="Loading dashboard"
          className="space-y-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-32 animate-pulse rounded-xl border border-border bg-surface-hover"
              />
            ))}
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            <div className="h-64 animate-pulse rounded-xl bg-surface-hover" />
            <div className="h-64 animate-pulse rounded-xl bg-surface-hover" />
          </div>
        </div>
      ) : isError ? (
        <ErrorState
          message={getErrorMessage(error)}
          onRetry={() => refetch()}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total projects"
              value={data.projects.total}
              icon={FolderKanban}
              description="All your projects"
            />

            <StatCard
              title="Active projects"
              value={data.projects.active}
              icon={Activity}
              description="Currently in progress"
            />

            <StatCard
              title="Total tasks"
              value={data.tasks.total}
              icon={ListTodo}
              description="Across all projects"
            />

            <StatCard
              title="Completed tasks"
              value={data.tasks.completed}
              icon={CheckCircle2}
              description={`${data.tasks.completionRate}% completion rate`}
            />
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            <TaskProgress tasks={data.tasks} />

            <PriorityChart
              priorities={data.priorityDistribution}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard
              title="Overdue tasks"
              value={data.tasks.overdue}
              icon={AlertCircle}
              description="Tasks past their deadline"
            />

            <StatCard
              title="Open bugs"
              value={data.tasks.openBugs}
              icon={Bug}
              description="Unresolved issues"
            />
          </div>

          <div className="grid items-start gap-4 xl:grid-cols-2">
            <RecentProjects
              projects={data.recentProjects}
            />

            <RecentTasks
              tasks={data.recentTasks}
            />
          </div>
        </>
      )}
    </div>
  );
}