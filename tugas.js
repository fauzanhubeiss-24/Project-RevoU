let tasks = [];

document.getElementById("addBtn").onclick = addTask;
document.getElementById("deleteAll").onclick = deleteAll;

function addTask() {
    let task = document.getElementById("taskInput").value;
    let date = document.getElementById("dateInput").value;

    if (task === "" || date === "") return;

    tasks.push({ task, date, done: false });
    render();
}

function render() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    if (tasks.length === 0) {
        list.innerHTML = `<tr><td colspan="4" class="empty">No task found</td></tr>`;
        return;
    }

    tasks.forEach((t, i) => {
        list.innerHTML += `
            <tr>
                <td>${t.task}</td>
                <td>${t.date}</td>
                <td>${t.done ? "Done" : "Pending"}</td>
                <td>
                    <button class="action done" onclick="toggleDone(${i})">✔</button>
                    <button class="action delete" onclick="removeTask(${i})">✖</button>
                </td>
            </tr>
        `;
    });
}

function toggleDone(i) {
    tasks[i].done = !tasks[i].done;
    render();
}

function removeTask(i) {
    tasks.splice(i, 1);
    render();
}

function deleteAll() {
    tasks = [];
    render();
}
