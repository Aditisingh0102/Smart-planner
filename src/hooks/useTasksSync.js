import { useState, useEffect, useCallback } from "react";

export const useTasksSync = () => {
  const [tasks, setTasks] = useState([]);

  // Load tasks from localStorage
  const loadTasks = useCallback(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  // Initialize and set up listeners
  useEffect(() => {
    loadTasks();

    // Listen for storage changes (when user switches tabs/windows or other component modifies)
    const handleStorageChange = (e) => {
      if (e.key === "tasks" || e.key === null) {
        loadTasks();
      }
    };

    // Custom event listener for same-tab updates
    const handleTasksUpdate = () => {
      loadTasks();
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("tasksUpdated", handleTasksUpdate);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("tasksUpdated", handleTasksUpdate);
    };
  }, [loadTasks]);

  // Update tasks and trigger custom event
  const updateTasks = useCallback((newTasks) => {
    setTasks(newTasks);
    localStorage.setItem("tasks", JSON.stringify(newTasks));
    // Trigger custom event for same-tab updates
    window.dispatchEvent(new Event("tasksUpdated"));
  }, []);

  const addTask = useCallback((taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
      completed: false,
    };
    const updatedTasks = [...tasks, newTask];
    updateTasks(updatedTasks);
    return newTask;
  }, [tasks, updateTasks]);

  const deleteTask = useCallback((id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    updateTasks(updatedTasks);
  }, [tasks, updateTasks]);

  const toggleTask = useCallback((id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    updateTasks(updatedTasks);
  }, [tasks, updateTasks]);

  const editTask = useCallback((id, updates) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, ...updates } : task
    );
    updateTasks(updatedTasks);
  }, [tasks, updateTasks]);

  return {
    tasks,
    addTask,
    deleteTask,
    toggleTask,
    editTask,
    updateTasks,
  };
};
