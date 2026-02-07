const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const dateInput = document.getElementById('date-input');
const todoList = document.getElementById('todo-list');
const filterBtn = document.getElementById('filter-btn');
const deleteAllBtn = document.getElementById('delete-all-btn');

let todos = [];
let currentFilter = 'all'; // Pilihan: 'all', 'pending', 'done'

// Fungsi Render List dengan Filter
function renderTodos() {
    todoList.innerHTML = '';
    
    // Logika Filtering
    const filteredTodos = todos.filter(todo => {
        if (currentFilter === 'pending') return !todo.completed;
        if (currentFilter === 'done') return todo.completed;
        return true; // 'all'
    });

    if (filteredTodos.length === 0) {
        todoList.innerHTML = `<tr><td colspan="4" class="empty-msg">No ${currentFilter} tasks found</td></tr>`;
        return;
    }

    filteredTodos.forEach((todo) => {
        // Cari index asli di array 'todos' untuk keperluan delete/toggle
        const originalIndex = todos.indexOf(todo);
        
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="${todo.completed ? 'completed' : ''}">${todo.task}</td>
            <td>${todo.date}</td>
            <td>${todo.completed ? 'Done' : 'Pending'}</td>
            <td>
                <button onclick="toggleStatus(${originalIndex})" style="background:#4ecca3">✔</button>
                <button onclick="deleteTodo(${originalIndex})" style="background:#e94560">🗑</button>
            </td>
        `;
        todoList.appendChild(tr);
    });
}

// Logika Tombol Filter (Toggle: All -> Pending -> Done)
filterBtn.addEventListener('click', () => {
    if (currentFilter === 'all') {
        currentFilter = 'pending';
    } else if (currentFilter === 'pending') {
        currentFilter = 'done';
    } else {
        currentFilter = 'all';
    }
    
    filterBtn.innerText = `FILTER: ${currentFilter.toUpperCase()}`;
    renderTodos();
});

// Tambah To-Do
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const newTodo = {
        task: todoInput.value,
        date: dateInput.value,
        completed: false
    };
    todos.push(newTodo);
    todoForm.reset();
    renderTodos();
});

// Hapus Satu
function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

// Selesaikan Status
function toggleStatus(index) {
    todos[index].completed = !todos[index].completed;
    renderTodos();
}

// Hapus Semua
deleteAllBtn.addEventListener('click', () => {
    if (confirm("Delete all tasks?")) {
        todos = [];
        renderTodos();
    }
});

renderTodos();