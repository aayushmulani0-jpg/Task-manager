import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function TaskForm({ tasks, setTasks }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const [task, setTask] = useState({
    title: "",
    description: "",
    dueDate: "",
    status: "Pending",
    priority: "Low",
  });

  useEffect(() => {
    if (id) {
      const existing = tasks.find((t) => t.id === Number(id));
      if (existing) setTask(existing);
    }
  }, [id, tasks]);

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (id) {
      setTasks(tasks.map((t) => (t.id === Number(id) ? task : t)));
    } else {
      setTasks([...tasks, { ...task, id: Date.now() }]);
    }

    navigate("/");
  };

  return (
    <div className="container py-4">
      <div className="card shadow-sm">
        <div className="card-body">
          {/* Header */}
          <h2 className="fw-bold mb-1">{id ? "Edit Task" : "Add New Task"}</h2>
          <p className="text-muted mb-4">Fill in the task details below</p>

          <form onSubmit={handleSubmit}>
            {/* Title */}
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                className="form-control"
                name="title"
                value={task.title}
                onChange={handleChange}
                required
              />
            </div>

            {/* Description */}
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                className="form-control"
                rows="3"
                name="description"
                value={task.description}
                onChange={handleChange}
              />
            </div>

            {/* Due Date */}
            <div className="mb-3">
              <label className="form-label">Due Date</label>
              <input
                type="date"
                className="form-control"
                name="dueDate"
                value={task.dueDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* Status & Priority */}
            <div className="row mb-4">
              <div className="col">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  name="status"
                  value={task.status}
                  onChange={handleChange}
                >
                  <option>In-progress</option>
                  <option>TO DO</option>
                  <option>Completed</option>
                </select>
              </div>

              <div className="col">
                <label className="form-label">Priority</label>
                <select
                  className="form-select"
                  name="priority"
                  value={task.priority}
                  onChange={handleChange}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Very High</option>
                </select>
              </div>
            </div>

            {/* Actions */}
            <div className="d-flex gap-2">
              <button className="btn btn-primary">Save Task</button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/")}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default TaskForm;
