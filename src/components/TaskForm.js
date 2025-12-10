// src/components/TaskForm.js (Updated to disable past dates and times)

import React, { useState } from 'react';

// यह एक helper function है जो current date और time को उस format में बदलता है 
// जिसकी ज़रुरत <input type="datetime-local"> के 'min' attribute को होती है: YYYY-MM-DDTHH:MM
const getMinDatetime = () => {
  const now = new Date();
  
  // Timezone offset को एडजस्ट करने के लिए local date को ISO string में बदलते हैं
  // ताकि ब्राउज़र के local time को सही ढंग से दर्शाया जा सके.
  const offset = now.getTimezoneOffset() * 60000; // offset in milliseconds
  const localDate = new Date(now.getTime() - offset);
  
  // YYYY-MM-DDTHH:MM फॉर्मेट में string को slice करते हैं
  let isoString = localDate.toISOString().slice(0, 16); 
  
  // Optional: अगर आप चाहते हैं कि current minute भी disabled न हो, 
  // तो आप इसे एक मिनट आगे कर सकते हैं, लेकिन slicing method काफी सटीक है.
  
  return isoString;
};


// एक नया Task जोड़ने के लिए Form.
function TaskForm({ addTask }) {
  const [title, setTitle] = useState('');
  const [datetime, setDatetime] = useState('');

  // 'min' attribute के लिए current date/time को एक बार कैलकुलेट करते हैं
  const minDateTime = getMinDatetime();
  
  const handleSubmit = (e) => {
    e.preventDefault(); 
    
    // Validation: यदि title या datetime खाली हैं, तो वापस जाएँ
    if (!title.trim() || !datetime) {
      alert("Please enter both task and date/time.");
      return;
    }

    // Client-side validation: यदि यूज़र ने ब्राउज़र के DevTools का उपयोग करके disabled time को बाईपास किया हो,
    // तो यहाँ एक अतिरिक्त चेक करें:
    if (new Date(datetime).getTime() < new Date().getTime()) {
      alert("You cannot schedule a task in the past.");
      return;
    }
    
    addTask(title, datetime);
    
    setTitle('');
    setDatetime('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <h3>Add New Task</h3>
      <input
        type="text"
        placeholder="Task Title (e.g., Pay bills)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="datetime-local" 
        value={datetime}
        onChange={(e) => setDatetime(e.target.value)}
        // ** यहाँ min attribute सेट किया गया है **
        min={minDateTime} // <-- यह सुनिश्चित करता है कि पिछले सभी date/time disabled हों
        required
      />
      <button type="submit">Add Task</button>
    </form>
  );
}

export default TaskForm;