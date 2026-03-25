import { useState, useEffect } from "react";
import Dashboard from "./pages/Dashboard";
import UserDetail from "./pages/UserDetail";

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch users. Please try again.");
        setLoading(false);
      });
  }, []);

  const navigateToDetail = (userId) => {
    setSelectedUserId(userId);
    setCurrentPage("detail");
  };

  const navigateToDashboard = () => {
    setCurrentPage("dashboard");
    setSelectedUserId(null);
  };

  if (loading) return <LoadingScreen />;
  if (error) return <ErrorScreen message={error} />;

  return (
    <div className="app">
      {currentPage === "dashboard" ? (
        <Dashboard users={users} onUserClick={navigateToDetail} />
      ) : (
        <UserDetail
          user={users.find((u) => u.id === selectedUserId)}
          onBack={navigateToDashboard}
        />
      )}
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="loading-screen">
      <div className="loader-ring">
        <div></div><div></div><div></div><div></div>
      </div>
      <p>Fetching directory...</p>
    </div>
  );
}

function ErrorScreen({ message }) {
  return (
    <div className="error-screen">
      <div className="error-icon">⚠</div>
      <h2>Something went wrong</h2>
      <p>{message}</p>
    </div>
  );
}
