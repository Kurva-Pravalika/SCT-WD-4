const taskInput =
document.getElementById("task-input");

const dateInput =
document.getElementById("date-input");

const timeInput =
document.getElementById("time-input");

const addBtn =
document.getElementById("add-btn");

const taskList =
document.getElementById("task-list");

const filter =
document.getElementById("filter");

/* Add Task */

addBtn.addEventListener("click", function(){

    if(taskInput.value === ""){
        alert("Enter a task");
        return;
    }

    const li =
    document.createElement("li");

    const leftDiv =
    document.createElement("div");

    leftDiv.classList.add("task-info");

    const checkbox =
    document.createElement("input");

    checkbox.type = "checkbox";

    const taskText =
    document.createElement("span");

    taskText.innerText =
    taskInput.value;

    const taskDate =
    document.createElement("small");

    taskDate.classList.add("task-date");

    taskDate.innerText =
    dateInput.value +
    " | " +
    timeInput.value;

    checkbox.addEventListener("change", function(){

        taskText.classList.toggle(
        "completed"
        );

        applyFilter();

    });

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(taskText);
    leftDiv.appendChild(taskDate);

    /* Edit Button */

    const editBtn =
    document.createElement("button");

    editBtn.innerText = "Edit";

    editBtn.classList.add(
    "task-btn",
    "edit-btn"
    );

    editBtn.addEventListener("click", function(){

        const newTask =
        prompt(
        "Edit Task",
        taskText.innerText
        );

        if(newTask){
            taskText.innerText =
            newTask;
        }

    });

    /* Delete Button */

    const deleteBtn =
    document.createElement("button");

    deleteBtn.innerText =
    "Delete";

    deleteBtn.classList.add(
    "task-btn",
    "delete-btn"
    );

    deleteBtn.addEventListener("click", function(){

        li.remove();

    });

    const buttonDiv =
    document.createElement("div");

    buttonDiv.appendChild(editBtn);
    buttonDiv.appendChild(deleteBtn);

    li.appendChild(leftDiv);
    li.appendChild(buttonDiv);

    taskList.appendChild(li);

    taskInput.value = "";
    dateInput.value = "";
    timeInput.value = "";

});

/* Filter Tasks */

filter.addEventListener(
"change",
applyFilter
);

function applyFilter(){

    const tasks =
    document.querySelectorAll(
    "#task-list li"
    );

    tasks.forEach(task => {

        const completed =
        task.querySelector("span")
        .classList.contains(
        "completed"
        );

        if(filter.value === "all"){

            task.style.display =
            "flex";

        }

        else if(
        filter.value ===
        "completed"
        ){

            task.style.display =
            completed ?
            "flex" :
            "none";

        }

        else{

            task.style.display =
            completed ?
            "none" :
            "flex";

        }

    });

}