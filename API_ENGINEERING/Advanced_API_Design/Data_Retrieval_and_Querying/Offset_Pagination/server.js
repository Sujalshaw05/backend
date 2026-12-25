const express =require("express")
const app=express()
const products = Array.from({length:50},(_,i)=>({
    id:i+1,
    name :`product ${i+1}`,
    price: (i+1)*100

}));

app.get("/products",(req,res)=>{
    const limit=Number(req.query.limit)||10;
    const offset=Number(req.query.offset)||0;
    if(!Number.isInteger(limit)||limit<0||limit>100){
        return res.joson({
            error: "Limit must be between 1 and 100"
        })
    }
    if(!Number.isInteger(offset)||offset<0){
         return res.status(400).json({
            error: "Offset must be a non-negative integer"
        });
    }
    const result= products.slice(offset,offset+limit);
    res.json({
         data: result,
        limit,
        offset,
        totalRecords: products.length,
        hasMore: offset + limit < products.length
    })
})
app.listen(3000,()=>{
    console.log("app is listning at port 3000")
})