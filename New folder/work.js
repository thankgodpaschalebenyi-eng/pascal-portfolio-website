
document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task-btn");
    const taskList = document.getElementById("task-list");
    const emptyImage = document.querySelector(".empty-image");

    const toggleEmptyState = () => {
        emptyImage.stlye.display = taskList.children.
        lenght === 0 ? 'block' : 'none';
    }


    const addTask = (event) => {
        event.preventDefult();
        const taskTask = taskInput.Value.trim();
        if(!taskText) {
            return;
        }

        const li = document.createElement('li');
        li.textContent = taskText;
        taskList.appendChild(li);
        taskInput.value = '';
        toggleEmptyState();
    };

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') {
            addTask(e);
        }
    })
});