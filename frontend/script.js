const API = "http://localhost:3000/todos";

function getTodos() {
  fetch(API)
    .then((res) => res.json())
    .then((data) => {
      let list = document.getElementById("todoList");
      list.innerHTML = "";
      data.forEach((todo) => {
        const li = document.createElement("li");
        console.log(todo);

        li.innerHTML = `${todo.text}   <button onclick="deleteTodo(${todo.id})">X</button>`;
        list.appendChild(li);
      });
    });
}
function addTodo() {
  const input = document.getElementById("todoInput");
  console.log(input);

  fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: input.value }),
  }).then(() => {
    input.value = "";
    getTodos();
  });
}

function deleteTodo(id) {
  fetch(`${API}/${id}`, { method: "DELETE" }).then(()=>getTodos());
}
getTodos();
