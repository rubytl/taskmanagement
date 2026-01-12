interface TaskViewLayoutProps {
  gridView: boolean;
  onToggle: () => void;
}

export const TaskViewLayout: React.FC<TaskViewLayoutProps> = ({
  gridView,
  onToggle,
}) => {
  return (
    <div className="filters">
      <span style={{ fontSize: "0.8rem", color: "#9ca3af" }}>GridView</span>
      <label
        style={{
          position: "relative",
          display: "inline-block",
          width: "50px",
          height: "24px",
          cursor: "pointer",
        }}
      >
        <input
          type="checkbox"
          checked={gridView}
          onChange={onToggle}
          style={{
            opacity: 0,
            width: 0,
            height: 0,
          }}
        />
        <span
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: gridView ? "#2563eb" : "#374151",
            borderRadius: "24px",
            transition: "background-color 0.3s",
          }}
        >
          <span
            style={{
              position: "absolute",
              content: '""',
              height: "18px",
              width: "18px",
              left: gridView ? "26px" : "3px",
              bottom: "3px",
              backgroundColor: "white",
              borderRadius: "50%",
              transition: "left 0.3s",
              boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
            }}
          />
        </span>
      </label>
    </div>
  );
};
