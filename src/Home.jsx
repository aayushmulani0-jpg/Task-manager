import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home({ tasks, setTasks }) {
  const [filter, setFilter] = useState("all");
  const markCompleted = (id) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, status: "Completed" } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const filteredTasks = tasks
    .filter((task) => {
      if (filter === "all") return true;
      if (filter === "completed") return task.status === "Completed";
      if (filter === "pending") return task.status !== "Completed";
    })
    .sort((a, b) => {
      // Define priority order: Very High > High > Medium > Low
      const priorityOrder = {
        "Very High": 4,
        High: 3,
        Medium: 2,
        Low: 1,
      };

      // Sort by priority first (descending)
      if (priorityOrder[b.priority] !== priorityOrder[a.priority]) {
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }

      // If same priority, sort by due date (earlier dates first)
      return new Date(a.dueDate) - new Date(b.dueDate);
    });

  return (
    <div className="container py-4">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="fw-bold">Task Management</h1>
          <p className="text-muted mb-0">Manage your daily tasks efficiently</p>
        </div>
        <div className="flex-gap-2">
          <Link to="/add" className="btn btn-primary p-2 mx-1">
            + Add Task
          </Link>
          <select
            className="btn btn-secondary p-2 mx-1"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>
      {/* Empty State */}
      {tasks.length === 0 && (
        <div className="alert alert-secondary text-center">
          No tasks added yet
        </div>
      )}
      {/* Task Cards */}
      {filteredTasks.map((task) => (
        <div key={task.id} className="card mb-3 shadow-sm">
          <div className="card-body">
            {/* Title + Status */}
            <div className="d-flex justify-content-between">
              <h5 className="card-title mb-1">{task.title}</h5>

              <span
                className={`badge ${
                  task.status === "Completed"
                    ? "bg-success p-3"
                    : "bg-warning text-dark p-3"
                }`}
              >
                {task.status}
              </span>
            </div>

            {/* Description */}
            <p className="text-muted mb-2">{task.description}</p>

            {/* Meta info */}
            <div className="d-flex gap-3 mb-3">
              <small className="text-secondary">{task.dueDate}</small>
              <small className="text-secondary">{task.priority} Priority</small>
            </div>

            {/* Actions */}
            <div className="d-flex gap-2">
              <button
                className="btn btn-success btn-sm p-2"
                onClick={() => markCompleted(task.id)}
              >
                Complete
              </button>

              <Link
                to={`/edit/${task.id}`}
                className="btn btn-outline-warning btn-sm p-2"
              >
                Edit
              </Link>

              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}{" "}
      {/* Task Statistics */}
      {tasks.length > 0 && (
        <div className="mt-4 pt-3 border-top">
          <div className="row">
            <div className="col-md-3 col-6 mb-2">
              <div className="card bg-primary bg-opacity-10">
                <div className="card-body p-2 text-center">
                  <h6 className="mb-0">Total Tasks</h6>
                  <h4 className="mb-0">{tasks.length}</h4>
                </div>
              </div>
            </div>
            <div className="col-md-3 col-6 mb-2">
              <div className="card bg-success bg-opacity-10">
                <div className="card-body p-2 text-center">
                  <h6 className="mb-0">Completed</h6>
                  <h4 className="mb-0">
                    {tasks.filter((t) => t.status === "Completed").length}
                  </h4>
                </div>
              </div>
            </div>
            <div className="col-md-3 col-6 mb-2">
              <div className="card bg-warning bg-opacity-10">
                <div className="card-body p-2 text-center">
                  <h6 className="mb-0">Pending</h6>
                  <h4 className="mb-0">
                    {tasks.filter((t) => t.status !== "Completed").length}
                  </h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
