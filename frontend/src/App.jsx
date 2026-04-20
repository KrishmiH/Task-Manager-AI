import { useEffect, useMemo, useState } from "react";
import { getTasks } from "./services/api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [priorityFilter, setPriorityFilter] = useState("ALL");

  const fetchTasks = async () => {
    try {
      const response = await getTasks();
      setTasks(response.data);
    } catch (error) {
      alert("Failed to fetch tasks.");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "ALL" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "ALL" || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, searchTerm, statusFilter, priorityFilter]);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.status === "DONE").length;
  const highPriorityTasks = tasks.filter((task) => task.priority === "HIGH").length;
  const inProgressTasks = tasks.filter((task) => task.status === "IN_PROGRESS").length;

  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero-content">
          <h1>Task Manager</h1>
          <p>Plan tasks, organize priorities, and generate smart suggestions with AI.</p>
        </div>
      </header>

      <main className="main-layout">
        <section className="left-panel">
          <TaskForm
            selectedTask={selectedTask}
            onTaskSaved={fetchTasks}
            clearSelection={() => setSelectedTask(null)}
          />
        </section>

        <section className="right-panel">
          <div className="summary-grid">
            <div className="summary-card">
              <span className="summary-label">Total Tasks</span>
              <h3>{totalTasks}</h3>
            </div>
            <div className="summary-card">
              <span className="summary-label">Completed</span>
              <h3>{completedTasks}</h3>
            </div>
            <div className="summary-card">
              <span className="summary-label">In Progress</span>
              <h3>{inProgressTasks}</h3>
            </div>
            <div className="summary-card">
              <span className="summary-label">High Priority</span>
              <h3>{highPriorityTasks}</h3>
            </div>
          </div>

          <div className="card filter-card">
            <div className="section-header">
              {/* <h2>Search & Filter</h2>
              <p>Quickly find tasks by title, status, or priority.</p> */}
            </div>

            <div className="filter-grid">
              <input
                type="text"
                placeholder="Search by task title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="ALL">All Statuses</option>
                <option value="TODO">TODO</option>
                <option value="IN_PROGRESS">IN_PROGRESS</option>
                <option value="DONE">DONE</option>
              </select>

              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
              >
                <option value="ALL">All Priorities</option>
                <option value="LOW">LOW</option>
                <option value="MEDIUM">MEDIUM</option>
                <option value="HIGH">HIGH</option>
              </select>
            </div>
          </div>

          <TaskList
            tasks={filteredTasks}
            onEdit={setSelectedTask}
            onTaskDeleted={fetchTasks}
          />
        </section>
      </main>
    </div>
  );
}

export default App;