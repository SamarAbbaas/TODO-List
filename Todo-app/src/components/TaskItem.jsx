import '../styles/TaskItem.css';

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="task-checkbox"
        />
        <div className="task-info">
          <span className="task-text">{task.text}</span>
          <span className="task-date">{task.createdAt}</span>
        </div>
      </div>
      
      <div className="task-actions">
        <button
          onClick={() => onDelete(task.id)}
          className="delete-btn"
          title="Delete task"
        >
            
        </button>
      </div>
    </li>
  );
}
