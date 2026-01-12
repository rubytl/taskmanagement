import React, { useState } from "react";
import { Grid, GridColumn, GridCellProps } from "@progress/kendo-react-grid";
import {
  State,
  process,
  CompositeFilterDescriptor,
  SortDescriptor,
  GroupDescriptor,
} from "@progress/kendo-data-query";
import { useTasks, Task } from "../state/TaskContext";
import "@progress/kendo-theme-default/dist/all.css";
import {
  formatDateTime,
  getPriorityClass,
  getPriorityLabel,
  getStatusClass,
  getStatusLabel,
  statusOptions,
  priorityOptions,
} from "../utils/helper";

import { DropDownListFilter } from "./DropDownListFilter";
import { TaskEdit } from "./TaskEdit";

const StatusFilterCell = (props: any) => (
  <DropDownListFilter {...props} data={statusOptions} />
);

const PriorityFilterCell = (props: any) => (
  <DropDownListFilter {...props} data={priorityOptions} />
);

export const TaskGrid: React.FC = () => {
  const { filteredTasks, loading, error } = useTasks();
  const [editing, setEditing] = useState<Task | null>(null);

  const [gridState, setGridState] = useState<State>({
    sort: [{ field: "createdAt", dir: "desc" }] as SortDescriptor[],
    filter: {
      logic: "and",
      filters: [],
    } as CompositeFilterDescriptor,
    group: [] as GroupDescriptor[],
    take: 20,
    skip: 0,
  });

  if (loading) {
    return <div style={{ padding: "1rem" }}>Loading tasks…</div>;
  }

  if (error) {
    return <div style={{ padding: "1rem", color: "red" }}>{error}</div>;
  }

  const dataStateResult = process(filteredTasks, gridState);

  const handleDataStateChange = (event: { dataState: State }) => {
    setGridState(event.dataState);
  };

  const handleRowClick = (event: any) => {
    if (event.dataItem) {
      setEditing(event.dataItem);
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <Grid
        style={{ height: "600px" }}
        data={dataStateResult.data}
        total={dataStateResult.total}
        sortable={true}
        filterable={true}
        groupable={true}
        pageable={true}
        resizable={true}
        reorderable={true}
        onDataStateChange={handleDataStateChange}
        onRowClick={handleRowClick}
        skip={gridState.skip}
        take={gridState.take}
        sort={gridState.sort}
        filter={gridState.filter}
        group={gridState.group}
      >
        <GridColumn
          field="title"
          title="Title"
          width="200px"
          filterable={true}
          sortable={true}
          groupable={true}
        />
        <GridColumn
          field="priority"
          title="Priority"
          width="150px"
          filterable={true}
          sortable={true}
          groupable={true}
          cells={{
            data: (props: GridCellProps) => (
              <td>
                <span className={getPriorityClass(props.dataItem.priority)}>
                  {getPriorityLabel(props.dataItem.priority)}
                </span>
              </td>
            ),
            filterCell: PriorityFilterCell,
          }}
        />
        <GridColumn
          field="description"
          title="Description"
          width="200px"
          filterable={true}
          sortable={true}
          groupable={true}
        />
        <GridColumn
          field="status"
          title="Status"
          width="120px"
          filterable={true}
          sortable={true}
          groupable={true}
          cells={{
            data: (props: GridCellProps) => (
              <td>
                <span className={getStatusClass(props.dataItem.status)}>
                  {getStatusLabel(props.dataItem.status)}
                </span>
              </td>
            ),
            filterCell: StatusFilterCell,
          }}
        />
        <GridColumn
          field="createdAt"
          title="Created Date"
          width="200px"
          filterable={true}
          sortable={true}
          groupable={true}
          cells={{
            data: (props: GridCellProps) => (
              <td>{formatDateTime(new Date(props.dataItem.createdAt))}</td>
            ),
          }}
        />
      </Grid>
      {editing && (
        <TaskEdit editingTask={editing} onClose={() => setEditing(null)} />
      )}
    </div>
  );
};
