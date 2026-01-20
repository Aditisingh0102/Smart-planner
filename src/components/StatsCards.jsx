import React from "react";

const StatsCards = ({ tasks }) => {
  const completed = tasks.filter((t) => t.completed).length;
  const pending = tasks.length - completed;

  return (
    <div className="stats-cards">
      <div>✅ Completed: {completed}</div>
      <div>⏳ Pending: {pending}</div>
    </div>
  );
};

export default StatsCards;
