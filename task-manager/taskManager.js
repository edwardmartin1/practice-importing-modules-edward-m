
function addTask(tasks = [], task = {})
{
    tasks.push(task);    
    return tasks;
}

function listTasks(tasks = [])
{
    for(let arrayElement of tasks)
    {
        console.log(arrayElement.task);
    }

    return;
}

module.exports = 
{
    addTask: addTask,
    listTasks: listTasks    
};

