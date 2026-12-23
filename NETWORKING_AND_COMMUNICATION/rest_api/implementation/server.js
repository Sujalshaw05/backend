const express = require("express")
const app= express()
const port =3000
app.use(express.json())

const tasks = [
    {
        id: 1,
        title: "Learn REST API",
        completed: false
    },
    {
        id: 2,
        title: "Build backend project",
        completed: false
    },
    {
        id: 3,
        title: "Practice JavaScript",
        completed: true
    }
];
app.get("/api/tasks",(req,res)=>{
        res.status(200).json({
        success: true,
        message: "Tasks retrieved successfully",
        tasks: tasks
    });
})
app.post("/api/tasks",(req,res)=>{
    const {title,completed}=req.body;
    if(!title){
       return  res.status(400).json({
            success: false,
            message: "Task title is required"
        })
    }
    const newtask={
        id:tasks.length+1,
        title:title,
        completed:completed
    }
    tasks.push(newtask)
    res.status(200).send({
      success: true,
        message: "Task created successfully",
        task: newtask  
    })
})
app.put("/api/tasks/:id",(req,res)=>{
    const id = Number(req.params.id);
    const taskIndex =tasks.findIndex(task=>id===task.id);
    // if(tas)
    if(taskIndex===-1){
        return res.status(400).json({
            success: false,
            message: "Task not found"   
        });

    }
    const {title , completed}=req.body;
    if(typeof title!=="string"||!title.trim()||typeof completed !=="boolean"){
        return res.status(400).json({
            success:false,
            message: "PUT requires a valid title and completed field"
        })
    }
    tasks[taskIndex]={
        id:id,
        title:title.trim(),
        completed:completed

    }
    res.status(200).json({
        success: true,
        message: "Task replaced successfully",
        task: tasks[taskIndex]
    });

})
app.patch("/api/tasks/:id",(req,res)=>{
    const id=Number(req.params.id);
    const task=tasks.find(task=> task.id ===id);
    if(!task){
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }
    const {title, completed}=req.body;
    
    if(Object.keys(req.body).length==0){
         return res.status(400).json({
            success: false,
            message: "Provide at least one field to update"
        });
    }
    if(title!==undefined){
        if(typeof title!=="string"||title.trim()){
            return res.status(400).json({
                success:false,
                message:"Invalid title"
            })
        }
        task.title=title.trim();
    }
    if(completed!==undefined){
        if(typeof completed!=="boolean"){
            return res.status(400).json({
                success: false,
                message: "Completed must be a boolean"
            })
        }
        task.completed=completed;
    }
     res.status(200).json({
        success: true,
        message: "Task updated successfully",
        task: task
    });
})
app.delete("/api/tasks/:id",(req,res)=>{
    const id = Number(req.params.id);
    const taskIndex=tasks.findIndex(task=>task.id===id);
    if(taskIndex===-1){
        return res.status(400).json({
            success: false,
            message: "Task not found"
        })
         
    }
    const deletedTask = tasks.splice(taskIndex, 1);
          res.status(200).json({
        success: true,
        message: "Task deleted successfully",
        task: deletedTask[0]
    });
})
app.listen(port,()=>{
    console.log("app is listning at port 3000")
})