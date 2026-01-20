import React from "react";

const ProgressCard = ({ tasks }) => {
  const completed = tasks.filter((t) => t.completed).length;
  const total = tasks.length;

  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="progress-wrapper">
      <h3>Progress Overview</h3>

      <div
        className="progress-circle"
        style={{
          background: `conic-gradient(
            #3498db ${percent * 3.6}deg,
            #e0e0e0 0deg
          )`,
        }}
      >
        <div className="progress-inner">
          <span>{percent}%</span>
          <small>Completed</small>
        </div>
      </div>

      <p className="progress-text">
        {total - completed} Pending | {completed} Completed
      </p>
    </div>
  );
};

export default ProgressCard;

