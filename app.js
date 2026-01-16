let taskArray = JSON.parse(localStorage.getItem('tasks')) || [];

const inputEle = document.querySelector('#task-input');
const addBtn = document.querySelector('.add-btn');
const taskList = document.querySelector('.task-list');
const arrowBtn = `<i class="fa-solid fa-arrow-right"></i>`;
loadTask();

function addGlobalListener(type, selector, callback, parent = document) {
  parent.addEventListener(type, (e) => {
    if (e.target.matches(selector) || e.target.closest(selector)) callback(e);
  })
}
// Adding Task
addGlobalListener('click', '.add-btn', addTask, addBtn);
inputEle.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addBtn.click();
});

// Finish the Task
addGlobalListener('click', '.check-btn', checkDone, taskList);
// Deleting the Task
addGlobalListener('click', '.trash-btn', deleteTask, taskList);
// Edit the Task
addGlobalListener('click', '.edit-btn', editTask, taskList);

function checkDone(e) {
  const checkBox = e.target.closest('.check-btn');
  if (!checkBox) return;

  const listItem = checkBox.closest('li');
  listItem.classList.toggle('done', checkBox.checked);
  const checkedId = Number(listItem.dataset.id);
  const task = taskArray.find(task => task.id === checkedId);
  task.done = checkBox.checked;
  saveTask();
}

function addTask() {
  const text = inputEle.value.trim();
  if (!text) return;
  const newTask = {
    id: Date.now(),
    text: text,
    done: false,
  };
  taskArray.push(newTask);
  saveTask();
  renderTask(newTask);
  inputEle.value = '';
}

function deleteTask(e) {
  const listItem = e.target.closest('li');
  listItem.classList.add('fade-out');
  setTimeout(() => listItem.remove(), 500);
  const deletedId = Number(listItem.dataset.id);
  taskArray = taskArray.filter((task) => task.id !== deletedId);
  saveTask();
}

function editTask(e) {
  const listItem = e.target.closest('li');
  const spanText = listItem.querySelector('span');
  const inputEdit = document.createElement('input');
  const btnSection = listItem.querySelector('.btn-section');
  const oldText = spanText.innerText;
  const currentCheck = listItem.querySelector('.check-container');
  const editedId = Number(listItem.dataset.id);
  currentCheck.classList.add('hide');

  inputEdit.type = 'text';
  inputEdit.value = oldText;
  inputEdit.classList.add('input-edit');
  spanText.replaceWith(inputEdit);
  inputEdit.focus();
  // create Button
  const enterBtn = document.createElement('button');
  enterBtn.classList.add('enter-btn');
  enterBtn.innerHTML = arrowBtn;
  btnSection.replaceWith(enterBtn);

  enterBtn.addEventListener('click', (e) => {
    spanText.innerText = inputEdit.value.trim();
    if (!spanText.innerText) return;
    enterBtn.replaceWith(btnSection);
    inputEdit.replaceWith(spanText);
    currentCheck.classList.remove('hide');

    const editedItem = taskArray.find((task) => task.id === editedId);
    editedItem.text = spanText.innerText;
    saveTask();
  })
  inputEdit.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') enterBtn.click();
  });


}

// LocalStorage

function saveTask() {
  localStorage.setItem('tasks', JSON.stringify(taskArray));
}


function renderTask(task) {
  listItem = document.createElement('li');
  listItem.dataset.id = task.id;
  if (task.done) listItem.classList.add('done');

  listItem.innerHTML = `
    <div class="wrapper">
      <label class="check-container">
        <input type="checkbox" class="check-btn" ${task.done ? 'checked' : ''}>
        <i class="fa-solid fa-check check-mark"></i>
      </label>
    </div>
    <span class = 'list-text'>${task.text}</span>
    <div class = 'btn-section'>
      <i class="fa-solid fa-pen edit-btn edit-btn"></i>
      <i class="fa-solid fa-trash-can trash-btn trash-btn"></i>
    </div>`;
  taskList.appendChild(listItem);
}

function loadTask() {
  taskArray.forEach(task => renderTask(task));
}

