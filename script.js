const inp = document.getElementById("todoInput");
const ad = document.getElementById("addBtn");
const ul = document.getElementById("todoList");

let todo = [];

ad.addEventListener("click", addTask);

function addTask() {
    const task = inp.value.trim();

    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    todo.push(task);
    inp.value = "";

    renderTodo();
}

function createTodo(item, index) {
    const li = document.createElement("li");

    li.innerText = item + " ";

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";

    editBtn.addEventListener("click", function () {
        editItem(index);
    });

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.addEventListener("click", function () {
        deleteItem(index);
    });

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    return li;
}

function deleteItem(index) {
    todo.splice(index, 1);
    renderTodo();
}

function editItem(index) {
    let newTask = prompt("Edit Task:", todo[index]);

    if (newTask !== null && newTask.trim() !== "") {
        todo[index] = newTask.trim();
        renderTodo();
    }
}

function renderTodo() {
    ul.innerHTML = "";

    todo.forEach(function (item, index) {
        const li = createTodo(item, index);
        ul.appendChild(li);
    });
}