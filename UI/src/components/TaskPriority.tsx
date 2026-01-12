export const TaskPriority: React.FC = () => {
  return (
    <div className="filters">
      <div className="priority-header-title">Priority Levels</div>
      <div className="priority-legend">
        <span className="priority-badge priority-1">1 - Lowest</span>
        <span className="priority-badge priority-2">2 - Low</span>
        <span className="priority-badge priority-3">3 - Medium</span>
        <span className="priority-badge priority-4">4 - High</span>
        <span className="priority-badge priority-5">5 - Highest</span>
      </div>
    </div>
  );
};
