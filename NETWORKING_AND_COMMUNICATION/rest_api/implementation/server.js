const express = require("express")
const app= express()
const port =3000
app.use(express.json())

app.get("/api/tasks",(req,res)=>{
        res.status(200).json({
        success: true,
        message: "Tasks retrieved successfully",
        tasks: [
            {
                id: 1,
                title: "Learn REST API",
                completed: false
            },
            {
                id: 2,
                title: "Build backend project",
                completed: false
            }
        ]
    });
})
app.listen(port,()=>{
    console.log("app is listning at port 3000")
})