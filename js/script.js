document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("todo-form");
  const taskInput = document.getElementById("task-input");
  const dateInput = document.getElementById("date-input");
  const todoList = document.getElementById("todo-list");
  const filterInput = document.getElementById("filter-input");

  // Tambah task
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const task = taskInput.value.trim();
    const date = dateInput.value;

    if (task === "" || date === "") {
      alert("Please enter both task and date.");
      return;
    }

    addTask(task, date);
    form.reset();
  });

  // Fungsi untuk menambah task ke list
  function addTask(task, date) {
    const li = document.createElement("li");
    li.textContent = `${task} - ${date}`;

    const deleteBtn = document.createElement("span");
    deleteBtn.textContent = "❌";
    deleteBtn.classList.add("delete");

    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  }

  // Hapus task
  todoList.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete")) {
      const li = e.target.parentElement;
      todoList.removeChild(li);
    }
  });

  // Filter task
  filterInput.addEventListener("input", function () {
    const filter = filterInput.value.toLowerCase();
    const items = todoList.getElementsByTagName("li");

    Array.from(items).forEach((item) => {
      const text = item.textContent.toLowerCase();
      if (text.includes(filter)) {
        item.style.display = "";
      } else {
        item.style.display = "none";
      }
    });
  });
});