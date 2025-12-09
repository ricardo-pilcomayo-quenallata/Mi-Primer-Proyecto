function addTask() {
    const input = document.getElementById('task-input');
    const taskText = input.value.trim();
    
    if (taskText === "") {
        alert("Por favor ingresa una tarea.");
        return;
    }

    const taskList = document.getElementById('task-list');
    const li = document.createElement('li');
    
    li.innerHTML = `${taskText} <button class="delete" onclick="deleteTask(this)">Eliminar</button>`;
    li.onclick = function() {
        li.classList.toggle('completed');
    };
    
    taskList.appendChild(li);
    input.value = "";
}

function deleteTask(button) {
    const li = button.parentElement;
    li.remove();
}
