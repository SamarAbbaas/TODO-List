import TaskItem from './TaskItem';
import '../styles/TaskList.css';

export default function TaskList({ tasks, onToggle, onDelete }) {
  return (
    <div className="task-list-container">
      {tasks.length === 0 ? (
        <div className="empty-state">
          <p> No tasks yet! Add one to get started 🚀</p>
        </div>
      ) : (
        <ul className="tasks-list">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
