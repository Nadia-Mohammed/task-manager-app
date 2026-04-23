import * as XLSX from "xlsx";

export function exportTasks(tasks) {
  const data = tasks.map((task) => ({
    Title: task.title,
    Description: task.description,
    Status: task.status,
    Priority: task.priority,
    DueDate: task.dueDate,
    Tags: (task.tags || []).join(", "),
    Subtasks: (task.subtasks || []).map((s) => s.text).join(", "),
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Tasks");

  XLSX.writeFile(workbook, "tasks.xlsx");
}

export function importTasks(file, callback) {
  const reader = new FileReader();

  reader.onload = (event) => {
    const data = new Uint8Array(event.target.result);
    const workbook = XLSX.read(data, { type: "array" });

    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet);

    const tasks = rows.map((row) => ({
      title: row.Title || "",
      description: row.Description || "",
      status: row.Status || "Pending",
      priority: row.Priority || "Low",
      dueDate: row.DueDate || "",
      completed: row.Status === "Completed",
      tags: row.Tags ? row.Tags.split(",").map((t) => t.trim()) : [],
      subtasks: row.Subtasks
        ? row.Subtasks.split(",").map((s) => ({
            text: s.trim(),
            completed: false,
          }))
        : [],
    }));

    callback(tasks);
  };

  reader.readAsArrayBuffer(file);
}