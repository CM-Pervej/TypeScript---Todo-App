// Connecting the id's
const taskForm = document.getElementById("taskForm") as HTMLFormElement;
const taskInput = document.getElementById("taskInput") as HTMLInputElement;
const taskList = document.getElementById("taskList") as HTMLUListElement;
const taskCount = document.getElementById("taskCount") as HTMLParagraphElement;

// Interface 
interface Task {
    id: number;
    title: string;
    completed: boolean;
}

// Array
let tasks: Task[] = [];

// Save data to local storage
function saveTasks(): void {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load data from local storage
function loadTasks(): void {
    const storedTasks = localStorage.getItem("tasks");
    if(storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
    displayTasks();
}

// Show data on display
function displayTasks(): void {
    taskList.innerHTML = "";
    tasks.forEach((task: Task) => {
        const li: HTMLLIElement = document.createElement("li");
        const span: HTMLSpanElement = document.createElement("span");
        span.textContent = task.title;
        span.style.border = "blue 1px solid";
        span.style.padding = "5px";

        const editButton: HTMLButtonElement = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => {
            editTask(task.id);
        });

        const deleteButton: HTMLButtonElement = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        })

        li.appendChild(span);
        li.appendChild(editButton);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
    taskCount.textContent = `Total tasks: ${tasks.length}`;
}

// Function to add a task
function addTask(title: string): void {
    const newTask: Task = {
        id: Date.now(),
        title: title,
        completed: false
    }
    tasks.push(newTask);
    saveTasks();
    displayTasks();
}

// Edit data
function editTask(id: number): void {
    const task = tasks.find((task: Task) => task.id === id);
    if(!task) return;

    const newTitle = prompt("Edit your taks title: ", task.title);
    if(newTitle === null) return;

    newTitle.trim();
    if(newTitle === "") return;

    task.title = newTitle;
    saveTasks();
    displayTasks();
}

// delete Task
function deleteTask(id: number): void {
    tasks = tasks.filter((task: Task) => task.id !== id);
    saveTasks();
    displayTasks();
}

// Event listener for form submission
taskForm.addEventListener("submit", (event: Event) => {
    event.preventDefault();
    const title = taskInput.value.trim();
    if(title === "") {
        alert("Please enter a task title.");
        return;
    }
    addTask(title);
    taskInput.value = "";
});

// Load tasks when the page loads
loadTasks();