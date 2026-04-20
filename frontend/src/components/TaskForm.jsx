import { useState, useEffect } from "react";
import { createTask, updateTask, generateSuggestion } from "../services/api";

function TaskForm({ selectedTask, onTaskSaved, clearSelection }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "TODO",
    priority: "MEDIUM"
  });

  const [loadingAI, setLoadingAI] = useState(false);

  useEffect(() => {
    if (selectedTask) {
      setFormData({
        title: selectedTask.title || "",
        description: selectedTask.description || "",
        status: selectedTask.status || "TODO",
        priority: selectedTask.priority || "MEDIUM"
      });
    } else {
      setFormData({
        title: "",
        description: "",
        status: "TODO",
        priority: "MEDIUM"
      });
    }
  }, [selectedTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleGenerateAI = async () => {
    if (!formData.title.trim()) {
      alert("Please enter a title first.");
      return;
    }

    try {
      setLoadingAI(true);
      const response = await generateSuggestion(formData.title);

      setFormData((prev) => ({
        ...prev,
        description: response.data.description,
        priority: response.data.priority
      }));
    } catch (error) {
      alert("AI suggestion failed.");
    } finally {
      setLoadingAI(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedTask) {
        await updateTask(selectedTask._id, formData);
      } else {
        await createTask(formData);
      }

      onTaskSaved();
      clearSelection();

      setFormData({
        title: "",
        description: "",
        status: "TODO",
        priority: "MEDIUM"
      });
    } catch (error) {
      alert("Failed to save task.");
    }
  };

  return (
    <div className="card form-card">
      <div className="section-header">
        <h2>{selectedTask ? "Edit Task" : "Create New Task"}</h2>
        <p>{selectedTask ? "Update your selected task details." : "Add a new task with smart AI assistance."}</p>
      </div>

      <form onSubmit={handleSubmit} className="task-form">
        <label>Task Title</label>
        <input
          type="text"
          name="title"
          placeholder="Enter task title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Enter task description"
          value={formData.description}
          onChange={handleChange}
          rows="5"
        />

        <div className="form-row">
          <div>
            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="TODO">TODO</option>
              <option value="IN_PROGRESS">IN_PROGRESS</option>
              <option value="DONE">DONE</option>
            </select>
          </div>

          <div>
            <label>Priority</label>
            <select name="priority" value={formData.priority} onChange={handleChange}>
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
            </select>
          </div>
        </div>

        <div className="button-group">
          <button type="button" className="secondary-btn" onClick={handleGenerateAI} disabled={loadingAI}>
            {loadingAI ? "Generating..." : "Generate with AI"}
          </button>

          <button type="submit" className="primary-btn">
            {selectedTask ? "Update Task" : "Create Task"}
          </button>

          {selectedTask && (
            <button type="button" className="ghost-btn" onClick={clearSelection}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default TaskForm;