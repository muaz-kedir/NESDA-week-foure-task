import { useState } from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
     <TaskList/>
    </div>
  );
}



function TaskList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Study React", completed: false },
    { id: 2, text: "Do homework", completed: false },
    { id: 3, text: "Go for a run", completed: false }
  ]);
  
  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const allTasksCompleted = tasks.length > 0 && tasks.every(task => task.completed);

  return (
    <div>
      <h2>My Task List</h2>
      {tasks.length > 0 ? (
        <>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {tasks.map((task) => (
              <li key={task.id} style={{ marginBottom: '10px' }}>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    style={{ marginRight: '10px', cursor: 'pointer' }}
                  />
                  <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
                    {task.text}
                  </span>
                </label>
              </li>
            ))}
          </ul>
          {allTasksCompleted && (
            <p style={{ 
              color: 'green', 
              fontWeight: 'bold', 
              fontSize: '1.2em',
              marginTop: '20px' 
            }}>
              🎉 Keep up the good work! 🎉
            </p>
          )}
        </>
      ) : (
        <p>No tasks available 🎉</p>
      )}
    </div>
  );
}




export default App;
