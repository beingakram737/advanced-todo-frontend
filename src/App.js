// src/App.js (Final and Complete)

import React, { useState, useMemo, useEffect } from 'react';
import axios from 'axios';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import './App.css'; 

// डिप्लॉय करते समय इस URL को अपने Render/API URL से बदलें
const API_BASE_URL = 'https://advanced-todo-api.onrender.com';

function App() {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('asc'); 
  const [sortBy, setSortBy] = useState('date'); 

  // --- 1. READ: डेटाबेस से टास्क लोड करना ---
  const fetchTasks = async () => {
  try {
    // API_BASE_URL के साथ "/tasks" जोड़ें (404 एरर के लिए फिक्स)
    const response = await axios.get(`${API_BASE_URL}/tasks`); 
    setTasks(response.data); 
  } catch (error) {
    console.error("Error fetching tasks:", error);
  }
};

  useEffect(() => {
    fetchTasks();
  }, []); 

  // --- 2. CREATE: नया टास्क जोड़ना ---
  const addTask = async (title, datetime) => {
    const newTask = {
      title: title,
      timestamp: new Date(datetime).getTime(), 
      completed: false,
    };
    try {
     const response = await axios.post(`${API_BASE_URL}/tasks`, newTask);
      setTasks(prevTasks => [...prevTasks, response.data]);
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  // --- 3. DELETE: टास्क हटाना ---
  const deleteTask = async (id) => {
    try {
     await axios.delete(`${API_BASE_URL}/tasks/${id}`);
      setTasks(prevTasks => prevTasks.filter(task => task._id !== id));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  // --- 4. UPDATE: कंप्लीशन टॉगल करना ---
  const toggleComplete = async (id) => {
    const taskToUpdate = tasks.find(task => task._id === id);
    if (!taskToUpdate) return;

    const newCompletedStatus = !taskToUpdate.completed;
    
    try {
     const response = await axios.put(`${API_BASE_URL}/tasks/${id}`, { 
        completed: newCompletedStatus 
      });

      setTasks(prevTasks =>
        prevTasks.map(task =>
          task._id === id ? response.data : task
        )
      );
    } catch (error) {
      console.error("Error toggling task completion:", error);
    }
  };
  
  // --- 5. UPDATE: टास्क एडिट करना ---
  const editTask = async (id, newTitle, newDatetime) => {
    const newTimestamp = new Date(newDatetime).getTime();
    
    try {
      const response = await axios.put(`${API_BASE_URL}/tasks/${id}`, {
        title: newTitle,
        timestamp: newTimestamp,
      });

      setTasks(prevTasks =>
        prevTasks.map(task =>
          task._id === id ? response.data : task
        )
      );
    } catch (error) {
      console.error("Error editing task:", error);
    }
  };
  
  // Filtering and Sorting Logic
  const processedTasks = useMemo(() => {
    const filtered = tasks.filter(task =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0;
      
      if (sortBy === 'date') {
        if (a.timestamp > b.timestamp) comparison = 1;
        else if (a.timestamp < b.timestamp) comparison = -1;
      } 
      else if (sortBy === 'title') {
        comparison = a.title.localeCompare(b.title);
      }

      return sortOrder === 'asc' ? comparison : comparison * -1;
    });

    return sorted;
  }, [tasks, searchTerm, sortOrder, sortBy]);


  return (
    <div className="app-container">
      <h1>Advanced To-Do Manager 📝</h1>
      
      <TaskForm addTask={addTask} />
      
      <hr />
      
      <TaskList
        tasks={processedTasks} 
        deleteTask={deleteTask}
        toggleComplete={toggleComplete}
        editTask={editTask} 
        
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
      
      <p className="task-count">Total Tasks: {tasks.length}</p>
    </div>
  );
}

export default App;