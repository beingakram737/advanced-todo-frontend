// src/components/TaskItem.js (Final and Fixed)

import React, { useState } from 'react';

// Helper Function: current date and time को YYYY-MM-DDTHH:MM format में बदलता है
const getMinDatetime = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  const localDate = new Date(now.getTime() - offset);
  let isoString = localDate.toISOString().slice(0, 16);
  return isoString;
};

// Helper function: timestamp को YYYY-MM-DDTHH:MM format में बदलता है
const formatTimestampForInput = (timestamp) => {
  if (!timestamp) return '';
  const date = new Date(timestamp);
  
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  
  return `${year}-${month}-${day}T${hours}:${minutes}`;
};


function TaskItem({ task, deleteTask, toggleComplete, editTask }) {
  
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title); 
  const [editedDatetime, setEditedDatetime] = useState(formatTimestampForInput(task.timestamp));
  const [error, setError] = useState(''); 
  
  const formattedDate = new Date(task.timestamp).toLocaleString();
  
  const minDateTime = getMinDatetime();
  
  const handleSave = () => {
    setError(''); 
    
    // वर्तमान समय को पहले कैप्चर करें ताकि वैलिडेशन स्थिर रहे
    const nowTimestamp = new Date().getTime(); 
    
    // 1. Empty Field Validation
    if (!editedTitle.trim() || !editedDatetime) {
      setError("Error: Please enter both title and date/time.");
      return;
    }
    
    // 2. Past Date/Time Validation (Fixed)
    if (new Date(editedDatetime).getTime() < nowTimestamp) { 
      setError("Error: You cannot schedule a task in the past. Choose a future time."); 
      return;
    }
    
    // अगर सब कुछ सही है, तो टास्क एडिट करें
    editTask(task._id, editedTitle, editedDatetime); 
    setIsEditing(false);
    setError(''); 
  };
  
  const handleEditClick = () => {
    setIsEditing(true);
    setEditedTitle(task.title);
    setEditedDatetime(formatTimestampForInput(task.timestamp));
    setError(''); 
  };
  
  // Editing view
  if (isEditing) {
    return (
      <li className="task-item editing">
        <div className="edit-controls">
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => {
                setEditedTitle(e.target.value);
                setError(''); 
            }}
            className="edit-input"
          />
          <input
            type="datetime-local"
            value={editedDatetime}
            onChange={(e) => {
                setEditedDatetime(e.target.value);
                setError(''); 
            }}
            className="edit-input-date"
            min={minDateTime}
          />
        </div>

        {error && <p className="edit-error-message">{error}</p>}
        
        <div className="edit-buttons">
          <button onClick={handleSave} className="save-button">
            Save ✅
          </button>
          <button onClick={() => { setIsEditing(false); setError(''); }} className="cancel-button">
            Cancel ❌
          </button>
        </div>
      </li>
    );
  }

  // Default view
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <span 
        className="task-title"
        onClick={() => toggleComplete(task._id)} // MongoDB _id
      >
        {task.title}
      </span>
      
      <div className="task-details">
        <span className="task-date">
          {formattedDate}
        </span>
        
        <button onClick={handleEditClick} className="edit-button">
          ✏️
        </button>

        <button 
          onClick={() => deleteTask(task._id)} // MongoDB _id
          className="delete-button"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}

export default TaskItem;