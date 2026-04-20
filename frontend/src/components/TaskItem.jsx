import { deleteTask } from "../services/api";

function TaskItem({ task, onEdit, onTaskDeleted }) {
  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this task?");
    if (!confirmDelete) return;

    try {
      await deleteTask(task._id);
      onTaskDeleted();
    } catch (error) {
      alert("Failed to delete task.");
    }
  };

  const getStatusClass = (status) => {
    if (status === "TODO") return "badge status-todo";
    if (status === "IN_PROGRESS") return "badge status-progress";
    if (status === "DONE") return "badge status-done";
    return "badge";
  };

  const getPriorityClass = (priority) => {
    if (priority === "LOW") return "badge priority-low";
    if (priority === "MEDIUM") return "badge priority-medium";
    if (priority === "HIGH") return "badge priority-high";
    return "badge";
  };

  return (
    <div className="task-card">
      <div className="task-top">
        <h3>{task.title}</h3>
        <div className="badge-group">
          <span className={getStatusClass(task.status)}>{task.status}</span>
          <span className={getPriorityClass(task.priority)}>{task.priority}</span>
        </div>
      </div>

      <p className="task-description">
        {task.description || "No description provided."}
      </p>

      <div className="button-group">
        <button className="primary-btn small-btn" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="danger-btn small-btn" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;