
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const emptyMessage = document.getElementById("emptyMessage");
const message = document.getElementById("message");

// Load saved tasks
function loadTasks() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("taskFlowData") || "[]"
        );

        return Array.isArray(saved)
            ? saved.filter(item => typeof item === "string")
            : [];
    } catch (error) {
        return [];
    }
}

let tasks = loadTasks();

// Save tasks
function saveTasks() {
    localStorage.setItem(
        "taskFlowData",
        JSON.stringify(tasks)
    );
}

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const card = document.createElement("div");
        card.className = "task-card";

        const text = document.createElement("span");
        text.className = "task-text";
        text.textContent = task;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
            message.textContent = "Task deleted successfully!";
        });

        card.appendChild(text);
        card.appendChild(deleteButton);

        taskList.appendChild(card);
    });

    taskCount.textContent = tasks.length;

    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";
}

// Add new task
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const newTask = taskInput.value.trim();

    if (newTask === "") {
        message.textContent = "Please enter a task first!";
        return;
    }

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
    message.textContent = "✦ Great! Your task has been added.";
});

// Initial display
displayTasks();
