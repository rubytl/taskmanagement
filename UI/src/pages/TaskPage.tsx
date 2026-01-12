import { useState } from "react";
import { TaskFilters } from "../components/TaskFilters";
import { TaskForm } from "../components/TaskForm";
import { TaskList } from "../components/TaskList";
import { TaskPriority } from "../components/TaskPriority";
import { TaskGrid } from "../components/TaskGrid";
import { TaskViewLayout } from "../components/TaskViewLayout";

export const TaskPage: React.FC = () => {
  const [gridView, setGridView] = useState<boolean>(true);

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">My Tasks</div>
          <div className="card-subtitle"></div>
        </div>
      </div>
      <div className="card-header">
        <TaskViewLayout
          gridView={gridView}
          onToggle={() => setGridView(!gridView)}
        />
        <TaskFilters />
        <TaskPriority />
      </div>
      <div className={gridView ? "task-grid-layout" : "task-layout"}>
        {gridView && <TaskForm />}
        {gridView ? <TaskGrid /> : <TaskList />}
        {!gridView && <TaskForm />}
      </div>
    </div>
  );
};
