import { useState } from 'react';
import '../styles/TaskForm.css';

export default function TaskForm({ onAddTask }) {
  const [input, setInput] = useState('');

  const handleAddTask = () => {
    onAddTask(input);
    setInput('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  };

  return (
    <div className="task-form">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Enter a new task..."
        className="form-input"
      />
      <button onClick={handleAddTask} className="form-btn">
         Add Task
      </button>
    </div>
  );
}
