import { useEffect } from 'react';
import '../styles/Toast.css';

export default function Toast({ id, message, type = 'info', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, 3000); // 3 seconds

    return () => clearTimeout(timer);
  }, [id, onClose]);

  return (
    <div className={`toast toast-${type}`}>
      <div className="toast-content">
        <span className="toast-icon">
          {type === 'success' && '✓'}
          {type === 'error' && '✕'}
          {type === 'info' && 'ℹ'}
          {type === 'warning' && '⚠'}
        </span>
        <span className="toast-message">{message}</span>
      </div>
      <button 
        className="toast-close" 
        onClick={() => onClose(id)}
        title="Close"
      >
        ×
      </button>
    </div>
  );
}
