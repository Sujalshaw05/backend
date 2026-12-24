const express = require("express");
const app = express();

const users=[]
const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 }
];

app.get("/",(req,res)=>{
    res.status(200).json({
            message: "Hello! This is my first API.",
        status: "success"
    })
})
app.get("/api/products",(req,res)=>{
    res.status(200).json({
                success: true,
        data: products
    })
})
app.get("/api/products/:id",(req,res)=>{
    const id = Number(req.params.id);
    const product=products.find(prod=prod.id===id);
    if(!product){
        return res.status(400).json({
                      success: false,
            message: "Product not found"  
        })
    }
    res.status(200).json({
        success:true,
        data:product
    })
})
app.post("/api/product",(req,res)=>{
    const product ={
        id:products.length+1,
         name: req.body.name,
        price: req.body.price
    }
    products.push(product)
})
app.post("/api/users",(req,res)=>{
    const {name,email,password}=req.body;
    if(!name||!email||!password){
        return res.status(200).json({
             success: false,
            message: "All fields are required"
        })
    }
    const user={
        name:name,
        email:email,
        password:password
    }
    users.push(user);
        res.status(201).json({
        success: true,
        data: user
    });
})
app.listen(3000,()=>{
    console.log("server is running")
})