import { useState, useEffect } from "react";
import "../pages/Today.css";

const Completed = () => {
  const [allTasks, setAllTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFilter, setDateFilter] = useState("all"); // all, today, week, month
  const [sortBy, setSortBy] = useState("recent"); // recent, oldest, priority

  const loadCompletedTasks = () => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      setAllTasks(JSON.parse(saved));
    }
  };

  useEffect(() => {
    // Load tasks on component mount
    loadCompletedTasks();

    // Listen for storage changes (when user switches tabs/windows)
    const handleStorageChange = () => {
      loadCompletedTasks();
    };

    // Listen for custom task update event
    const handleTasksUpdate = () => {
      loadCompletedTasks();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("tasksUpdated", handleTasksUpdate);
    
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("tasksUpdated", handleTasksUpdate);
    };
  }, []);

  const deleteTask = (id) => {
    const updatedTasks = allTasks.filter((task) => task.id !== id);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setAllTasks(updatedTasks);
    window.dispatchEvent(new Event("tasksUpdated"));
  };

  const restoreTask = (id) => {
    const updatedTasks = allTasks.map((task) =>
      task.id === id ? { ...task, completed: false } : task
    );
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setAllTasks(updatedTasks);
    window.dispatchEvent(new Event("tasksUpdated"));
  };

  const clearAllCompleted = () => {
    if (window.confirm("Are you sure you want to delete all completed tasks?")) {
      const updatedTasks = allTasks.filter((task) => !task.completed);
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      setAllTasks(updatedTasks);
      window.dispatchEvent(new Event("tasksUpdated"));
    }
  };

  // Filter by date
  const filterByDate = (tasks) => {
    const now = new Date();
    const today = now.toISOString().split("T")[0];
    
    if (dateFilter === "today") {
      return tasks.filter((task) => task.date === today);
    } else if (dateFilter === "week") {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0];
      return tasks.filter((task) => task.date >= weekAgo);
    } else if (dateFilter === "month") {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0];
      return tasks.filter((task) => task.date >= monthAgo);
    }
    return tasks;
  };

  // Get filtered and sorted tasks
  const getProcessedTasks = () => {
    // Get only completed tasks
    let processed = allTasks.filter((task) => task.completed);

    // Search filter
    if (searchTerm) {
      processed = processed.filter((task) =>
        (task.text || task.title || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    }

    // Date filter
    processed = filterByDate(processed);

    // Sort
    if (sortBy === "recent") {
      processed.sort((a, b) => b.id - a.id);
    } else if (sortBy === "oldest") {
      processed.sort((a, b) => a.id - b.id);
    } else if (sortBy === "priority") {
      const priorityOrder = { High: 1, Medium: 2, Low: 3 };
      processed.sort(
        (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
      );
    }

    return processed;
  };

  const processedTasks = getProcessedTasks();
  const completedTasks = allTasks.filter((task) => task.completed);
  const totalCompleted = completedTasks.length;

  // Stats
  const highPriorityCount = completedTasks.filter(
    (t) => t.priority === "High"
  ).length;
  const mediumPriorityCount = completedTasks.filter(
    (t) => t.priority === "Medium"
  ).length;
  const lowPriorityCount = completedTasks.filter(
    (t) => t.priority === "Low"
  ).length;

  return (
    <div className="today-container">
      {/* Header */}
      <div className="today-header-section" style={{ marginBottom: "20px" }}>
        <h1 className="greeting">✅ Completed Tasks</h1>
        <p style={{ color: "#666", fontSize: "1rem" }}>
          {totalCompleted} task{totalCompleted !== 1 ? "s" : ""} completed
        </p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid" style={{ marginBottom: "25px" }}>
        <div className="stat-card total">
          <div className="stat-icon">📊</div>
          <div className="stat-info">
            <h3>{totalCompleted}</h3>
            <p>Total Done</p>
          </div>
        </div>
        <div className="stat-card" style={{ background: "#FFE5E5" }}>
          <div className="stat-icon">🔴</div>
          <div className="stat-info">
            <h3>{highPriorityCount}</h3>
            <p>High Priority</p>
          </div>
        </div>
        <div className="stat-card" style={{ background: "#FFF4E5" }}>
          <div className="stat-icon">🟡</div>
          <div className="stat-info">
            <h3>{mediumPriorityCount}</h3>
            <p>Medium Priority</p>
          </div>
        </div>
        <div className="stat-card" style={{ background: "#E8F5E9" }}>
          <div className="stat-icon">🟢</div>
          <div className="stat-info">
            <h3>{lowPriorityCount}</h3>
            <p>Low Priority</p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginBottom: "25px",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        {/* Search */}
        <input
          type="text"
          placeholder="🔍 Search completed tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            flex: "1",
            minWidth: "200px",
            fontSize: "14px",
          }}
        />

        {/* Date Filter */}
        <select
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          <option value="all">All Time</option>
          <option value="today">Today</option>
          <option value="week">Last 7 Days</option>
          <option value="month">Last 30 Days</option>
        </select>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          <option value="recent">Most Recent</option>
          <option value="oldest">Oldest First</option>
          <option value="priority">By Priority</option>
        </select>

        {/* Clear All Button */}
        {totalCompleted > 0 && (
          <button
            onClick={clearAllCompleted}
            style={{
              padding: "10px 20px",
              background: "#ff4757",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "600",
            }}
          >
            🗑️ Clear All
          </button>
        )}
      </div>

      {/* Tasks List */}
      {processedTasks.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "60px 20px",
            background: "#f8f9fa",
            borderRadius: "12px",
          }}
        >
          <div style={{ fontSize: "4rem", marginBottom: "15px" }}>🎯</div>
          <h3 style={{ color: "#666", marginBottom: "10px" }}>
            {totalCompleted === 0
              ? "No completed tasks yet"
              : "No tasks match your filters"}
          </h3>
          <p style={{ color: "#999" }}>
            {totalCompleted === 0
              ? "Complete some tasks to see them here!"
              : "Try adjusting your search or filters"}
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {processedTasks.map((task) => (
            <div
              key={task.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                padding: "18px",
                background: "#fff",
                borderRadius: "10px",
                border: "1px solid #e0e0e0",
                boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ fontSize: "1.5rem" }}>✅</div>

              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: "500",
                    marginBottom: "5px",
                    textDecoration: "line-through",
                    color: "#999",
                  }}
                >
                  {task.text || task.title}
                </div>
                <div style={{ fontSize: "0.85rem", color: "#999" }}>
                  🗓️ {task.date} {task.time && `• 🕒 ${task.time}`}
                </div>
              </div>

              <span
                style={{
                  padding: "5px 12px",
                  borderRadius: "6px",
                  fontSize: "0.8rem",
                  fontWeight: "600",
                  opacity: 0.7,
                  background:
                    task.priority === "High"
                      ? "#FFE5E5"
                      : task.priority === "Medium"
                      ? "#FFF4E5"
                      : "#E8F5E9",
                  color:
                    task.priority === "High"
                      ? "#D32F2F"
                      : task.priority === "Medium"
                      ? "#F57C00"
                      : "#388E3C",
                }}
              >
                {task.priority}
              </span>

              <button
                onClick={() => restoreTask(task.id)}
                style={{
                  background: "#4CAF50",
                  color: "white",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontSize: "0.85rem",
                  fontWeight: "600",
                }}
                title="Restore task"
              >
                ↩️ Restore
              </button>

              <button
                onClick={() => deleteTask(task.id)}
                style={{
                  background: "transparent",
                  border: "none",
                  fontSize: "1.2rem",
                  cursor: "pointer",
                  padding: "5px",
                }}
                title="Delete permanently"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Achievement message */}
      {totalCompleted > 0 && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            borderRadius: "12px",
            color: "white",
            textAlign: "center",
          }}
        >
          <h3 style={{ margin: "0 0 10px 0" }}>🎉 Great Job!</h3>
          <p style={{ margin: 0, opacity: 0.9 }}>
            You've completed {totalCompleted} task{totalCompleted !== 1 ? "s" : ""}. Keep up
            the amazing work!
          </p>
        </div>
      )}
    </div>
  );
};

export default Completed;
