import { useEffect, useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import TaskDetails from "./components/TaskDetails";
import { exportTasks, importTasks } from "./utils/excel";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks
      ? JSON.parse(savedTasks)
      : [
          {
            title: "Sales",
            description: "Follow up with new leads and prepare client updates.",
            status: "Pending",
            priority: "High",
            dueDate: "2026-04-25",
            completed: false,
            tags: ["Client", "Follow-up"],
            subtasks: [
              { text: "Email lead list", completed: true },
              { text: "Prepare call notes", completed: false },
            ],
          },
          {
            title: "Marketing",
            description: "Review campaign visuals and finalize ad copy.",
            status: "In Progress",
            priority: "Medium",
            dueDate: "2026-04-28",
            completed: false,
            tags: ["Campaign"],
            subtasks: [
              { text: "Check visuals", completed: false },
            ],
          },
        ];
  });

  const [input, setInput] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [selectedTaskIndex, setSelectedTaskIndex] = useState(0);

  const addTask = () => {
    if (input.trim() === "") return;

    const newTasks = [
      ...tasks,
      {
        title: input,
        description: "No description yet.",
        status: "Pending",
        priority: "Low",
        dueDate: "",
        completed: false,
        tags: [],
        subtasks: [],
      },
    ];

    setTasks(newTasks);
    setInput("");
    setSelectedTaskIndex(newTasks.length - 1);
  };

  const deleteTask = (indexToDelete) => {
    const updatedTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(updatedTasks);

    if (selectedTaskIndex >= updatedTasks.length) {
      setSelectedTaskIndex(Math.max(updatedTasks.length - 1, 0));
    }
  };

  const toggleComplete = (indexToToggle) => {
    const updatedTasks = tasks.map((task, index) =>
      index === indexToToggle
        ? {
            ...task,
            completed: !task.completed,
            status: !task.completed ? "Completed" : "Pending",
          }
        : task
    );

    setTasks(updatedTasks);
  };

  const updateTask = (indexToUpdate, updatedFields) => {
    const updatedTasks = tasks.map((task, index) =>
      index === indexToUpdate ? { ...task, ...updatedFields } : task
    );
    setTasks(updatedTasks);
  };

  const addTag = (taskIndex, tagText) => {
    const cleanTag = tagText.trim();
    if (!cleanTag) return;

    const task = tasks[taskIndex];
    const currentTags = task.tags || [];

    if (currentTags.includes(cleanTag)) return;

    updateTask(taskIndex, {
      tags: [...currentTags, cleanTag],
    });
  };

  const deleteTag = (taskIndex, tagIndex) => {
    const task = tasks[taskIndex];
    const currentTags = task.tags || [];

    updateTask(taskIndex, {
      tags: currentTags.filter((_, index) => index !== tagIndex),
    });
  };

  const addSubtask = (taskIndex, subtaskText) => {
    const cleanText = subtaskText.trim();
    if (!cleanText) return;

    const task = tasks[taskIndex];
    const currentSubtasks = task.subtasks || [];

    updateTask(taskIndex, {
      subtasks: [...currentSubtasks, { text: cleanText, completed: false }],
    });
  };

  const toggleSubtask = (taskIndex, subtaskIndex) => {
    const task = tasks[taskIndex];
    const currentSubtasks = task.subtasks || [];

    updateTask(taskIndex, {
      subtasks: currentSubtasks.map((subtask, index) =>
        index === subtaskIndex
          ? { ...subtask, completed: !subtask.completed }
          : subtask
      ),
    });
  };

  const deleteSubtask = (taskIndex, subtaskIndex) => {
    const task = tasks[taskIndex];
    const currentSubtasks = task.subtasks || [];

    updateTask(taskIndex, {
      subtasks: currentSubtasks.filter((_, index) => index !== subtaskIndex),
    });
  };
  const handleExport = () => {
    exportTasks(tasks);
  };
  
  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;
  
    importTasks(file, (importedTasks) => {
      setTasks([...tasks, ...importedTasks]);
    });
  
    event.target.value = "";
  };
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "All" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const selectedTask =
    filteredTasks.length > 0 ? filteredTasks[selectedTaskIndex] : null;

  return (
    <div className="app-layout">
      <Sidebar
        tasks={filteredTasks}
        input={input}
        setInput={setInput}
        addTask={addTask}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
        setSelectedTaskIndex={setSelectedTaskIndex}
        selectedTaskIndex={selectedTaskIndex}
        handleExport={handleExport}
        handleImport={handleImport}
        toggleComplete={(index) => {
          const originalIndex = tasks.findIndex(
            (task) => task === filteredTasks[index]
          );
          toggleComplete(originalIndex);
        }}
        deleteTask={(index) => {
          const originalIndex = tasks.findIndex(
            (task) => task === filteredTasks[index]
          );
          deleteTask(originalIndex);
        }}
      />

      <TaskDetails
        selectedTask={selectedTask}
        selectedTaskIndex={tasks.findIndex((task) => task === selectedTask)}
        updateTask={updateTask}
        addTag={addTag}
        deleteTag={deleteTag}
        addSubtask={addSubtask}
        toggleSubtask={toggleSubtask}
        deleteSubtask={deleteSubtask}
      />
    </div>
  );
}

export default App;