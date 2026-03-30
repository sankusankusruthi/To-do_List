// Get tasks from local storage
var tasks = JSON.parse(localStorage.getItem("tasks"));

if (tasks == null) {
  tasks = [];
}

// Show tasks when page loads
showTasks();

function addTask() {
  var input = document.getElementById("taskInput");
  var text = input.value;

  if (text == "") {
    return;
  }

  // Add new task
  tasks.push({ text: text, done: false });

  input.value = "";

  saveData();
  showTasks();
}

function showTasks() {
  var list = document.getElementById("list");
  list.innerHTML = "";

  for (var i = 0; i < tasks.length; i++) {
    var li = document.createElement("li");

    // Task text
    var span = document.createElement("span");
    span.innerText = tasks[i].text;

    if (tasks[i].done) {
      span.classList.add("done");
    }

    // Click to mark complete
    span.onclick = makeDone.bind(null, i);

    // Delete button
    var delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.onclick = deleteTask.bind(null, i);

    li.appendChild(span);
    li.appendChild(delBtn);

    list.appendChild(li);
  }
}

function makeDone(index) {
  tasks[index].done = !tasks[index].done;
  saveData();
  showTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveData();
  showTasks();
}

function saveData() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}