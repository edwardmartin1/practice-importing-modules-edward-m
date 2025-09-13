
const fs = require("fs");

function saveTasks(filePath = "", tasks = [])
{
     
    try
    {
        const jsonString = JSON.stringify(tasks, null, 2);

        fs.writeFileSync(filePath, jsonString);
        
        console.log("File written successfull!");
    }

    catch (err)
    {
        console.error("Error writing file:", err);
    }

    return; 
}

function loadTasks(filePath = "")
{    
    try
    {
        if (fs.existsSync(filePath))
        {
            const rawData = fs.readFileSync(filePath, "utf8");
    
            const jsonData = JSON.parse(rawData);
        
            console.log("File read successfull!");

            return jsonData;
        }
        else
        {
            return [];
        }    
    }
    
    catch (err)
    {
        console.error("Error reading or parsing JSON file:", err);

        return []; 
    }
}


module.exports = 
{
    saveTasks: saveTasks,
    loadTasks: loadTasks    
};

