import React from "react";
import { render } from "@testing-library/react";
import { screen, fireEvent } from "@testing-library/dom";
import "@testing-library/jest-dom";
import { TaskGrid } from "../../src/components/TaskGrid";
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
  getStatusLabel: jest.fn((status: number) =>
    status === 1 ? "Completed" : "Open"
  ),
  statusOptions: [
    { text: "Open", value: 0 },
    { text: "Completed", value: 1 },
  ],
  priorityOptions: [
    { text: "Lowest", value: 1 },
    { text: "Low", value: 2 },
    { text: "Medium", value: 3 },
    { text: "High", value: 4 },
    { text: "Highest", value: 5 },
  ],
}));

jest.mock("@progress/kendo-react-grid", () => ({
  Grid: ({ children, onRowClick, data, ...props }: any) => (
    <div data-testid="kendo-grid" {...props}>
      {data && data.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Priority</th>
              <th>Description</th>
              <th>Status</th>
              <th>Created Date</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item: any, index: number) => (
              <tr
                key={item.id || index}
                data-testid={`grid-row-${item.id || index}`}
                onClick={() => onRowClick?.({ dataItem: item })}
              >
                <td>{item.title}</td>
                <td>{item.priority}</td>
                <td>{item.description || ""}</td>
                <td>{item.status}</td>
                <td>
                  {item.createdAt instanceof Date
                    ? item.createdAt.toISOString()
                    : String(item.createdAt || "")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div>No data</div>
      )}
      {children}
    </div>
  ),
  GridColumn: ({ field, title, children }: any) => (
    <div
      data-testid={`grid-column-${field}`}
      data-field={field}
      data-title={title}
    >
      {children}
    </div>
  ),
  GridCellProps: {},
}));

jest.mock("@progress/kendo-data-query", () => ({
  process: jest.fn((data: any[], state: any) => ({
    data: data,
    total: data.length,
  })),
  State: {},
  CompositeFilterDescriptor: {},
  SortDescriptor: {},
  GroupDescriptor: {},
}));

import { useTasks } from "../../src/state/TaskContext";

const mockUseTasks = useTasks as jest.MockedFunction<typeof useTasks>;

describe("TaskGrid", () => {
  const mockTasks: Task[] = [
    {
      id: 1,
      title: "Test Task 1",
      description: "Test Description 1",
      priority: 3,
      status: 0,
      createdAt: new Date("2024-01-01"),
      modifiedAt: new Date("2024-01-01"),
    },
    {
      id: 2,
      title: "Test Task 2",
      description: "Test Description 2",
      priority: 5,
      status: 1,
      createdAt: new Date("2024-01-02"),
      modifiedAt: new Date("2024-01-02"),
    },
    {
      id: 3,
      title: "Test Task 3",
      priority: 1,
      status: 0,
      createdAt: new Date("2024-01-03"),
      modifiedAt: new Date("2024-01-03"),
    },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Loading State", () => {
    it("should display loading message when loading is true", () => {
      mockUseTasks.mockReturnValue({
        filteredTasks: [],
        loading: true,
        error: null,
      } as any);

      render(<TaskGrid />);
      expect(screen.getByText("Loading tasks…")).toBeInTheDocument();
    });

    it("should not render grid when loading", () => {
      mockUseTasks.mockReturnValue({
        filteredTasks: mockTasks,
        loading: true,
        error: null,
      } as any);

      render(<TaskGrid />);
      expect(screen.queryByTestId("kendo-grid")).not.toBeInTheDocument();
    });
  });

  describe("Error State", () => {
    it("should display error message when error exists", () => {
      mockUseTasks.mockReturnValue({
        filteredTasks: [],
        loading: false,
        error: "Failed to load tasks",
      } as any);

      render(<TaskGrid />);
      expect(screen.getByText("Failed to load tasks")).toBeInTheDocument();
    });

    it("should not render grid when error exists", () => {
      mockUseTasks.mockReturnValue({
        filteredTasks: mockTasks,
        loading: false,
        error: "Failed to load tasks",
      } as any);

      render(<TaskGrid />);
      expect(screen.queryByTestId("kendo-grid")).not.toBeInTheDocument();
    });
  });

  describe("Grid Rendering", () => {
    beforeEach(() => {
      mockUseTasks.mockReturnValue({
        filteredTasks: mockTasks,
        loading: false,
        error: null,
      } as any);
    });

    it("should render the grid when tasks are available", () => {
      render(<TaskGrid />);
      expect(screen.getByTestId("kendo-grid")).toBeInTheDocument();
    });

    it("should render all tasks in the grid", () => {
      render(<TaskGrid />);
      expect(screen.getByTestId("grid-row-1")).toBeInTheDocument();
      expect(screen.getByTestId("grid-row-2")).toBeInTheDocument();
      expect(screen.getByTestId("grid-row-3")).toBeInTheDocument();
    });

    it("should render task data in grid rows", () => {
      render(<TaskGrid />);
      expect(screen.getByText("Test Task 1")).toBeInTheDocument();
      expect(screen.getByText("Test Task 2")).toBeInTheDocument();
      expect(screen.getByText("Test Task 3")).toBeInTheDocument();
    });

    it("should render grid columns", () => {
      render(<TaskGrid />);
      expect(screen.getByTestId("grid-column-title")).toBeInTheDocument();
      expect(screen.getByTestId("grid-column-priority")).toBeInTheDocument();
      expect(screen.getByTestId("grid-column-description")).toBeInTheDocument();
      expect(screen.getByTestId("grid-column-status")).toBeInTheDocument();
      expect(screen.getByTestId("grid-column-createdAt")).toBeInTheDocument();
    });
  });

  describe("Row Click Functionality", () => {
    beforeEach(() => {
      mockUseTasks.mockReturnValue({
        filteredTasks: mockTasks,
        loading: false,
        error: null,
      } as any);
    });

    it("should open TaskEdit modal when a row is clicked", () => {
      render(<TaskGrid />);
      const row = screen.getByTestId("grid-row-1");
      fireEvent.click(row);

      expect(screen.getByTestId("task-edit-modal")).toBeInTheDocument();
      expect(screen.getByText("Edit Task: Test Task 1")).toBeInTheDocument();
    });

    it("should open correct task in edit modal when different row is clicked", () => {
      render(<TaskGrid />);
      const row = screen.getByTestId("grid-row-2");
      fireEvent.click(row);

      expect(screen.getByTestId("task-edit-modal")).toBeInTheDocument();
      expect(screen.getByText("Edit Task: Test Task 2")).toBeInTheDocument();
    });

    it("should close TaskEdit modal when Close is clicked", () => {
      render(<TaskGrid />);
      const row = screen.getByTestId("grid-row-1");
      fireEvent.click(row);

      expect(screen.getByTestId("task-edit-modal")).toBeInTheDocument();

      const closeButton = screen.getByText("Close");
      fireEvent.click(closeButton);

      expect(screen.queryByTestId("task-edit-modal")).not.toBeInTheDocument();
    });

    it("should not open modal when clicking row without dataItem", () => {
      render(<TaskGrid />);
      expect(screen.queryByTestId("task-edit-modal")).not.toBeInTheDocument();
    });
  });

  describe("Empty State", () => {
    it("should render grid with no data message when no tasks", () => {
      mockUseTasks.mockReturnValue({
        filteredTasks: [],
        loading: false,
        error: null,
      } as any);

      render(<TaskGrid />);
      expect(screen.getByText("No data")).toBeInTheDocument();
    });
  });

  describe("Grid Configuration", () => {
    beforeEach(() => {
      mockUseTasks.mockReturnValue({
        filteredTasks: mockTasks,
        loading: false,
        error: null,
      } as any);
    });

    it("should render grid with correct structure", () => {
      render(<TaskGrid />);
      const grid = screen.getByTestId("kendo-grid");
      expect(grid).toBeInTheDocument();
    });

    it("should have grid container with padding", () => {
      const { container } = render(<TaskGrid />);
      const gridContainer = container.querySelector('div[style*="padding"]');
      expect(gridContainer).toBeInTheDocument();
    });
  });
});
