import { useState } from "react";

const TaskCard = ({ task, deleteTask, toggleTask, editTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const saveEdit = () => {
    editTask(task.id, newText);
    setIsEditing(false);
  };

  return (
    <div className={`task-card ${task.completed ? "done" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      <div className="task-main">
        {isEditing ? (
          <input
            className="edit-input"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
        ) : (
          <span>{task.text}</span>
        )}

        <small className="deadline">
          🕒 {task.date} {task.time}
        </small>
      </div>

      <span className={`priority ${task.priority.toLowerCase()}`}>
        {task.priority}
      </span>

      {isEditing ? (
        <button onClick={saveEdit}>💾</button>
      ) : (
        <button onClick={() => setIsEditing(true)}>✏️</button>
      )}

      <button onClick={() => deleteTask(task.id)}>🗑</button>
    </div>
  );
};

export default TaskCard;
