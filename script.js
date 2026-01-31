const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

window.onload = loadTasks;

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") {
        alert("Task cannot be empty!");
        return;
    }

    createTask(text, false);
    saveTasks();
    taskInput.value = "";
}

function createTask(text, done) {
    const li = document.createElement("li");
    li.textContent = text;

    if (done) li.classList.add("done");

    li.addEventListener("click", () => {
        li.classList.toggle("done");
        saveTasks();
    });

    const btn = document.createElement("button");
    btn.textContent = "X";
    btn.className = "remove";

    btn.onclick = (e) => {
        e.stopPropagation();
        li.remove();
        saveTasks();
    };

    li.appendChild(btn);
    taskList.appendChild(li);
}

function saveTasks() {
    const tasks = [];
    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            done: li.classList.contains("done")
        });
    });
    localStorage.setItem("todo", JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("todo")) || [];
    tasks.forEach(t => createTask(t.text, t.done));
}
