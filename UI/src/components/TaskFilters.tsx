import { useTasks } from "../state/TaskContext";

export const TaskFilters: React.FC = () => {
  const { filter, setFilter, tasks } = useTasks();

  const openCount = tasks.filter((t) => t.status === 0).length;
  const completedCount = tasks.filter((t) => t.status === 1).length;

  return (
    <div className="filters">
      <button
        type="button"
        className={`filter-button ${filter === "all" ? "active" : ""}`}
        onClick={() => setFilter("all")}
      >
        All <span className="pill-count">({tasks.length})</span>
      </button>
      <button
        type="button"
        className={`filter-button ${filter === "open" ? "active" : ""}`}
        onClick={() => setFilter("open")}
      >
        Open <span className="pill-count">({openCount})</span>
      </button>
      <button
        type="button"
        className={`filter-button ${filter === "completed" ? "active" : ""}`}
        onClick={() => setFilter("completed")}
      >
        Completed <span className="pill-count">({completedCount})</span>
      </button>
    </div>
  );
};
