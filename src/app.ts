const taskForm = document.getElementById("taskForm") as HTMLFormElement;
const taskInput = document.getElementById("taskInput") as HTMLInputElement;
const taskList = document.getElementById("taskList") as HTMLUListElement;
const taskCount = document.getElementById("taskCount") as HTMLParagraphElement;

interface Task {
    id: number;
    title: string;
    completed: boolean;
}

let tasks: Task[] = [];

console.log("To do list application started!");
console.log(tasks);