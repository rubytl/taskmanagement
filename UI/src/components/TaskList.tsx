import { useState } from "react";
import { useTasks, Task } from "../state/TaskContext";
import { TaskEdit } from "./TaskEdit";
import {
  formatDateTime,
  getPriorityClass,
  getPriorityLabel,
  getStatusClass,
} from "../utils/helper";

export const TaskList: React.FC = () => {
  const { filteredTasks, loading, error, deleteTask } = useTasks();
  const [editing, setEditing] = useState<Task | null>(null);

  if (loading) {
    return <div className="muted">Loading tasks…</div>;
  }

  return (
    <div className="task-list">
      {error && <div className="error-text">{error}</div>}
      {filteredTasks.length === 0 && !error && (
        <div className="empty-state">
          No tasks yet. Add your first task on the right.
        </div>
      )}
      {filteredTasks.map((task) => {
        return (
          <article key={task.id} className="task-item">
            <div className="task-main">
              <div>
                <div className="task-title-row">
                  <div className="task-title">{task.title}</div>
                  <span
                    className={`priority-badge ${getPriorityClass(task.priority)}`}
                  >
                    {getPriorityLabel(task.priority)}
                  </span>
                  <span className={`badge ${getStatusClass(task.status)}`}>
                    {task.status === 1 ? "Completed" : "Open"}
                  </span>
                </div>
                {task.description && (
                  <div className="muted" style={{ marginTop: "0.2rem" }}>
                    {task.description}
                  </div>
                )}
              </div>
            </div>
            <div className="task-actions">
              {task.createdAt && (
                <span className="muted">
                  Created {formatDateTime(new Date(task.createdAt))}
                </span>
              )}
              <div className="task-actions-buttons">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setEditing(task)}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-danger-ghost btn-sm"
                  onClick={() => {
                    if (
                      window.confirm(
                        "Are you sure you want to delete this task?"
                      )
                    ) {
                      void deleteTask(task.id);
                    }
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </article>
        );
      })}
      {editing && (
        <TaskEdit editingTask={editing} onClose={() => setEditing(null)} />
      )}
    </div>
  );
};
