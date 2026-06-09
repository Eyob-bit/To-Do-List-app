
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const emptyMsg = document.getElementById('emptyMsg');


function addTask() {
  const taskValue = taskInput.value.trim();

  if (taskValue === '') {
    alert('Please enter a task!');
    return;
  }

  emptyMsg.style.display = 'none';

  const li = document.createElement('li');
  li.className = 'task-item';

  li.innerHTML = `
    <input type="checkbox" class="task-check" onchange="toggleTask(this)">
    <span class="task-text">${taskValue}</span>
    <button class="delete-btn" onclick="deleteTask(this)">&times;</button>
  `;


  taskList.append(li);
  taskInput.value = '';
}

function toggleTask(checkbox) {
  const taskItem = checkbox.parentElement;
  if (checkbox.checked) {
    taskItem.classList.add('done');
  } else {
    taskItem.classList.remove('done');
  }
}

function deleteTask(button) {
  const taskItem = button.parentElement;
  taskItem.remove();

  if (taskList.children.length === 0) {
    emptyMsg.style.display = 'block';
  }
}

taskInput.addEventListener('keypress', function(event) {
  if (event.key === 'Enter') {
    addTask();
  }
});