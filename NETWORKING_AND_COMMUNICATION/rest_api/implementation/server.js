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
app.listen(port,()=>{
    console.log("app is listning at port 3000")
})