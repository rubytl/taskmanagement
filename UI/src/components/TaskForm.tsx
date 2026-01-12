/// <reference types="@types/kendo-ui" />
import { FormEvent, useEffect, useState } from "react";
import type { Task, TaskStatus } from "../state/TaskContext";
import { useTasks } from "../state/TaskContext";

interface Props {
  editingTask?: Task | null;
  onDone?: () => void;
}

export const TaskForm: React.FC<Props> = ({ editingTask, onDone }) => {
  const { createTask, updateTask } = useTasks();
  const [title, setTitle] = useState("Title");
  const [description, setDescription] = useState("Description");
  const [priority, setPriority] = useState(1);
  const [status, setStatus] = useState<number>(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description ?? "");
      setPriority(editingTask.priority);
      setStatus(editingTask.status);
    } else {
      setTitle("Title");
      setDescription("Description");
      setPriority(1);
      setStatus(0);
    }
  }, [editingTask]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      if (!title.trim()) {
        setError("Title is required.");
        return;
      }
      if (editingTask) {
        await updateTask(editingTask.id, {
          id: editingTask.id,
          createdAt: editingTask.createdAt,
          title: title.trim(),
          description: description.trim() || "",
          priority,
          status,
        });
      } else {
        await createTask({
          title: title.trim(),
          description: description.trim() || "",
          priority,
          status,
        });
      }
      onDone?.();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="field">
        <label className="field-label" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Prepare sprint demo"
        />
      </div>
      <div className="field">
        <label className="field-label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          className="textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Optional details, links, or acceptance criteria"
        />
      </div>
      <div className="field">
        <label className="field-label" htmlFor="priority">
          Priority
        </label>
        <input
          type="number"
          id="priority"
          className="number-input"
          value={priority}
          onChange={(e) => setPriority(Number(e.target.value))}
          min={1}
          max={5}
        />
      </div>

      <div className="field">
        <label className="field-label" htmlFor="status">
          Status
        </label>
        <select
          id="status"
          className="select"
          value={status}
          onChange={(e) => setStatus(Number(e.target.value))}
        >
          <option value="0">Open</option>
          <option value="1">Completed</option>
        </select>
      </div>
      {error && <div className="error-text">{error}</div>}
      <div className="actions-row">
        {editingTask && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onDone?.()}
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="btn btn-primary btn-sm"
          disabled={submitting}
        >
          {editingTask ? "Save changes" : "Add task"}
        </button>
      </div>
    </form>
  );
};
