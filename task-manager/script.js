const titleInput = document.getElementById('title');
const priorityInput = document.getElementById('priority');
const dateInput = document.getElementById('date');
const searchInput = document.getElementById('search');
const list = document.getElementById('list');
const count = document.getElementById('count');

const priorities = {
    low: 'Низький',
    medium: 'Середній',
    high: 'Високий'
};

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function save() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function update() {
    save();
    showTasks();
}

function createButton(name, action) {
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = action;
    return button;
}

function showTasks() {
    list.innerHTML = '';
    const query = searchInput.value.toLowerCase();

    tasks.forEach(function (task, index) {
        if (!task.title.toLowerCase().includes(query)) {
            return;
        }

        const li = document.createElement('li');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.done;
        checkbox.onchange = function () {
            task.done = checkbox.checked;
            update();
        };

        const text = document.createElement('span');
        let info = task.title + ' [' + priorities[task.priority] + ']';
        if (task.date) {
            info += ' до ' + task.date;
        }
        if (task.done) {
            info += ' (виконано)';
        }
        text.textContent = ' ' + info + ' ';

        const editButton = createButton('Змінити', function () {
            const newTitle = prompt('Нова назва:', task.title);
            if (newTitle && newTitle.trim() !== '') {
                task.title = newTitle.trim().slice(0, 150);
                update();
            }
        });

        const deleteButton = createButton('Видалити', function () {
            if (confirm('Видалити задачу?')) {
                tasks.splice(index, 1);
                update();
            }
        });

        li.append(checkbox, text, editButton, deleteButton);
        list.append(li);
    });

    const done = tasks.filter(function (task) {
        return task.done;
    }).length;

    count.textContent = 'Всього: ' + tasks.length + ', виконано: ' + done;
}

document.getElementById('add').onclick = function () {
    const title = titleInput.value.trim();

    if (title === '') {
        alert('Введіть назву задачі');
        return;
    }

    tasks.push({
        title: title,
        priority: priorityInput.value,
        date: dateInput.value,
        done: false
    });

    titleInput.value = '';
    dateInput.value = '';
    update();
};

searchInput.oninput = showTasks;

showTasks();