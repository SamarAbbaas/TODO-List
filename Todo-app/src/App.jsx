import { useState, useRef } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';
import ToastContainer from './components/ToastContainer';
import StarAnimation from './components/StarAnimation';
import { useToast } from './hooks/useToast';
import { 
  createTask, 
  deleteTask as deleteTaskCRUD, 
  updateTaskStatus,
  getTaskCount,
  clearCompleted
} from './utils/taskCRUD';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const { toasts, removeToast, success, error, info, warning } = useToast();
  const starAnimation = StarAnimation();
  const containerRef = useRef(null);

  // CREATE - Add task
  const handleAddTask = (taskText) => {
    setTasks(createTask(tasks, taskText));
    success('✨ Task added successfully!');
  };

  // DELETE - Remove task
  const handleDeleteTask = (id) => {
    const deletedTask = tasks.find(t => t.id === id);
    setTasks(deleteTaskCRUD(tasks, id));
    info('🗑️ Task deleted!');
  };

  // UPDATE - Toggle task completion
  const handleToggleTask = (id) => {
    setTasks(updateTaskStatus(tasks, id));
    const task = tasks.find(t => t.id === id);
    if (task?.completed) {
      warning('📌 Task marked as incomplete');
    } else {
      success('✅ Task marked as complete!');
    }
  };

  // DELETE - Clear completed tasks
  const handleClearCompleted = () => {
    const completedCount = tasks.filter(t => t.completed).length;
    setTasks(clearCompleted(tasks));
    info(`🧹 Cleared ${completedCount} completed task${completedCount !== 1 ? 's' : ''}!`);
  };

  // Handle click for star animation
  const handleContainerClick = (e) => {
    // Only create stars on specific clicks, not on all element clicks
    if (
      e.target.classList.contains('form-btn') ||
      e.target.classList.contains('delete-btn') ||
      e.target.classList.contains('clear-btn') ||
      e.target.closest('.form-btn') ||
      e.target.closest('.delete-btn') ||
      e.target.closest('.clear-btn')
    ) {
      starAnimation.createStar(e);
    }
  };

  // Get task statistics
  const { total, completed, incomplete } = getTaskCount(tasks);

  return (
    <div className="app">
      <ToastContainer toasts={toasts} onClose={removeToast} />
      
      <div 
        className="container" 
        ref={containerRef}
        onClick={handleContainerClick}
      >
        <starAnimation.StarDisplay />
        <h1>📝 My TODO List</h1>
        
        {/* Form Section */}
        <TaskForm onAddTask={handleAddTask} />

        {/* Task List Section */}
        <TaskList 
          tasks={tasks} 
          onToggle={handleToggleTask}
          onDelete={handleDeleteTask}
        />

        {/* Stats Section */}
        {tasks.length > 0 && (
          <TaskStats 
            totalTasks={total}
            completedTasks={completed}
            incompleteTasks={incomplete}
          />
        )}

        {/* Clear Completed Button */}
        {completed > 0 && (
          <div className="action-buttons">
            <button onClick={handleClearCompleted} className="clear-btn">
              🧹 Clear Completed
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
 