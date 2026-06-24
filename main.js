let input =document.querySelector(".input")
let submit =document.querySelector(".add")
let tasks=document.querySelector(".tasks")

let arryaofTasks=[];
// chack 
if (window.localStorage.getItem("tasks"))
     
{
arryaofTasks=JSON.parse(window.localStorage.getItem("tasks"))
}
// tirgger get data form localstorage function
getDatafromlocalstorage();
// Add Task
submit.addEventListener("click", function()
{
    if (input.value!=="")
        
        {
            addTaskToArray(input.value);// add task to array of tasks 
            input.value=""; //empty input field
        
        }
   
})
tasks.addEventListener("click", function(e)
{
    if (  e.target.classList.contains("del"))
{
// Remove Element from page 
e.target.parentElement.remove();
// Remove task form local storage 
 Deletetaskwith (e.target.parentElement.getAttribute("data-id"))

}  
 if (e.target.classList.contains("task"))
{
e.target.classList.toggle("done")
ToggleStatusTaskwith(e.target.getAttribute("data-id"));


}
}
)




//  Functions **************************************************************


function addTaskToArray(taskText)
{
 let task={
    id:Date.now(),
    title:taskText,
    completed:false,
 }
 arryaofTasks.push(task);
 // add element of page 
 addElementOfPagefrom(arryaofTasks); 
 // Add tasks to local Storage
 addDataTolocalStorageFrom(arryaofTasks);

   
}
function addElementOfPagefrom(arryaofTasks)
{
// empty tasks
tasks.innerHTML="";
// looping on array of task  
arryaofTasks.forEach(task => {
    let div =document.createElement("div")
    div.className="task"
    if (task.completed===true)
    {
    div.className="task done"
    }
    div.setAttribute("data-id",task.id)
    div.appendChild(document.createTextNode(task.title))

    //Creat element Delete 
    let span=document.createElement("span");
    span.className="del"
    span.appendChild(document.createTextNode("Delete"))
    //Append button to main div 
    div.appendChild(span)
     
    // Add div to task container
    tasks.appendChild(div)
    document.body.appendChild(tasks)
    
});
}

function  addDataTolocalStorageFrom(arryaofTasks)
{
    window.localStorage.setItem("tasks",JSON.stringify(arryaofTasks))
}
function getDatafromlocalstorage()
{
    let data=    window.localStorage.getItem("tasks")

    if (data)
    {
        let tasks=JSON.parse(   data)
        addElementOfPagefrom(tasks)
    }
    
}

function Deletetaskwith(taskId)
{
    console.log("asd")
arryaofTasks=arryaofTasks.filter((task) => task.id !=taskId)
addDataTolocalStorageFrom(arryaofTasks)
}
function ToggleStatusTaskwith(taskId)
{
    for (let i=0;i<arryaofTasks.length;i++)
    {
if (arryaofTasks[i].id==taskId)
{
arryaofTasks[i].completed==false?(arryaofTasks[i].completed=true):(arryaofTasks[i].completed=false)
}

}
addDataTolocalStorageFrom(arryaofTasks)
     
}

