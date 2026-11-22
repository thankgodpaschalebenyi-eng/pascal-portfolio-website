const taskInput = document.getElementById("TASKInput");

const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");


let tasks = [];

const savedTask = JSON.parse(localStorage.getItem("task"));

if (savedTask) {
    tasks = savedTask;
}


tasks.forEach(function(task) {
    displayTask(task);
});


addBtn.addEventListener("click", addTask);


function displayTask(task) {

    const li = document.createElement("li");


    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    li.appendChild(checkbox);


    const taskText = document.createElement("span");
    taskText.textContent = task.text;

    li.appendChild(taskText);


    checkbox.checked = task.completed;

    if (task.completed) {
        taskText.classList.add("completed");
    }


    checkbox.addEventListener("change", function() {

        task.completed = checkbox.checked;

        localStorage.setItem("task", JSON.stringify(tasks));

        taskText.classList.toggle("completed");

    });


    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    li.appendChild(deleteBtn);


    deleteBtn.addEventListener("click", function() {

        const index = tasks.indexOf(task);

        tasks.splice(index, 1);

        li.remove();

        localStorage.setItem("task", JSON.stringify(tasks));

    });


    taskList.appendChild(li);
}


function addTask() {

    const task = taskInput.value.trim();


    if (task === "") {
        return;
    }


    tasks.push({
        text: task,
        completed: false
    });


    localStorage.setItem("task", JSON.stringify(tasks));


    taskInput.value = "";


    displayTask(tasks[tasks.length - 1]);

}

// const indext = tasks.indexOf(task);
         //   tasks.splice(index, 1);