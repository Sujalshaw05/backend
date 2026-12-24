const express = require("express");
const app = express();

const {users,products,orders}=require("./data.js")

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
    const product=products.find(prod=>prod.id===id);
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
app.put("/api/products/:id",(req,res)=>{
    const id = Number(req.params.id);
    const productInd=products.findIndex(prod=>prod.id===id)
    if(productInd===-1){
        return res.status(400).json({
            message: "Product not found"
        })
    }
    const {name,price}=req.body;
    if(!name||typeof name !=="number"||price<=0){
        return res.status(400).json({
            message: "Valid name and price are required"
        });
    }
    products[productInd]={
        id,
        name,
        price
    }
    res.json(products[productInd])
})
app.patch("api/products/:id",(req,res)=>{
    const id = Number(req.params.id)
    const product = products.find(prod=>prod.id===id);
    if(!product){
        return  res.status(404).json({
            message: "Product not found"
        });
    }
    const {name,price}=req.body;
    if(name!==undefined){
        if(typeof name!=="string"||name.trim()){
            return  res.status(400).json({
                message: "Invalid name"
            });
        }
        product.name=name
    }
        if(price!==undefined){
        if(typeof name!=="number"||price<=0){
            return  res.status(400).json({
                message: "Invalid price"
            });
        }
        product.price=price
    }
    res.json(product)
})
app.delete("/api/products/:id",(req,res)=>{
    const id = Number(req.params.id);
    const product =products.find(prod=>prod.id===id)
    if(!product){
        return res.status(404).json({
            message: "Product not found"
        });
    }
    products=products.filter(prod=>prod.id!==id);
    res.json(product)
})
app.get("/api/products",(req,res)=>{
    let results=[...products];
    if(category){
        results=results.filter(prod=>prod.category===category);
    }
    if(req.query.minPrice){
        results=results.filter(p=>p.price>=Number(req.query.minPrice))
    }
    if(req.query.sortby==="price"){
        results.sort((a,b)=>{
            req.query.order==="desc"?b.price-a.price:a.price-b.price
        })
    }
    res.json(results)
})
app.listen(3000,()=>{
    console.log("server is running")
})