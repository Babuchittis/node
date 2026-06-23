const getTasks = require("./taskManager");

const tasks = getTasks();

console.log("\nTasks Retrieved from Custom Module:");
console.log(tasks);