const express =require("express");
const rpcHandler=require("./rpc/rpcHandler");
const app =express();
app.use(express.json());
app.post("/rpc",rpcHandler);
module.exports=app;