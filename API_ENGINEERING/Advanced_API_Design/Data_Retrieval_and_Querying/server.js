const express =require("express")
const app=express()
const products = Array.from({length:50},(_,i)=>({
    id:i+1,
    name :`product ${i+1}`,
    price: (i+1)*100

}));
app.get("/products",(req,res)=>{
    const page=Number(req.query.page)||1;
    const limit = Number(req.query.limit)||10;
    const startInd=(page-1)*limit;
    const result=products.slice(startInd,startInd+limit);
    res.status(400).json({
        data:result,
        page:page,
        limit:limit,
        totalRecords:products.length,
        totalPage:Math.ceil(products.length/limit)
    })
})

app.listen(3000,()=>{
    console.log("app is listning at port 3000")
})