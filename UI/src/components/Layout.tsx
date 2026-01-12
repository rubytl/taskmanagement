import { ReactNode } from "react";
import { useAuth } from "../state/AuthContext";

interface Props {
  children: ReactNode;
}

export const Layout: React.FC<Props> = ({ children }) => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header-title">Task Management System</div>
        <div className="app-header-actions">
          <>
            <span className="status-dot status-dot-online" />
            <span>{isAuthenticated ? "Signed in" : "Guest"}</span>
          </>
          {isAuthenticated && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={logout}
            >
              Sign out
            </button>
          )}
        </div>
      </header>
      <main className="app-main">
        <div className="app-container">{children}</div>
      </main>
    </div>
  );
};
