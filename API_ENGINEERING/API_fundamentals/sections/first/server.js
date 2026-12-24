const express = require("express");
const app = express();

app.get("/",(req,res)=>{
    res.status(200).json({
            message: "Hello! This is my first API.",
        status: "success"
    })
})

app.listen(3000,()=>{
    console.log("server is running")
})