const prompt = require("prompt-sync")();


let todos = [];
let id = 1;



function addTask() {
  let name = prompt("Enter the name of the task: ").trim();

  if (name.trim() === "") {
    console.log("Task cannot be empty\n");
    return;
  }

let detail = {
    id: id++,
    name: name,
    completed: false,
  };

  todos.push(detail);

  console.log("Task added\n");
}



function showTasks() {
  if (todos.length === 0) {
    console.log("No tasks available\n");
    return;
  }

  console.log("\nYour Tasks:");
  for (let task of todos) {
    console.log(
      `${task.id}. ${task.name} [${task.completed ? "Done" : "Pending"}]`
    );
  }
  console.log("");
}



function completeTask() {
  let taskId = Number(prompt("Enter the task ID to mark it complete: ")); 

  for (let task of todos) {
    if (task.id === taskId) {
      task.completed = true;
      console.log(
        "Task completed if you've entered the correct ID\n");
      return;
    }
  }

  console.log("Task not found\n");
}



function deleteTask() {
  let taskId = Number(prompt("Enter the task ID to delete: "));

  let newTodos = [];

  for (let task of todos) {
    if (task.id !== taskId) {
      newTodos.push(task);
    }
  }

  todos = newTodos;
  console.log("The task you want to delete has been deleted only if it exists\n");
}



while (true) {
  console.log("1. Add Task");
  console.log("2. Show Tasks");
  console.log("3. Complete Task");
  console.log("4. Delete Task");
  console.log("5. Exit");

  let choice = prompt("Choose option: ");

  if (choice === "1") addTask();
  else if (choice === "2") showTasks();
  else if (choice === "3") completeTask();
  else if (choice === "4") deleteTask();
  else if (choice === "5") break;
  else console.log("Invalid choice\n");
}
