// src/components/TaskList.js (Final and Complete)

import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ 
  tasks, 
  deleteTask, 
  toggleComplete, 
  editTask, 
  searchTerm, 
  setSearchTerm,
  sortOrder,
  setSortOrder,
  sortBy,
  setSortBy
}) {
  
  const handleSortByChange = (e) => {
    setSortBy(e.target.value);
  };
  
  const toggleSortOrder = () => {
    setSortOrder(prevOrder => (prevOrder === 'asc' ? 'desc' : 'asc'));
  };

  return (
    // यह div लिस्ट को एक निश्चित ऊंचाई देता है ताकि लंबी लिस्ट पर स्क्रॉलिंग आ सके
    <div className="task-list-container">
      <h3>Your Tasks ({tasks.length} showing)</h3>

      {/* 1. Search Bar (Filterize करने के लिए) */}
      <input
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)} 
        className="search-input"
      />
      
      {/* 2. Sorting Controls */}
      <div className="sorting-controls">
        <label>Sort By:</label>
        <select value={sortBy} onChange={handleSortByChange}>
          <option value="date">Date & Time</option>
          <option value="title">Title</option>
        </select>
        
        <button onClick={toggleSortOrder} className="sort-order-toggle">
          Order: {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
        </button>
      </div>

      {/* 3. Task List */}
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks found. Try adding a new one or clearing your search.</p>
      ) : (
        <ul className="task-list">
          {/* Filtered और Sorted tasks को map करके TaskItem में दिखाएँ */}
          {tasks.map(task => (
            <TaskItem
                key={task._id} 
                task={task}
                deleteTask={deleteTask}
                toggleComplete={toggleComplete}
                editTask={editTask} 
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;