const express = require('express');
 
const app= express();

const port= 3000;
let student =[
  { id: 1, name: "Rahul", course: "Computer Science" },
  { id: 2, name: "Priya", course: "Information Technology" },
  { id: 3, name: "Amit", course: "Electronics" }
]
app.get("/students",(req,res)=>{
    res.status(200).json({
        success:true,
        count:student.length,
        data:student
    })
    console.log("new messeg arrived")
})
app.use((req,res)=>{
    res.status(404).json({
        error:"cant fullfill the request "
    })
    console.log("new unvalid messeg arrived")
})

app.listen(port,()=>{
    console.log("server is listning on port 3000")
})