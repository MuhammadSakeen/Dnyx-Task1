const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all") {
    taskList.innerHTML = "";

    const filtered = tasks.filter(task => {
        if (filter === "completed") return task.completed;
        if (filter === "pending") return !task.completed;
        return true;
    });

    filtered.forEach((task) => {
        const li = document.createElement("li");
        li.className = `task-item ${task.completed ? "completed" : ""}`;

        li.innerHTML = `
            <input type="checkbox" class="check" ${task.completed ? "checked" : ""}>
            <span class="task-text">${task.text}</span>

            <div class="btn-group">
                <button class="edit-btn">✏️</button>
                <button class="delete-btn">🗑️</button>
            </div>
        `;

        // Toggle completed
        li.querySelector(".check").addEventListener("change", () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks(filter);
        });

        // Edit
        li.querySelector(".edit-btn").addEventListener("click", () => {
            const newText = prompt("Edit task:", task.text);
            if (newText && newText.trim() !== "") {
                task.text = newText.trim();
                saveTasks();
                renderTasks(filter);
            }
        });

        // Delete
        li.querySelector(".delete-btn").addEventListener("click", () => {
            tasks = tasks.filter(t => t !== task);
            saveTasks();
            renderTasks(filter);
        });

        taskList.appendChild(li);
    });
}

// Add task
addTaskBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    if (!text) return;

    tasks.push({ text, completed: false });
    taskInput.value = "";
    saveTasks();
    renderTasks();
});

// Filter buttons
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".active-filter")?.classList.remove("active-filter");
        btn.classList.add("active-filter");

        renderTasks(btn.dataset.filter);
    });
});

renderTasks();
