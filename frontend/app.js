const API_URL = "http://localhost:3000/tasks"

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

// عرض المهام
async function fetchTasks() {
  try {
    const res = await fetch(API_URL);
    const tasks = await res.json();
    renderTasks(tasks);
  } catch (err) {
    alert("❌ Failed to load tasks.");
  }
}

// إضافة مهمة
taskForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = taskInput.value.trim();
  if (!title) {
    alert("Task title cannot be empty!");
    return;
  }
  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    taskInput.value = "";
    fetchTasks();
  } catch (err) {
    alert("❌ Failed to add task.");
  }
});

// عرض المهام في DOM
function renderTasks(tasks) {
  taskList.innerHTML = "";
  tasks.forEach(task => {
    const li = document.createElement("li");

    // ✨ تمييز المهمة حسب الحالة
    li.className = task.completed ? "completed" : "pending";

    const span = document.createElement("span");
    span.textContent = task.title;

    const actions = document.createElement("div");
    actions.classList.add("actions");

    // زر إتمام المهمة
    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = task.completed ? "Undo" : "Complete";
    toggleBtn.addEventListener("click", async () => {
      await fetch(`${API_URL}/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !task.completed }),
      });
      fetchTasks();
    });

    // زر تعديل المهمة
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit");
    editBtn.addEventListener("click", async () => {
      const newTitle = prompt("Edit task title:", task.title);
      if (newTitle && newTitle.trim() !== "") {
        await fetch(`${API_URL}/${task.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: newTitle }),
        });
        fetchTasks();
      }
    });

    // زر حذف المهمة
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", async () => {
      if (confirm("Are you sure?")) {
        await fetch(`${API_URL}/${task.id}`, { method: "DELETE" });
        fetchTasks();
      }
    });

    actions.appendChild(toggleBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);
    taskList.appendChild(li);
  });
}

// التشغيل 
fetchTasks();
