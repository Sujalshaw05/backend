const express = require('express');
 
const app= express();

const port= 3000;
const student =[
    {
        id:1,
        name:"rahul",
        course:'computer science'
},
{
    id:2,
    name:"suraj",
    course:"information and technology"
}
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