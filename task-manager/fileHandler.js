const fs = require("fs");

function saveTasks(filePath = "", tasks = [])
{
/*
    const data = 
    [
        {
            id: 1, 
            name: "Alice",
            age: 30
        },
        {
            id: 2,
            name: "Bob",
            age: 24
        },
        {
            id: 3,
            name: "Charlie",
            age: 25
        }
    ];
*/

//    const jsonString = JSON.stringify(data, null, 2);


    const jsonString = JSON.stringify(tasks, null, 2);
 
 
//    fs.writeFile("tasks.json", jsonString, "utf8", (err) => 

    
    try
    {
        fs.writeFileSync(filePath, jsonString);
        
        console.log("File written successfull!");
    }

    catch (err)
    {
        console.error("Error writing file:", err);
    }

    /*    
    fs.writeFile(filePath, jsonString, "utf8", (err) =>
    {
        if (err) 
        {
            console.error("Error writing file:", err);
        }
        else
        {
            console.log("Data successfully written to tasks.json");
        }

    });
*/


    return; 
}

function loadTasks(filePath = "")
{
    //read from tasks.json

    //console.log(filepath);

    //let fullPath = path.join
    //let tasks = [];

    try
    {
        if (fs.existsSync(filePath))
        {

        const rawData = fs.readFileSync(filePath, "utf8");
    
        const jsonData = JSON.parse(rawData);
    
        //console.log("Parsed JSON data:", jsonData);
        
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

/*
    fs.readFile(filePath, "utf8", (err, data) =>
    {
        if (err)
        {
            console.error("Error reading file:", err);
            return tasks;
        }

        try
        {
            const jsonData = JSON.parse(data);
            console.log("Parsed JSON data (async):", jsonData);
        
            return jsonData;

    //    console.log(jsonData);   
    //    console.log("epm1"); 
        //    jsonData.forEach(arrayElement => tasks.push(arrayElement));
        
        
            //    data.forEach(arrayElement => tasks.push(arrayElement));
    
        }

        catch (err)
        {
            console.log("Error parsing JSON:", err);
        }
    
    
    });
*/



    //return tasks;
}



module.exports = 
{
    saveTasks: saveTasks,
    loadTasks: loadTasks    
};
