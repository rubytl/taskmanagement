const formatDateTime = (date: Date): string => {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${day}-${month}-${year} ${hours}:${minutes}`;
};

const getPriorityClass = (priority: number): string => {
  if (priority === 1) return "priority-1";
  if (priority === 2) return "priority-2";
  if (priority === 3) return "priority-3";
  if (priority === 4) return "priority-4";
  return "priority-5";
};

const getPriorityLabel = (priority: number): string => {
  if (priority === 1) return "Lowest";
  if (priority === 2) return "Low";
  if (priority === 3) return "Medium";
  if (priority === 4) return "High";
  return "Highest";
};

const getStatusClass = (status: number): string => {
  return status === 1 ? "badge-completed" : "badge-open";
};

const getStatusLabel = (status: number): string => {
  return status === 1 ? "Completed" : "Open";
};

const statusOptions = [
  { text: "Open", value: 0 },
  { text: "Completed", value: 1 },
];

const priorityOptions = [
  { text: "Lowest", value: 1 },
  { text: "Low", value: 2 },
  { text: "Medium", value: 3 },
  { text: "High", value: 4 },
  { text: "Highest", value: 5 },
];

export {
  formatDateTime,
  getPriorityClass,
  getPriorityLabel,
  getStatusLabel,
  getStatusClass,
  statusOptions,
  priorityOptions,
};
