function saveTasks() {
  const items = document.querySelectorAll("li");
  const tasks = [];

  items.forEach(function (item) {
    tasks.push(item.firstChild.textContent);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function createTask(text) {
  const li = document.createElement("li");
  li.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "削除";

  deleteBtn.onclick = function () {
    li.remove();
    saveTasks();
  };

  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);
}

function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value;

  if (text === "") return;

  createTask(text);
  saveTasks();

  input.value = "";
}

window.onload = function () {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach(function (task) {
    createTask(task);
  });
};