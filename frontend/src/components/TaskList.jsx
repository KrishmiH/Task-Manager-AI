import TaskItem from "./TaskItem";

function TaskList({ tasks, onEdit, onTaskDeleted }) {
  return (
    <div className="card list-card">
      <div className="section-header">
        <h2>Your Tasks</h2>
        <p>Track progress, update priorities, and manage everything in one place.</p>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h3>No matching tasks found</h3>
          <p>Try changing your search text or filter options.</p>
        </div>
      ) : (
        <div className="task-grid">
          {tasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onEdit={onEdit}
              onTaskDeleted={onTaskDeleted}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TaskList;