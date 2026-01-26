import { useState, useEffect, useMemo } from "react";
import "../styles/Dashboard.css";

const Upcoming = () => {
  const [allTasks, setAllTasks] = useState([]);
  const [filter, setFilter] = useState("all"); // all, high, medium, low
  const [sortBy, setSortBy] = useState("date"); // date, priority
  const [searchTerm, setSearchTerm] = useState("");

  // Load and sync tasks
  const loadTasks = () => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      setAllTasks(JSON.parse(saved));
    }
  };

  useEffect(() => {
    // Load tasks on component mount
    loadTasks();

    // Listen for storage changes (when user switches tabs/windows)
    const handleStorageChange = () => {
      loadTasks();
    };

    // Listen for custom task update event
    const handleTasksUpdate = () => {
      loadTasks();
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

  const toggleTask = (id) => {
    const updatedTasks = allTasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setAllTasks(updatedTasks);
    window.dispatchEvent(new Event("tasksUpdated"));
  };

  // Get days until task
  const getDaysUntil = (date) => {
    const today = new Date();
    const taskDate = new Date(date);
    const diff = Math.ceil((taskDate - today) / (1000 * 60 * 60 * 24));
    return diff;
  };

  // Get upcoming tasks only
  const upcomingTasks = useMemo(() => {
    const today = new Date().toISOString().split("T")[0];
    return allTasks.filter((task) => task.date > today && !task.completed);
  }, [allTasks]);

  // Filter and sort tasks
  const getFilteredTasks = () => {
    let filtered = [...upcomingTasks];

    // Filter by priority
    if (filter !== "all") {
      filtered = filtered.filter(
        (task) => task.priority.toLowerCase() === filter
      );
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter((task) =>
        (task.text || task.title || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    }

    // Sort
    if (sortBy === "date") {
      filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === "priority") {
      const priorityOrder = { High: 1, Medium: 2, Low: 3 };
      filtered.sort(
        (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
      );
    }

    return filtered;
  };

  // Group tasks by date
  const groupTasksByDate = () => {
    const filtered = getFilteredTasks();
    const grouped = {};

    filtered.forEach((task) => {
      if (!grouped[task.date]) {
        grouped[task.date] = [];
      }
      grouped[task.date].push(task);
    });

    return grouped;
  };

  const groupedTasks = groupTasksByDate();
  const totalUpcoming = upcomingTasks.length;

  return (
    <div className="upcoming-container" style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ marginBottom: "30px" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "10px" }}>📅 Upcoming Tasks</h1>
        <p style={{ color: "#666", fontSize: "1rem" }}>
          {totalUpcoming} task{totalUpcoming !== 1 ? "s" : ""} coming up
        </p>
      </div>

      {/* Controls */}
      <div style={{ 
        display: "flex", 
        gap: "15px", 
        marginBottom: "25px", 
        flexWrap: "wrap",
        alignItems: "center" 
      }}>
        {/* Search */}
        <input
          type="text"
          placeholder="🔍 Search tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            flex: "1",
            minWidth: "200px",
            fontSize: "14px"
          }}
        />

        {/* Filter by priority */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            fontSize: "14px",
            cursor: "pointer"
          }}
        >
          <option value="all">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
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
            cursor: "pointer"
          }}
        >
          <option value="date">Sort by Date</option>
          <option value="priority">Sort by Priority</option>
        </select>
      </div>

      {/* Task Groups */}
      {Object.keys(groupedTasks).length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "60px 20px",
          background: "#f8f9fa",
          borderRadius: "12px"
        }}>
          <div style={{ fontSize: "4rem", marginBottom: "15px" }}>📭</div>
          <h3 style={{ color: "#666", marginBottom: "10px" }}>No upcoming tasks</h3>
          <p style={{ color: "#999" }}>
            {searchTerm ? "Try a different search term" : "All caught up!"}
          </p>
        </div>
      ) : (
        Object.keys(groupedTasks)
          .sort()
          .map((date) => {
            const daysUntil = getDaysUntil(date);
            const dateObj = new Date(date);
            const formattedDate = dateObj.toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            });

            return (
              <div key={date} style={{ marginBottom: "30px" }}>
                {/* Date Header */}
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "15px",
                  paddingBottom: "10px",
                  borderBottom: "2px solid #e0e0e0"
                }}>
                  <h3 style={{ margin: 0, fontSize: "1.2rem" }}>{formattedDate}</h3>
                  <span style={{
                    background: daysUntil <= 3 ? "#FFE5E5" : "#E3F2FD",
                    color: daysUntil <= 3 ? "#D32F2F" : "#1976D2",
                    padding: "4px 12px",
                    borderRadius: "12px",
                    fontSize: "0.85rem",
                    fontWeight: "600"
                  }}>
                    {daysUntil === 1 ? "Tomorrow" : `In ${daysUntil} days`}
                  </span>
                </div>

                {/* Tasks for this date */}
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {groupedTasks[date].map((task) => (
                    <div
                      key={task.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "15px",
                        padding: "15px",
                        background: "#fff",
                        borderRadius: "10px",
                        border: "1px solid #e0e0e0",
                        boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                        transition: "all 0.2s"
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={false}
                        onChange={() => toggleTask(task.id)}
                        style={{ cursor: "pointer", width: "18px", height: "18px" }}
                      />
                      
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: "500", marginBottom: "5px" }}>
                          {task.text || task.title}
                        </div>
                        <div style={{ fontSize: "0.85rem", color: "#666" }}>
                          🕒 {task.time || "No time set"}
                        </div>
                      </div>

                      <span
                        style={{
                          padding: "5px 12px",
                          borderRadius: "6px",
                          fontSize: "0.8rem",
                          fontWeight: "600",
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
                        onClick={() => deleteTask(task.id)}
                        style={{
                          background: "transparent",
                          border: "none",
                          fontSize: "1.2rem",
                          cursor: "pointer",
                          padding: "5px"
                        }}
                      >
                        🗑️
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })
      )}
    </div>
  );
};

export default Upcoming;
