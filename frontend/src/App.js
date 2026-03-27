import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low"); // <-- state for priority
  const [tasks, setTasks] = useState([]);

  // GET tasks
  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ADD task
  const handleAdd = async () => {
    if (!title) return alert("Enter a task title!");

    await axios.post("http://localhost:5000/tasks", {
      title,
      description: "New Task",
      priority,
    });

    setTitle("");
    setPriority("Low"); // reset to default
    fetchTasks();
  };

  // DELETE task
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/tasks/${id}`);
    fetchTasks();
  };

  // COMPLETE task
  const handleComplete = async (task) => {
    await axios.put(`http://localhost:5000/tasks/${task._id}`, {
      completed: !task.completed,
    });
    fetchTasks();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Todo App 🚀</h1>

      {/* Task input */}
      <input
        type="text"
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Priority dropdown */}
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        style={{ marginLeft: "10px" }}
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <button onClick={handleAdd} style={{ marginLeft: "10px" }}>
        Add Task
      </button>

      <h2>Tasks</h2>

      {tasks.map((task) => (
        <div key={task._id} style={{ marginBottom: "10px" }}>
          <p
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              color:
                task.priority === "High"
                  ? "red"
                  : task.priority === "Medium"
                  ? "orange"
                  : "green",
            }}
          >
            {task.title} ({task.priority})
          </p>

          <button onClick={() => handleComplete(task)}>
            {task.completed ? "Undo" : "Complete"}
          </button>

          <button onClick={() => handleDelete(task._id)} style={{ marginLeft: "5px" }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;