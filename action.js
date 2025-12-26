function addTask() {
  const title = document.getElementById("title").value.trim();
  const desc = document.getElementById("description").value.trim();

  if (!title) {
    alert("Task title required");
    return;
  }

  const time = new Date().toLocaleString();

  const li = document.createElement("li");
  li.innerHTML = `
    <div class="task-title">${title}</div>
    <div class="task-desc">${desc}</div>
    <div class="task-time">Created: ${time}</div>
    <div class="actions">
      <button class="done">Complete</button>
      <button class="delete">Delete</button>
    </div>
  `;

  document.getElementById("pendingList").appendChild(li);

  li.querySelector(".done").onclick = () => {
    li.querySelector(".done").remove();
    document.getElementById("completedList").appendChild(li);
  };

  li.querySelector(".delete").onclick = () => {
    li.remove();
  };

  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
}
