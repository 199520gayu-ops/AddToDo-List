let todos = JSON.parse(localStorage.getItem("todos")) || [];

window.onload = function () {
  renderTodos();
};

function addTodo() {
  const input = document.getElementById("todoInput");
  const task = input.value.trim();

  if (task === "") return alert("Enter a task!");

  const todo = {
    text: task,
    likes: 0,
    completed: false
  };

  todos.push(todo);
  saveTodos();
  renderTodos();

  input.value = "";
}

function renderTodos() {
  const list = document.getElementById("todoList");
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");

    // Task text
    const span = document.createElement("span");
    span.textContent = todo.text;
    if (todo.completed) span.classList.add("completed");

    // Mark complete on double click
    span.ondblclick = function () {
      todo.completed = !todo.completed;
      saveTodos();
      renderTodos();
    };

    // Like button
    const likeBtn = document.createElement("button");
    likeBtn.textContent = `👍 ${todo.likes}`;
    likeBtn.className = "likeBtn";
    likeBtn.onclick = function () {
      todo.likes++;
      saveTodos();
      renderTodos();
    };

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "editBtn";
    editBtn.onclick = function () {
      const newTask = prompt("Edit task:", todo.text);
      if (newTask !== null && newTask.trim() !== "") {
        todo.text = newTask.trim();
        saveTodos();
        renderTodos();
      }
    };

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delBtn";
    delBtn.onclick = function () {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    };

    li.appendChild(span);
    li.appendChild(likeBtn);
    li.appendChild(editBtn);
    li.appendChild(delBtn);

    list.appendChild(li);
  });
}

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}


