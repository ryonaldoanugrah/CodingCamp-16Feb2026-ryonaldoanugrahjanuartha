let todos = [];

// Tambah Todo
function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');

    if (todoInput.value === '' || todoDate.value === '') {
        alert('Tolong isi Todo dan tanggal.');
        return;
    }

    const newTodo = {
        task: todoInput.value,
        date: todoDate.value,
        done: false
    };

    todos.push(newTodo);
    renderTodos();

    todoInput.value = '';
    todoDate.value = '';
}

// Menampilkan todo ke DOM
function renderTodos() {
    const todolist = document.getElementById('todo-list');
    todolist.innerHTML = '';

    if (todos.length === 0) {
        todolist.innerHTML = '<li>Tidak Ada Todos!</li>';
        return;
    }

    todos.forEach((todo, index) => {
        todolist.innerHTML += `
        <li class="${todo.done ? 'done' : ''}" onclick="toggleDone(${index})">
            <p class="text-xl">
                ${todo.task}
                <span class="text-sm text-gray-500">(${todo.date})</span>
            </p>
        </li>`;
    });
}

// Tandai selesai
function toggleDone(index) {
    todos[index].done = !todos[index].done;
    renderTodos();
}

// Hapus semua todo
function removeAllTodo() {
    todos = [];
    renderTodos();
}

// Filter Todo 
function filterTodo() {
    const filterValue = document.getElementById("filter").value;
    const items = document.querySelectorAll("#todo-list li");

    items.forEach((item, index) => {
        if (filterValue === "all") {
            item.style.display = "block";
        } else if (filterValue === "done") {
            item.style.display = todos[index].done ? "block" : "none";
        } else {
            item.style.display = !todos[index].done ? "block" : "none";
        }
    });
}
