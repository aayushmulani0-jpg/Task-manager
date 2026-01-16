import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./Home";
import TaskForm from "./TaskForm";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tasks"));
    if (stored) setTasks(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <Routes>
      <Route path="/" element={<Home tasks={tasks} setTasks={setTasks} />} />
      <Route
        path="/add"
        element={<TaskForm tasks={tasks} setTasks={setTasks} />}
      />
      <Route
        path="/edit/:id"
        element={<TaskForm tasks={tasks} setTasks={setTasks} />}
      />
    </Routes>
  );
}

export default App;
