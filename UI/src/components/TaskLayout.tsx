import { useState } from "react";
import { TaskList } from "./TaskList";
import { KendoTaskList } from "./KendoTaskList";

export const TaskLayout: React.FC = () => {
  const [gridView, setGridView] = useState<boolean>(true);

  return (
    <>
      {gridView ? <KendoTaskList /> : <TaskList />}
      <div
        style={{
          marginTop: "1rem",
          display: "flex",
          justifyContent: "flex-start",
        }}
      >
        <button
          type="button"
          className={`filter-button ${gridView ? "active" : ""}`}
          onClick={() => setGridView(!gridView)}
        >
          GridView
        </button>
      </div>
    </>
  );
};
