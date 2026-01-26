// src/pages/Today.js
import React, { useState, useEffect, useMemo } from "react";
import "./Today.css";

const Today = () => {
  const [allTasks, setAllTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [todayTasks, setTodayTasks] = useState([]);
  const [quote, setQuote] = useState("");
  const [filter, setFilter] = useState("all"); // all, pending, completed
  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    priority: "Medium",
    time: "",
    name: ""
  });

  // Today's date in YYYY-MM-DD format
  const todayDate = useMemo(() => new Date().toISOString().split("T")[0], []);

  // Formatted date for display: "Monday, January 23"
  const formattedDate = useMemo(() => {
    const options = { weekday: "long", month: "long", day: "numeric" };
    return new Date().toLocaleDateString("en-US", options);
  }, []);

  // Get greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning ☀️";
    if (hour < 18) return "Good Afternoon 🌤️";
    return "Good Evening 🌙";
  };

  // Motivational quotes
  const quotes = useMemo(() => [
    "Believe in yourself and all that you are!",
    "Small steps every day lead to big results.",
    "Don't watch the clock; do what it does. Keep going.",
    "Focus on progress, not perfection.",
    "Your limitation—it's only your imagination.",
    "The secret of getting ahead is getting started.",
    "Success is the sum of small efforts repeated day in and day out.",
    "You are capable of amazing things!"
  ], []);

  // Effect to pick a random quote and filter today's tasks
  useEffect(() => {
    // Pick a random quote
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);

    // Filter tasks for today & sort by priority
    const filteredTasks = allTasks
      .filter(task => task.date === todayDate)
      .sort((a, b) => {
        const priorityOrder = { High: 1, Medium: 2, Low: 3 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      });

    setTodayTasks(filteredTasks);
  }, [allTasks, quotes, todayDate]);

  // Add new task
  const handleAddTask = () => {
    if (!newTask.title.trim()) return;

    const task = {
      id: Date.now(),
      title: newTask.title,
      date: todayDate,
      priority: newTask.priority,
      time: newTask.time,
      name: newTask.name,
      completed: false
    };

    const updatedTasks = [...allTasks, task];
    setAllTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    window.dispatchEvent(new Event("tasksUpdated"));
    
    setNewTask({ title: "", priority: "Medium", time: "", name: "" });
    setShowAddTask(false);
  };

  // Toggle completion
  const toggleTask = (id) => {
    const updatedTodayTasks = todayTasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTodayTasks(updatedTodayTasks);

    const updatedAllTasks = allTasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setAllTasks(updatedAllTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedAllTasks));
    window.dispatchEvent(new Event("tasksUpdated"));
  };

  // Delete task
  const deleteTask = (id) => {
    const updatedAllTasks = allTasks.filter(task => task.id !== id);
    setAllTasks(updatedAllTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedAllTasks));
    window.dispatchEvent(new Event("tasksUpdated"));
  };

  // Priority color
  const getPriorityColor = (priority) => {
    if (priority === "High") return "#FF6B6B";
    if (priority === "Medium") return "#FFA500";
    return "#4CAF50";
  };

  // Summary
  const total = todayTasks.length;
  const completed = todayTasks.filter(t => t.completed).length;
  const pending = total - completed;
  const completionPercentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  // Filtered tasks based on filter
  const filteredTasks = todayTasks.filter(task => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div className="today-container">
      {/* Header with Greeting */}
      <div className="today-header-section">
        <h1 className="greeting">{getGreeting()}</h1>
        <p className="today-date">{formattedDate}</p>
      </div>

      {/* Motivational Quote Card */}
      <div className="quote-card">
        <div className="quote-icon">💡</div>
        <p className="quote-text">{quote}</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon">📋</div>
          <div className="stat-info">
            <h3>{total}</h3>
            <p>Total Tasks</p>
          </div>
        </div>
        <div className="stat-card completed">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>{completed}</h3>
            <p>Completed</p>
          </div>
        </div>
        <div className="stat-card pending">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>{pending}</h3>
            <p>Pending</p>
          </div>
        </div>
      </div>

      {/* Progress Section */}
      <div className="progress-section">
        <div className="progress-header">
          <span>Today's Progress</span>
          <span className="progress-percentage">{completionPercentage}%</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress"
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Filter & Add Task Section */}
      <div className="actions-bar">
        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === "pending" ? "active" : ""}`}
            onClick={() => setFilter("pending")}
          >
            Pending
          </button>
          <button 
            className={`filter-btn ${filter === "completed" ? "active" : ""}`}
            onClick={() => setFilter("completed")}
          >
            Completed
          </button>
        </div>
        <button className="add-task-btn" onClick={() => setShowAddTask(!showAddTask)}>
          + Add Task
        </button>
      </div>

      {/* Add Task Form */}
      {showAddTask && (
        <div className="add-task-form">
          <input
            type="text"
            placeholder="Task title..."
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          />
          <div className="form-row">
            <input
              type="time"
              value={newTask.time}
              onChange={(e) => setNewTask({ ...newTask, time: e.target.value })}
            />
            <select
              value={newTask.priority}
              onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <input
            type="text"
            placeholder="Assign to..."
            value={newTask.name}
            onChange={(e) => setNewTask({ ...newTask, name: e.target.value })}
          />
          <div className="form-actions">
            <button className="btn-save" onClick={handleAddTask}>Save</button>
            <button className="btn-cancel" onClick={() => setShowAddTask(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Task List */}
      <div className="task-list">
        {filteredTasks.length > 0 ? filteredTasks.map(task => (
          <div key={task.id} className={`task-card ${task.completed ? "completed" : ""}`}>
            <div className="task-info">
              <input
                type="checkbox"
                className="task-checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />
              <div className="task-details">
                <span className="task-title">{task.title}</span>
                <div className="task-meta">
                  {task.name && <span className="task-assignee">👤 {task.name}</span>}
                  {task.time && <span className="task-time">🕐 {task.time}</span>}
                </div>
              </div>
            </div>
            <div className="task-actions">
              <span
                className="task-priority"
                style={{ backgroundColor: getPriorityColor(task.priority) }}
              >
                {task.priority}
              </span>
              <button 
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
                title="Delete task"
              >
                🗑️
              </button>
            </div>
          </div>
        )) : (
          <div className="empty-state">
            <div className="empty-icon">
              {filter === "completed" ? "🎯" : filter === "pending" ? "📝" : "🎉"}
            </div>
            <p>
              {filter === "completed" 
                ? "No completed tasks yet. Keep going!" 
                : filter === "pending" 
                ? "No pending tasks. Great job!" 
                : "No tasks for today! Add one to get started."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Today;
