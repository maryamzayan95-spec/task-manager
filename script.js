// =====================================================
// Task Manager - written in the style of the lectures
// (function, for loop, if / else, switch, objects, arrays)
// =====================================================

// ---------- Data ----------
// Feature 3: tasks is an array of objects
// Feature 7: load the saved tasks when the page opens (or start with an empty array)
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';   // Feature 9: 'all', 'active' or 'done'
let draggedId = null;        // Feature 15: id of the task being dragged

// ---------- Elements ----------
const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const priorityInput = document.querySelector('#priority');
const dateInput = document.querySelector('#due-date');
const list = document.querySelector('#task-list');
const counter = document.querySelector('#counter');
const clearBtn = document.querySelector('#clear-btn');
const searchInput = document.querySelector('#search');
const sortSelect = document.querySelector('#sort');
const bar = document.querySelector('#bar');
const percent = document.querySelector('#percent');
const clock = document.querySelector('#clock');
const greeting = document.querySelector('#greeting');
const quote = document.querySelector('#quote');
const themeBtn = document.querySelector('#theme-btn');
const filterButtons = document.querySelectorAll('.filter');

// =====================================================
// Small helper functions
// =====================================================

// Feature 7: save the tasks array in the browser
function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Find the position of a task in the array using its id
// Returns -1 if the task is not found
function findTaskIndex(id) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      return i;
    }
  }
  return -1;
}

// Count how many tasks are done
function countDone() {
  let count = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].done === true) {
      count++;
    }
  }
  return count;
}

// Used by the date sort (Feature 14): tasks with no date go to the end
function dateForSort(task) {
  if (task.date === '') {
    return '9999-12-31';
  }
  return task.date;
}

// =====================================================
// Choose which tasks to show (Features 9, 13, 14)
// =====================================================
function getShownTasks() {
  const shown = [];
  const q = searchInput.value.toLowerCase();

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];

    // Feature 9: filter by status
    let passFilter = false;
    switch (currentFilter) {
      case 'all':
        passFilter = true;
        break;
      case 'active':
        passFilter = !task.done;
        break;
      case 'done':
        passFilter = task.done;
        break;
    }

    // Feature 13: search by text
    const passSearch = task.text.toLowerCase().includes(q);

    if (passFilter && passSearch) {
      shown.push(task);
    }
  }

  // Feature 14: sort. "shown" is a new array, so the saved tasks are not changed.
  const order = { high: 3, medium: 2, low: 1 };

  switch (sortSelect.value) {
    case 'priority':
      shown.sort(function (a, b) {
        return order[b.priority] - order[a.priority];
      });
      break;
    case 'name':
      shown.sort(function (a, b) {
        return a.text.localeCompare(b.text);
      });
      break;
    case 'date':
      shown.sort(function (a, b) {
        return dateForSort(a).localeCompare(dateForSort(b));
      });
      break;
  }

  return shown;
}

// =====================================================
// render(): draws the list from the tasks array
// (Features 3, 4, 11, 12)
// =====================================================
function render() {
  const shown = getShownTasks();
  list.innerHTML = '';

  // Empty message
  if (shown.length === 0) {
    list.innerHTML = '<li class="empty">No tasks to show</li>';
  }

  for (let i = 0; i < shown.length; i++) {
    const task = shown[i];
    const li = document.createElement('li');

    li.dataset.id = task.id;
    li.draggable = true;                              // Feature 15
    li.classList.add('priority-' + task.priority);    // Feature 11

    if (task.done) {
      li.classList.add('done');                       // Feature 4
    }

    // Feature 12: overdue = not done, has a date, and the date is before today
    let overdue = false;
    if (task.done === false && task.date !== '') {
      const today = new Date().setHours(0, 0, 0, 0);
      if (new Date(task.date) < today) {
        overdue = true;
      }
    }
    if (overdue) {
      li.classList.add('overdue');
    }

    let dateText = '';
    if (task.date !== '') {
      dateText = new Date(task.date).toLocaleDateString();
    }

    let checkedText = '';
    if (task.done) {
      checkedText = ' checked';
    }

    li.innerHTML =
      '<input type="checkbox" class="check"' + checkedText + ' aria-label="Mark as done">' +
      '<span class="text">' + task.text + '</span>' +
      '<small class="date">' + dateText + '</small>' +
      '<button class="delete" aria-label="Delete task">×</button>';

    list.append(li);
  }

  updateCounter();
  updateProgress();

  // Feature 10: the button is disabled when there are no completed tasks
  if (countDone() === 0) {
    clearBtn.disabled = true;
  } else {
    clearBtn.disabled = false;
  }
}

// =====================================================
// Feature 2: Add task
// =====================================================
form.addEventListener('submit', function (e) {
  e.preventDefault();                  // stop the page from reloading

  const text = input.value.trim();
  if (text === '') {
    return;                            // ignore empty text
  }

  // Feature 3: every task is an object
  tasks.push({
    id: Date.now(),
    text: text,
    done: false,
    priority: priorityInput.value,     // Feature 11
    date: dateInput.value              // Feature 12
  });

  save();
  render();

  input.value = '';
  dateInput.value = '';
  input.focus();
});

// =====================================================
// Feature 4: Mark as done
// =====================================================
list.addEventListener('change', function (e) {
  if (e.target.classList.contains('check')) {
    const id = Number(e.target.closest('li').dataset.id);
    const index = findTaskIndex(id);

    if (tasks[index].done === true) {
      tasks[index].done = false;
    } else {
      tasks[index].done = true;
    }

    save();
    render();
  }
});

// =====================================================
// Feature 5: Delete task
// =====================================================
list.addEventListener('click', function (e) {
  if (e.target.classList.contains('delete')) {
    const id = Number(e.target.closest('li').dataset.id);
    const index = findTaskIndex(id);

    tasks.splice(index, 1);     // remove 1 task at this position

    save();
    render();
  }
});

// =====================================================
// Feature 6: Edit task (double-click, Enter to save)
// =====================================================
// 1) double-click makes the text editable
list.addEventListener('dblclick', function (e) {
  if (e.target.classList.contains('text')) {
    e.target.contentEditable = true;
    e.target.focus();
  }
});

// 2) Enter finishes the editing
list.addEventListener('keydown', function (e) {
  if (e.target.classList.contains('text') && e.key === 'Enter') {
    e.preventDefault();
    e.target.blur();
  }
});

// 3) when the editing finishes, save the new text
list.addEventListener('focusout', function (e) {
  if (e.target.classList.contains('text')) {
    const id = Number(e.target.closest('li').dataset.id);
    const index = findTaskIndex(id);
    const newText = e.target.textContent.trim();

    if (newText !== '') {
      tasks[index].text = newText;
    }

    save();
    render();
  }
});

// =====================================================
// Feature 8: Task counter
// =====================================================
function updateCounter() {
  const left = tasks.length - countDone();

  if (left === 1) {
    counter.textContent = '1 task left';
  } else {
    counter.textContent = left + ' tasks left';
  }
}

// =====================================================
// Feature 9: Filter buttons
// =====================================================
for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener('click', function () {
    currentFilter = this.dataset.filter;

    // highlight only the selected button
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove('active');
    }
    this.classList.add('active');

    render();
  });
}

// =====================================================
// Feature 10: Clear completed
// =====================================================
clearBtn.addEventListener('click', function () {
  if (confirm('Remove all completed tasks?')) {
    const remaining = [];

    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].done === false) {
        remaining.push(tasks[i]);
      }
    }

    tasks = remaining;
    save();
    render();
  }
});

// =====================================================
// Features 13 and 14: search and sort just draw the list again
// =====================================================
searchInput.addEventListener('input', render);
sortSelect.addEventListener('change', render);

// =====================================================
// Feature 15: Drag and drop
// =====================================================
list.addEventListener('dragstart', function (e) {
  draggedId = Number(e.target.dataset.id);
  e.dataTransfer.setData('text/plain', draggedId);   // needed so Firefox allows dragging
});

list.addEventListener('dragover', function (e) {
  e.preventDefault();      // without this, "drop" does not work
});

list.addEventListener('drop', function (e) {
  const targetLi = e.target.closest('li');
  if (!targetLi || !targetLi.dataset.id) {
    return;
  }

  const from = findTaskIndex(draggedId);
  const to = findTaskIndex(Number(targetLi.dataset.id));
  if (from === -1 || to === -1) {
    return;                // safety: nothing valid was dragged
  }

  const moved = tasks.splice(from, 1)[0];   // take the task out
  tasks.splice(to, 0, moved);               // put it in the new place

  save();
  render();
});

// =====================================================
// Feature 16: Progress bar
// =====================================================
function updateProgress() {
  let pct = 0;

  if (tasks.length > 0) {
    pct = Math.round(countDone() / tasks.length * 100);
  }

  bar.style.width = pct + '%';
  percent.textContent = pct + '%';
}

// =====================================================
// Feature 17: Live clock and greeting
// =====================================================
function updateClock() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString();

  const hour = now.getHours();
  if (hour < 12) {
    greeting.textContent = 'Good morning';
  } else if (hour < 18) {
    greeting.textContent = 'Good afternoon';
  } else {
    greeting.textContent = 'Good evening';
  }
}

updateClock();
setInterval(updateClock, 1000);

// =====================================================
// Feature 18: Quote of the day (fetch a JSON file)
// =====================================================
async function loadQuote() {
  try {
    const res = await fetch('quotes.json');
    const data = await res.json();
    const random = data[Math.floor(Math.random() * data.length)];
    quote.textContent = '"' + random.text + '" - ' + random.author;
  } catch (error) {
    quote.textContent = 'Quote not available.';
  }
}

loadQuote();

// =====================================================
// Feature 19: Dark / light theme
// =====================================================
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
}

themeBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});

// ---------- Start the app ----------
render();
