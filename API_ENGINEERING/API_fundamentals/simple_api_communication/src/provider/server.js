const express = require('express');
 
const app= express();
app.use(express.json())
const port= 3000;
let students =[
  { id: 1, name: "Rahul", course: "Computer Science" },
  { id: 2, name: "Priya", course: "Information Technology" },
  { id: 3, name: "Amit", course: "Electronics" }
]
app.get("/students",(req,res)=>{
     console.log("GET ALL STUDENTS ROUTE HIT");

    res.status(200).json({
        success:true,
        count:students.length,
        data:students
    })
    console.log("new messeg arrived")
})
app.get("/students/:id",(req,res)=>{
     console.log("GET STUDENT BY ID ROUTE HIT");
    const id=Number(req.params.id);
    if(!Number.isInteger(id)||id<0){
       return  res.status(404).json({
            success:false,
            messeg:"invalid student id"
        })
    }
    const student = students.find(s=>s.id==id);
    if(student==null){
       return  res.status(404).json({
            success:false,
            messeg:"student not found"
        })
    }
    res.status(200).json({
        success:true,
        count:1,
        student:student
    })

})
app.post("/api/student",(req,res)=>{
    const {name,course}=req.body;
    if(typeof name !== "string"||
        typeof course !=="string"||
        !name.trim()|| !course.trim()
    ){
        res.status(404).json({
            success:false,
            messeg:"invalid credientials"
        })
    }
    const student ={
        id:students.length>0? Math.max(...students.map(s=>s.id))+1:1,
        name:name.trim(),
        course:course.trim()
    }
    students.push(student)
    res.status(200).json({
        success:true,
        messeg:"student created successfully"
    })

})
// here we are handling the unknown endpoints
app.use((req,res)=>{
    console.log("404 MIDDLEWARE HIT");
    console.log("Method:", req.method);
    console.log("URL:", req.originalUrl);
    res.status(404).json({
        error:{
            messeg:"cant fullfill the request "
        }
    })
    console.log("new unvalid messeg arrived")
})

app.listen(port,()=>{
    console.log("server is listning on port 3000")
})