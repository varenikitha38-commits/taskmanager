let total = 0;
let completed = 0;

function addTask() {

  const input =
    document.getElementById("taskInput");

  const taskText = input.value;

  if (taskText === "") {
    alert("Please enter task");
    return;
  }

  const li =
    document.createElement("li");

  li.innerHTML = `
    <span>${taskText}</span>

    <button onclick="completeTask(this)">
      Complete
    </button>

    <button onclick="editTask(this)">
      Edit
    </button>

    <button onclick="deleteTask(this)">
      Delete
    </button>
  `;

  document
    .getElementById("taskList")
    .appendChild(li);

  total++;

  updateCounts();

  input.value = "";
}

function completeTask(button) {

  const task =
    button.parentElement.querySelector("span");

  if (!task.classList.contains("completed")) {

    task.classList.add("completed");

    completed++;

    updateCounts();
  }
}

function editTask(button) {

  const task =
    button.parentElement.querySelector("span");

  const newTask =
    prompt("Edit task", task.innerText);

  if (newTask !== null) {
    task.innerText = newTask;
  }
}

function deleteTask(button) {

  const li = button.parentElement;

  const task =
    li.querySelector("span");

  if (task.classList.contains("completed")) {
    completed--;
  }

  li.remove();

  total--;

  updateCounts();
}

function updateCounts() {

  document.getElementById(
    "totalTasks"
  ).innerText = total;

  document.getElementById(
    "completedTasks"
  ).innerText = completed;
}