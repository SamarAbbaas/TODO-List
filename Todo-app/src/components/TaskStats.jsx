import '../styles/TaskStats.css';

export default function TaskStats({ totalTasks, completedTasks, incompleteTasks }) {
  const percentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="task-stats">
      <div className="stat-item">
        <span className="stat-label">Total Tasks</span>
        <span className="stat-value total">{totalTasks}</span>
      </div>
      
      <div className="stat-item">
        <span className="stat-label">Completed</span>
        <span className="stat-value completed">✓ {completedTasks}</span>
      </div>
      
      <div className="stat-item">
        <span className="stat-label">Remaining</span>
        <span className="stat-value incomplete">{incompleteTasks}</span>
      </div>
      
      <div className="stat-item">
        <span className="stat-label">Progress</span>
        <span className="stat-value progress">{percentage}%</span>
      </div>
    </div>
  );
}
