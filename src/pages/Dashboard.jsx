import { useState, useEffect } from "react";
import AddTask from "../components/AddTask";
import TaskList from "../components/TaskList";
import StatsCards from "../components/StatsCards";
import ProgressCard from "../components/ProgressCard";
import Upcoming from "../components/Upcoming";
import Navbar from "../components/Navbar";

import "../styles/Dashboard.css";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    // Dispatch custom event for real-time sync
    window.dispatchEvent(new Event("tasksUpdated"));
  }, [tasks]);

  const addTask = (taskText, priority, date, time) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      priority,
      date,
      time,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };
  
  const editTask = (id, newText) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: newText } : task
      )
    );
  };

  return (
    <div className="layout">
      <Navbar />

      <div className="dashboard">
        <StatsCards tasks={tasks} />
        <AddTask addTask={addTask} />
        <TaskList
          tasks={tasks}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
          editTask={editTask}
        />
        <ProgressCard tasks={tasks} />
        <Upcoming />
      </div>
    </div>
  );
};

export default Dashboard;
