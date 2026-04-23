function Sidebar({
  tasks,
  input,
  setInput,
  addTask,
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  priorityFilter,
  setPriorityFilter,
  setSelectedTaskIndex,
  selectedTaskIndex,
  toggleComplete,
  deleteTask,
  handleExport,
  handleImport,
}) {
  return (
    <aside className="sidebar">
      <h1 className="app-title">Task Manager</h1>

      <div className="task-input-row">
        <input
          type="text"
          placeholder="Enter a task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="task-input"
        />
        <button onClick={addTask} className="add-btn">
          + Add
        </button>
      </div>

      <div className="excel-btn-row">
        <button className="add-btn excel-btn" onClick={handleExport}>
          ⬇ Export
        </button>

        <label className="add-btn excel-btn file-label">
          ⬆ Import
          <input
            type="file"
            accept=".xlsx,.csv"
            onChange={handleImport}
            style={{ display: "none" }}
          />
        </label>
      </div>

      <input
        type="text"
        placeholder="Search tasks..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="task-input search-input"
      />

      <div className="filter-row">
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setSelectedTaskIndex(0);
          }}
          className="filter-select"
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => {
            setPriorityFilter(e.target.value);
            setSelectedTaskIndex(0);
          }}
          className="filter-select"
        >
          <option value="All">All Priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <ul className="task-list">
        {tasks.map((task, index) => (
          <li
            key={index}
            className={`task-item ${
              index === selectedTaskIndex ? "active-task" : ""
            }`}
            onClick={() => setSelectedTaskIndex(index)}
          >
            <div className="task-item-left">
              <span
                className={`task-title ${
                  task.completed ? "completed-task" : ""
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggleComplete(index);
                }}
              >
                {task.title}
              </span>

              <small className="task-meta">
                {task.status} • {task.priority}
              </small>
            </div>

            <button
              className="delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                deleteTask(index);
              }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default Sidebar;