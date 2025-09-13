const taskManager = require("./taskManager.js");
const fileHandler = require("./fileHandler.js");
const path = require("path");

let tasksFile = path.join(__dirname, "tasks.json");







/* initial tasks array */
let tasks = 
[
    {task: "clean kitchen"},
    {task: "clean bathroom"},
    {task: "fold laundry"}
];

/*
tasks = fileHandler.loadTasks(tasksFile);
console.log("testing list tasks:");
taskManager.listTasks(tasks);
console.log();
*/





/* save tasks array to tasks.json file */
console.log("first list tasks:");
taskManager.listTasks(tasks);
console.log();
fileHandler.saveTasks(tasksFile, tasks);

/* read data from tasks.json file */
tasks = fileHandler.loadTasks(tasksFile);
console.log("second list tasks:");
taskManager.listTasks(tasks);
console.log();

/* add a task to tasks array and save array to tasks.json file */
tasks = taskManager.addTask(tasks, {task: "wash car"});
fileHandler.saveTasks(tasksFile, tasks);
console.log("third list tasks:");
taskManager.listTasks(tasks);
console.log();




/*

//console.log(path.join(__dirname, "tasks.json"));

//tasks = fileHandler.loadTasks(path.join(__dirname, "tasks.json"));

fileHandler.saveTasks(outputFile, tasks);
*/





