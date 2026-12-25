const express =require("express")
const app=express()
const products = Array.from({length:50},(_,i)=>({
    id:i+1,
    name :`product ${i+1}`,
    price: (i+1)*100

}));

app.get("/products/cursor",(req,res)=>{
    const limit=Number(req.query.limit);
    const cursor=Number(req.query.cursor)||0;
    if(!Number.isInteger(limit)||limit<0||limit>100){
           return res.status(400).json({
            error: "Limit must be between 1 and 100"
        });
    }
    if(!Number.isInteger(cursor)||cursor<0){
        return res.status(400).json({
            error: "Invalid cursor"
        }); 
    }
    const result=products.filter(p=>p.id>cursor)
    .sort((a,b)=>a.id-b.id)
    .slice(0,limit);
    const nextCursor=result.length>0?result[result.length-1].id:null;
    res.json({
        result,
        limit,
        nextCursor
    })
})
app.listen(3000,()=>{
    console.log("app is listning at port 3000")
})