import TaskCard from "./TaskCard";

const TaskList = ({ tasks, deleteTask, toggleTask, editTask }) => {
  const today = new Date().toISOString().split("T")[0];

  const todayTasks = tasks.filter((task) => task.date === today);
  const upcomingTasks = tasks.filter((task) => task.date > today);

  return (
    <div className="task-lists">
      <h3>📌 Today</h3>
      {todayTasks.length === 0 && <p>No tasks for today</p>}
      {todayTasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
          editTask={editTask}
        />
      ))}

      <h3>📅 Upcoming</h3>
      {upcomingTasks.length === 0 && <p>No upcoming tasks</p>}
      {upcomingTasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
          editTask={editTask}
        />
      ))}
    </div>
  );
};

export default TaskList;
