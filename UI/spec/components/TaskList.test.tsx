import React from "react";
import { render } from "@testing-library/react";
import { screen, fireEvent } from "@testing-library/dom";
import "@testing-library/jest-dom";
import { TaskList } from "../../src/components/TaskList";
import { Task } from "../../src/state/TaskContext";

jest.mock("../../src/state/TaskContext", () => ({
  useTasks: jest.fn(),
}));

jest.mock("../../src/components/TaskEdit", () => ({
  TaskEdit: ({
    editingTask,
    onClose,
  }: {
    editingTask: Task;
    onClose: () => void;
  }) => (
    <div data-testid="task-edit-modal">
      <div>Edit Task: {editingTask.title}</div>
      <button onClick={onClose}>Close</button>
    </div>
  ),
}));

jest.mock("../../src/utils/helper", () => ({
  formatDateTime: jest.fn((date: Date) => "01-01-2024 12:00"),
  getPriorityClass: jest.fn((priority: number) => `priority-${priority}`),
  getPriorityLabel: jest.fn((priority: number) => {
    const labels: { [key: number]: string } = {
      1: "Lowest",
      2: "Low",
      3: "Medium",
      4: "High",
      5: "Highest",
    };
    return labels[priority] || "Unknown";
  }),
  getStatusClass: jest.fn((status: number) =>
    status === 1 ? "badge-completed" : "badge-open"
  ),
}));

import { useTasks } from "../../src/state/TaskContext";

const mockUseTasks = useTasks as jest.MockedFunction<typeof useTasks>;

describe("TaskList", () => {
  const mockDeleteTask = jest.fn();
  const mockTasks: Task[] = [
    {
      id: 1,
      title: "Test Task 1",
      description: "Test Description 1",
      priority: 3,
      status: 0,
      createdAt: new Date("2026-01-01"),
      modifiedAt: new Date("2026-01-01"),
    },
    {
      id: 2,
      title: "Test Task 2",
      description: "Test Description 2",
      priority: 5,
      status: 1,
      createdAt: new Date("2026-01-02"),
      modifiedAt: new Date("2026-01-02"),
    },
    {
      id: 3,
      title: "Test Task 3",
      priority: 1,
      status: 0,
      createdAt: new Date("2026-01-03"),
      modifiedAt: new Date("2026-01-03"),
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    window.confirm = jest.fn(() => true);
  });

  describe("Loading State", () => {
    it("should display loading message when loading is true", () => {
      mockUseTasks.mockReturnValue({
        filteredTasks: [],
        loading: true,
        error: null,
        deleteTask: mockDeleteTask,
      } as any);

      render(<TaskList />);
      expect(screen.getByText("Loading tasks…")).toBeInTheDocument();
    });

    it("should not render task list when loading", () => {
      mockUseTasks.mockReturnValue({
        filteredTasks: mockTasks,
        loading: true,
        error: null,
        deleteTask: mockDeleteTask,
      } as any);

      render(<TaskList />);
      expect(screen.queryByText("Test Task 1")).not.toBeInTheDocument();
    });
  });

  describe("Error State", () => {
    it("should display error message when error exists", () => {
      mockUseTasks.mockReturnValue({
        filteredTasks: [],
        loading: false,
        error: "Failed to load tasks",
        deleteTask: mockDeleteTask,
      } as any);

      render(<TaskList />);
      expect(screen.getByText("Failed to load tasks")).toBeInTheDocument();
      expect(screen.getByText("Failed to load tasks")).toHaveClass(
        "error-text"
      );
    });

    it("should not show empty state when error exists", () => {
      mockUseTasks.mockReturnValue({
        filteredTasks: [],
        loading: false,
        error: "Failed to load tasks",
        deleteTask: mockDeleteTask,
      } as any);

      render(<TaskList />);
      expect(
        screen.queryByText("No tasks yet. Add your first task on the right.")
      ).not.toBeInTheDocument();
    });
  });

  describe("Empty State", () => {
    it("should display empty state when no tasks and no error", () => {
      mockUseTasks.mockReturnValue({
        filteredTasks: [],
        loading: false,
        error: null,
        deleteTask: mockDeleteTask,
      } as any);

      render(<TaskList />);
      expect(
        screen.getByText("No tasks yet. Add your first task on the right.")
      ).toBeInTheDocument();
      expect(
        screen.getByText("No tasks yet. Add your first task on the right.")
      ).toHaveClass("empty-state");
    });
  });

  describe("Task List Rendering", () => {
    beforeEach(() => {
      mockUseTasks.mockReturnValue({
        filteredTasks: mockTasks,
        loading: false,
        error: null,
        deleteTask: mockDeleteTask,
      } as any);
    });

    it("should render all tasks", () => {
      render(<TaskList />);
      expect(screen.getByText("Test Task 1")).toBeInTheDocument();
      expect(screen.getByText("Test Task 2")).toBeInTheDocument();
      expect(screen.getByText("Test Task 3")).toBeInTheDocument();
    });

    it("should render task titles", () => {
      render(<TaskList />);
      const task1 = screen.getByText("Test Task 1");
      expect(task1).toBeInTheDocument();
      expect(task1).toHaveClass("task-title");
    });

    it("should render task descriptions when available", () => {
      render(<TaskList />);
      expect(screen.getByText("Test Description 1")).toBeInTheDocument();
      expect(screen.getByText("Test Description 2")).toBeInTheDocument();
    });

    it("should not render description when not available", () => {
      render(<TaskList />);
      // Task 3 has no description, so it shouldn't be rendered
      const descriptions = screen.getAllByText(/Test Description/);
      expect(descriptions).toHaveLength(2);
    });

    it("should render priority badges", () => {
      render(<TaskList />);
      expect(screen.getByText("Medium")).toBeInTheDocument();
      expect(screen.getByText("Highest")).toBeInTheDocument();
      expect(screen.getByText("Lowest")).toBeInTheDocument();
    });

    it("should render created date", () => {
      render(<TaskList />);
      const createdDates = screen.getAllByText(/Created/);
      expect(createdDates.length).toBeGreaterThan(0);
    });

    it("should render Edit and Delete buttons for each task", () => {
      render(<TaskList />);
      const editButtons = screen.getAllByText("Edit");
      const deleteButtons = screen.getAllByText("Delete");

      expect(editButtons).toHaveLength(3);
      expect(deleteButtons).toHaveLength(3);
    });
  });

  describe("Edit Functionality", () => {
    beforeEach(() => {
      mockUseTasks.mockReturnValue({
        filteredTasks: mockTasks,
        loading: false,
        error: null,
        deleteTask: mockDeleteTask,
      } as any);
    });

    it("should open TaskEdit modal when Edit button is clicked", () => {
      render(<TaskList />);
      const editButtons = screen.getAllByText("Edit");
      fireEvent.click(editButtons[0]);

      expect(screen.getByTestId("task-edit-modal")).toBeInTheDocument();
      expect(screen.getByText("Edit Task: Test Task 1")).toBeInTheDocument();
    });

    it("should close TaskEdit modal when Close is clicked", () => {
      render(<TaskList />);
      const editButtons = screen.getAllByText("Edit");
      fireEvent.click(editButtons[0]);

      expect(screen.getByTestId("task-edit-modal")).toBeInTheDocument();

      const closeButton = screen.getByText("Close");
      fireEvent.click(closeButton);

      expect(screen.queryByTestId("task-edit-modal")).not.toBeInTheDocument();
    });

    it("should open correct task in edit modal", () => {
      render(<TaskList />);
      const editButtons = screen.getAllByText("Edit");
      fireEvent.click(editButtons[1]); // Click edit on second task

      expect(screen.getByText("Edit Task: Test Task 2")).toBeInTheDocument();
    });
  });

  describe("Delete Functionality", () => {
    beforeEach(() => {
      mockUseTasks.mockReturnValue({
        filteredTasks: mockTasks,
        loading: false,
        error: null,
        deleteTask: mockDeleteTask,
      } as any);
    });

    it("should call deleteTask when Delete button is clicked and confirmed", () => {
      window.confirm = jest.fn(() => true);
      render(<TaskList />);

      const deleteButtons = screen.getAllByText("Delete");
      fireEvent.click(deleteButtons[0]);

      expect(window.confirm).toHaveBeenCalledWith(
        "Are you sure you want to delete this task?"
      );
      expect(mockDeleteTask).toHaveBeenCalledWith(1);
    });

    it("should not call deleteTask when Delete is cancelled", () => {
      window.confirm = jest.fn(() => false);
      render(<TaskList />);

      const deleteButtons = screen.getAllByText("Delete");
      fireEvent.click(deleteButtons[0]);

      expect(window.confirm).toHaveBeenCalled();
      expect(mockDeleteTask).not.toHaveBeenCalled();
    });

    it("should call deleteTask with correct task id", () => {
      window.confirm = jest.fn(() => true);
      render(<TaskList />);

      const deleteButtons = screen.getAllByText("Delete");
      fireEvent.click(deleteButtons[1]); // Delete second task

      expect(mockDeleteTask).toHaveBeenCalledWith(2);
    });
  });

  describe("Task Item Structure", () => {
    beforeEach(() => {
      mockUseTasks.mockReturnValue({
        filteredTasks: [mockTasks[0]],
        loading: false,
        error: null,
        deleteTask: mockDeleteTask,
      } as any);
    });

    it("should render task with all required elements", () => {
      render(<TaskList />);
      expect(screen.getByText("Test Task 1")).toBeInTheDocument();
      expect(screen.getByText("Test Description 1")).toBeInTheDocument();
      expect(screen.getByText("Medium")).toBeInTheDocument();
      expect(screen.getByText("Open")).toBeInTheDocument();
      expect(screen.getByText("Edit")).toBeInTheDocument();
      expect(screen.getByText("Delete")).toBeInTheDocument();
    });
  });
});
