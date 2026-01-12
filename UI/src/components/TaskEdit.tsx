import React from "react";
import { Task } from "../state/TaskContext";
import { TaskForm } from "./TaskForm";

interface TaskEditProps {
  editingTask: Task;
  onClose: () => void;
}

export const TaskEdit: React.FC<TaskEditProps> = ({ editingTask, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Edit task</div>
            </div>
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close"
            >
              ×
            </button>
          </div>
          <TaskForm editingTask={editingTask} onDone={onClose} />
        </div>
      </div>
    </div>
  );
};
