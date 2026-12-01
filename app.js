const form  = document.querySelector("#add-form");
const input = document.querySelector("#title");
const list  = document.querySelector("#task-list");
const completedList  = document.querySelector("#completed-task-list");
const tasksContainer = document.querySelector('#tasks-container');
let tasks = [];
let nextId = 1;

function render() {
  list.replaceChildren();   
  completedList.replaceChildren();
  document.getElementById('tasks-title').style.visibility = 'hidden';   
  document.getElementById('completed-tasks-title').style.visibility = 'hidden';   
  for (const task of tasks) {
    const li = document.createElement("li");
    li.className = task.done ? "task done" : "task";
    li.dataset.id = task.id;
    
    const title = document.createElement("span");
    title.className = "title";
    title.textContent = task.title;

    const del = document.createElement("button");
    del.type = "button";
    del.textContent = "Изтрий";
    del.dataset.action = "delete";

    const status = document.createElement("button");
    status.type="button";
    if(task.done===true) {
      document.getElementById('completed-tasks-title').style.visibility = 'visible';
      status.textContent = "Завършена";
    }
    else {
      document.getElementById('tasks-title').style.visibility = 'visible';
      status.textContent = "Завърши";
    }
    

    del.dataset.action = "delete";
    status.dataset.action="status";
    li.append(title, status, del);
    if(task.done===true) {
      completedList.append(li);
    }
    else {
      list.append(li);
    }
    
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (title === "") return;
  tasks.push({ id: nextId++, title, done: false });
  input.value = "";
  render();
});

tasksContainer.addEventListener("click", (event) => {
  console.log('blq');     // делегиране на събития
  const li = event.target.closest("li");
  if (!li) return;
  const id = Number(li.dataset.id);
  if (event.target.dataset.action === "delete") {
    tasks = tasks.filter((t) => t.id !== id);
  } else if (event.target.dataset.action === "status"){
    const task = tasks.find((t) => t.id === id);
    task.done = !task.done;
  }
  render();
});


render();
