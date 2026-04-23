import { useState } from "react";

function TaskDetails({
  selectedTask,
  selectedTaskIndex,
  updateTask,
  addTag,
  deleteTag,
  addSubtask,
  toggleSubtask,
  deleteSubtask,
}) {
  const [newTag, setNewTag] = useState("");
  const [newSubtask, setNewSubtask] = useState("");

  return (
    <main className="main-panel">
      <div className="main-panel-card">
        {selectedTask ? (
          <>
            <h2>Task Details</h2>

            <div className="details-group">
              <label>Title</label>
              <input
                type="text"
                value={selectedTask.title}
                onChange={(e) =>
                  updateTask(selectedTaskIndex, { title: e.target.value })
                }
                className="details-input"
              />
            </div>

            <div className="details-group">
              <label>Description</label>
              <textarea
                value={selectedTask.description}
                onChange={(e) =>
                  updateTask(selectedTaskIndex, {
                    description: e.target.value,
                  })
                }
                className="details-textarea"
              />
            </div>

            <div className="details-group">
              <label>Status</label>
              <select
                value={selectedTask.status}
                onChange={(e) =>
                  updateTask(selectedTaskIndex, { status: e.target.value })
                }
                className="details-input"
              >
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>

            <div className="details-group">
              <label>Priority</label>
              <select
                value={selectedTask.priority}
                onChange={(e) =>
                  updateTask(selectedTaskIndex, { priority: e.target.value })
                }
                className="details-input"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div className="details-group">
              <label>Due Date</label>
              <input
                type="date"
                value={selectedTask.dueDate}
                onChange={(e) =>
                  updateTask(selectedTaskIndex, { dueDate: e.target.value })
                }
                className="details-input"
              />
            </div>

            <div className="details-group">
              <label>Tags</label>

              <div className="tag-input-row">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Add a tag"
                  className="details-input"
                />
                <button
                  className="add-btn"
                  onClick={() => {
                    addTag(selectedTaskIndex, newTag);
                    setNewTag("");
                  }}
                >
                  Add Tag
                </button>
              </div>

              <div className="tag-list">
                {(selectedTask.tags || []).map((tag, index) => (
                  <div key={index} className="tag-chip">
                    <span>{tag}</span>
                    <button
                      className="chip-delete-btn"
                      onClick={() => deleteTag(selectedTaskIndex, index)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="details-group">
              <label>Subtasks</label>

              <div className="tag-input-row">
                <input
                  type="text"
                  value={newSubtask}
                  onChange={(e) => setNewSubtask(e.target.value)}
                  placeholder="Add a subtask"
                  className="details-input"
                />
                <button
                  className="add-btn"
                  onClick={() => {
                    addSubtask(selectedTaskIndex, newSubtask);
                    setNewSubtask("");
                  }}
                >
                  Add Subtask
                </button>
              </div>

              <div className="subtask-list">
                {(selectedTask.subtasks || []).map((subtask, index) => (
                  <div key={index} className="subtask-item">
                    <label className="subtask-label">
                      <input
                        type="checkbox"
                        checked={subtask.completed}
                        onChange={() => toggleSubtask(selectedTaskIndex, index)}
                      />
                      <span
                        className={subtask.completed ? "completed-subtask" : ""}
                      >
                        {subtask.text}
                      </span>
                    </label>

                    <button
                      className="chip-delete-btn"
                      onClick={() => deleteSubtask(selectedTaskIndex, index)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <p>No task selected.</p>
        )}
      </div>
    </main>
  );
}

export default TaskDetails;