const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

// 从 localStorage 加载
let todos = JSON.parse(localStorage.getItem("todos") || "[]");
render();

addBtn.addEventListener("click", addTodo);
input.addEventListener("keydown", e => {
    if (e.key === "Enter") addTodo();
});

function addTodo() {
    const text = input.value.trim();
    if (!text) return;

    todos.push({ text, done: false });
    input.value = "";
    save();
    render();
}

function toggleTodo(index) {
    todos[index].done = !todos[index].done;
    save();
    render();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    save();
    render();
}

function save() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function render() {
    list.innerHTML = "";
    todos.forEach((todo, i) => {
        const li = document.createElement("li");
        li.className = "todo-item" + (todo.done ? " completed" : "");

        li.innerHTML = `
      <span onclick="toggleTodo(${i})">${todo.text}</span>
      <button onclick="deleteTodo(${i})">删除</button>
    `;

        list.appendChild(li);
    });
}
