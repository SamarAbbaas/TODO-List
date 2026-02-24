// CRUD Operations for Tasks

// CREATE - Add a new task
export const createTask = (tasks, taskText) => {
  if (taskText.trim() === '') return tasks;
  
  const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false,
    createdAt: new Date().toLocaleString()
  };
  
  return [...tasks, newTask];
};

// READ - Get all tasks (not needed as we manage state in parent)
export const getTasks = (tasks) => {
  return tasks;
};

// READ - Get tasks by status (completed/incomplete)
export const getTasksByStatus = (tasks, completed) => {
  return tasks.filter(task => task.completed === completed);
};

// UPDATE - Toggle task completion status
export const updateTaskStatus = (tasks, id) => {
  return tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
};

// UPDATE - Edit task text
export const updateTaskText = (tasks, id, newText) => {
  if (newText.trim() === '') return tasks;
  
  return tasks.map(task =>
    task.id === id ? { ...task, text: newText } : task
  );
};

// DELETE - Remove a task
export const deleteTask = (tasks, id) => {
  return tasks.filter(task => task.id !== id);
};

// DELETE - Clear all completed tasks
export const clearCompleted = (tasks) => {
  return tasks.filter(task => !task.completed);
};

// DELETE - Clear all tasks
export const clearAllTasks = () => {
  return [];
};

// UTILITY - Get task count
export const getTaskCount = (tasks) => {
  return {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    incomplete: tasks.filter(t => !t.completed).length
  };
};

// UTILITY - Search tasks
export const searchTasks = (tasks, searchTerm) => {
  return tasks.filter(task =>
    task.text.toLowerCase().includes(searchTerm.toLowerCase())
  );
};
