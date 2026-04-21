const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos") || "[]");
render();

addBtn.addEventListener("click", addTodo);
input.addEventListener("keydown", e => {
    if (e.key === "Enter") addTodo();
});

function addTodo() {
    const text = input.value.trim();
    if (!text) return;

    todos.push({ text });
    input.value = "";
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

function startEdit(index, span, editBtn) {
    const oldText = todos[index].text;

    const input = document.createElement("input");
    input.type = "text";
    input.value = oldText;
    input.className = "edit-input";

    span.replaceWith(input);
    input.focus();

    editBtn.textContent = "保存";

    editBtn.onclick = () => {
        const newText = input.value.trim();
        todos[index].text = newText || oldText;
        save();
        render();
    };
}

function render() {
    list.innerHTML = "";

    todos.forEach((todo, i) => {
        const li = document.createElement("li");
        li.className = "todo-item";

        // 左侧：文本
        const span = document.createElement("span");
        span.textContent = todo.text;

        // 右侧按钮区域
        const right = document.createElement("div");
        right.className = "todo-right";

        // 编辑按钮
        const editBtn = document.createElement("button");
        editBtn.textContent = "编辑";
        editBtn.onclick = () => startEdit(i, span, editBtn);

        // 删除按钮
        const delBtn = document.createElement("button");
        delBtn.textContent = "删除";
        delBtn.onclick = () => deleteTodo(i);

        right.appendChild(editBtn);
        right.appendChild(delBtn);

        li.appendChild(span);
        li.appendChild(right);

        list.appendChild(li);
    });
}
